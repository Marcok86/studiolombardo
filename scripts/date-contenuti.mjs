// Date reali di aggiornamento dei contenuti, per la sitemap (lastModified).
// Legge le pagine generate da `next build` (.next/server/app/**/*.html), prende il testo visibile di <main>
// e ne calcola l'impronta: se il testo cambia rispetto a lib/date-contenuti.json, la pagina prende la data di oggi.
// Cambi di grafica, immagini o codice che non toccano il testo non spostano la data.
//
//   npm run date-contenuti            aggiorna lib/date-contenuti.json (dopo una build di produzione, senza SITO_BOZZE)
//   node scripts/date-contenuti.mjs --controlla   esce con errore se una pagina è cambiata e la data non è stata aggiornata
import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const RADICE = ".next/server/app";
const FILE = "lib/date-contenuti.json";
const controlla = process.argv.includes("--controlla");
const oggi = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Rome" }).format(new Date());

async function elenca(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await elenca(p)));
    else if (e.name.endsWith(".html") && !e.name.startsWith("_")) out.push(p);
  }
  return out;
}

const testo = (html) => {
  const m = html.match(/<main[\s\S]*?<\/main>/);
  return (m ? m[0] : "")
    .replace(/<(script|style|template)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp);/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const prima = JSON.parse(await readFile(FILE, "utf8").catch(() => "{}"));
const dopo = {};
const cambiate = [];
for (const f of (await elenca(RADICE)).sort()) {
  const rel = path.relative(RADICE, f).replace(/\\/g, "/").replace(/\.html$/, "");
  const url = rel === "index" ? "/" : "/" + rel;
  if (url === "/design-system") continue; // pagina interna, non in sitemap
  const html = await readFile(f, "utf8");
  if (/<meta name="robots" content="noindex/.test(html)) continue; // fuori dalla sitemap
  const impronta = createHash("sha1").update(testo(html)).digest("hex").slice(0, 16);
  const p = prima[url];
  if (p && p.impronta === impronta) dopo[url] = p;
  else { dopo[url] = { data: oggi, impronta }; cambiate.push(url); }
}

if (controlla) {
  if (cambiate.length) {
    console.error(`Date della sitemap da aggiornare per ${cambiate.length} pagine: ${cambiate.join(", ")}\nEsegui: npm run date-contenuti`);
    process.exit(1);
  }
  console.log(`Date della sitemap aggiornate (${Object.keys(dopo).length} pagine).`);
} else {
  await writeFile(FILE, JSON.stringify(dopo, null, 1) + "\n");
  console.log(`${Object.keys(dopo).length} pagine, ${cambiate.length} con testo nuovo o cambiato (data ${oggi}): ${cambiate.join(", ") || "nessuna"}`);
}
