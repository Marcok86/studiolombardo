// Controlla e importa i contenuti preparati con il brief per ChatGPT (cartella CONTENUTI sul PC di Marco).
// Uso:
//   node scripts/contenuti.mjs controlla <cartella CONTENUTI>
//   node scripts/contenuti.mjs importa   <cartella CONTENUTI>
// «importa» scrive solo i file senza errori. Un file con stato "bozza" entra nel codice con validato: false
// (visibile solo nelle anteprime); con stato "approvato" diventa validato: true e va in produzione.
// Per ora gestisce il pacchetto A (schede dei servizi); gli altri pacchetti si aggiungono qui.
import yaml from "js-yaml";
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";

const [modo, cartella] = process.argv.slice(2);
if (!["controlla", "importa"].includes(modo) || !cartella) {
  console.error("Uso: node scripts/contenuti.mjs controlla|importa <cartella CONTENUTI>");
  process.exit(2);
}

const TESTA = ["pacchetto", "id", "stato", "approvato_il", "da_verificare", "note_per_claude"];
const OGGI = new Date().toISOString().slice(0, 10);

// Controlli comuni a tutti i testi destinati al sito.
const SENSIBILI = [
  [/€|\beur(o|i)\b/i, "importo in euro"],
  [/\bVia\s+[A-Z]|\bPiazza\s+[A-Z]|\bn\.\s*\d+/, "indirizzo o numero civico"],
  [/\bfoglio\s+(n\.\s*)?\d|\bmappal[ei]\s+(n\.\s*)?\d|\bsub\.?\s*\d/i, "dato catastale puntuale"],
  [/[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]/i, "codice fiscale"],
  [/\b3\d{2}[\s.]?\d{6,7}\b|\b0\d{1,3}[\s.]?\d{5,8}\b/, "numero di telefono"],
  [/[\w.+-]+@[\w-]+\.[\w.]+/, "indirizzo email"]
];
const STILE = [
  [/como\s*[-–]\s*varese/i, "formula «Como - Varese» (il posizionamento è Lombardia in presenza, tutta Italia a distanza)"],
  [/valentina/i, "nome di una persona che non compare sul sito"],
  [/eccellenz|\bleader\b|il migliore|garantit/i, "superlativo o promessa di risultato"]
];

function controllaTesto(t, dove, errori, avvisi) {
  if (typeof t !== "string") return errori.push(`${dove}: non è un testo`);
  if (t.includes('"')) errori.push(`${dove}: contiene virgolette doppie (usare « »)`);
  if (/DA CHIEDERE A MARCO/i.test(t)) avvisi.push(`${dove}: dato ancora da chiedere a Marco`);
  for (const [re, cosa] of SENSIBILI) if (re.test(t)) errori.push(`${dove}: possibile ${cosa} — «${t}»`);
  for (const [re, cosa] of STILE) if (re.test(t)) avvisi.push(`${dove}: ${cosa} — «${t}»`);
}

function controllaTesta(d, file, pacchetto, idValidi, errori, avvisi) {
  for (const k of TESTA) if (!(k in d)) errori.push(`manca il campo ${k}`);
  if (d.pacchetto !== pacchetto) errori.push(`pacchetto «${d.pacchetto}» invece di «${pacchetto}»`);
  if (`${d.id}.yaml` !== path.basename(file)) errori.push(`il nome del file non corrisponde all'id «${d.id}»`);
  if (idValidi && !idValidi.includes(d.id)) errori.push(`id «${d.id}» sconosciuto`);
  if (!["bozza", "approvato"].includes(d.stato)) errori.push(`stato «${d.stato}» non valido`);
  if (d.stato === "approvato") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.approvato_il ?? "")) errori.push("approvato senza una data valida in approvato_il");
    else if (d.approvato_il > OGGI) errori.push(`approvato_il nel futuro (${d.approvato_il})`);
    if ((d.da_verificare ?? []).length) errori.push("approvato ma con punti ancora da verificare");
  }
  if (!Array.isArray(d.da_verificare)) errori.push("da_verificare deve essere un elenco");
  else if (d.da_verificare.length) avvisi.push(`da verificare: ${d.da_verificare.join(" · ")}`);
  if (d.note_per_claude) avvisi.push(`nota per Claude: ${d.note_per_claude}`);
}

// ---------- Pacchetto A · schede dei servizi (lib/schede.ts) ----------
const SCHEDE_TS = "lib/schede.ts";
const CAMPI_A = { perChi: [3, 4], quando: [3, 4], rischi: [3, 3], consegne: [4, 4], tempiCosti: [4, 4] };
const idSchede = () => [...readFileSync(SCHEDE_TS, "utf8").matchAll(/^  "([a-z0-9-]+)": \{$/gm)].map((m) => m[1]);

function controllaA(file, d) {
  const errori = [], avvisi = [];
  controllaTesta(d, file, "A", idSchede(), errori, avvisi);
  for (const k of Object.keys(d)) if (!TESTA.includes(k) && !(k in CAMPI_A)) errori.push(`campo non previsto: ${k}`);
  for (const [k, [min, max]] of Object.entries(CAMPI_A)) {
    const v = d[k];
    if (!Array.isArray(v)) { errori.push(`${k}: manca o non è un elenco`); continue; }
    if (v.length < min || v.length > max) errori.push(`${k}: ${v.length} voci (${min === max ? `servono ${min}` : `da ${min} a ${max}`})`);
    v.forEach((t, i) => {
      const dove = `${k}[${i + 1}]`;
      controllaTesto(t, dove, errori, avvisi);
      if (typeof t !== "string") return;
      if (t.length > 75) errori.push(`${dove}: ${t.length} caratteri (massimo 75) — «${t}»`);
      if (!/^[A-ZÀ-Ý]/.test(t)) errori.push(`${dove}: deve iniziare con la maiuscola — «${t}»`);
      if (/[.;:]$/.test(t)) errori.push(`${dove}: senza punto finale — «${t}»`);
    });
  }
  return { errori, avvisi };
}

function importaA(voci) {
  let ts = readFileSync(SCHEDE_TS, "utf8");
  const lista = (a) => `[${a.map((s) => JSON.stringify(s)).join(", ")}]`;
  for (const d of voci) {
    const blocco =
      `  "${d.id}": {\n    validato: ${d.stato === "approvato"},\n` +
      Object.keys(CAMPI_A).map((k) => `    ${k}: ${lista(d[k])}`).join(",\n") +
      "\n  }";
    const re = new RegExp(`  "${d.id}": \\{\\n[\\s\\S]*?\\n  \\}`);
    if (!re.test(ts)) throw new Error(`scheda ${d.id} non trovata in ${SCHEDE_TS}`);
    ts = ts.replace(re, blocco);
  }
  writeFileSync(SCHEDE_TS, ts);
}

const PACCHETTI = { A: { dir: "A-servizi", controlla: controllaA, importa: importaA } };

// ---------- esecuzione ----------
let totErrori = 0;
for (const [lettera, p] of Object.entries(PACCHETTI)) {
  const dir = path.join(cartella, p.dir);
  if (!existsSync(dir)) continue;
  const buoni = [];
  for (const nome of readdirSync(dir).filter((f) => f.endsWith(".yaml")).sort()) {
    const file = path.join(dir, nome);
    let d;
    try { d = yaml.load(readFileSync(file, "utf8")); }
    catch (e) { console.log(`✗ ${lettera} ${nome}\n    YAML non valido: ${e.message.split("\n")[0]}`); totErrori++; continue; }
    const { errori, avvisi } = p.controlla(file, d ?? {});
    console.log(`${errori.length ? "✗" : "✓"} ${lettera} ${nome} · ${d?.stato ?? "?"}`);
    for (const e of errori) console.log(`    errore: ${e}`);
    for (const a of avvisi) console.log(`    avviso: ${a}`);
    totErrori += errori.length;
    if (!errori.length) buoni.push(d);
  }
  if (modo === "importa" && buoni.length) {
    p.importa(buoni);
    console.log(`→ ${lettera}: importati ${buoni.length} file (${buoni.filter((d) => d.stato === "approvato").length} approvati)`);
  }
}
process.exit(totErrori ? 1 : 0);
