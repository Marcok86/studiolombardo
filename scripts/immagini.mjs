// Prepara le versioni ridotte delle immagini e l'elenco delle larghezze usato per srcset.
// Uso: npm run immagini  (dopo aver aggiunto o sostituito immagini in public/img)
//   -m  1100 px  · schermi medi
//   -t   720 px  · telefoni
//   -s   400 px  · schede piccole
//   -q   240x240 · miniature quadrate della galleria (solo /img/lavori, ritaglio centrale come object-fit: cover)
import sharp from "sharp";
import { readdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const ROOT = "public";
const VARIANTI = [["-m", 1100], ["-t", 720], ["-s", 400]];
const QUADRATO = 240;
const SUFFISSO = /-(m|t|s|q)$/;

async function elenca(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await elenca(p)));
    else if (e.name.endsWith(".webp")) out.push(p);
  }
  return out;
}
const esiste = (p) => access(p).then(() => true, () => false);

const file = await elenca(path.join(ROOT, "img"));
const basi = file.map((f) => f.slice(0, -5)).filter((b) => !SUFFISSO.test(b));
let create = 0;
for (const b of basi) {
  const { width } = await sharp(`${b}.webp`).metadata();
  for (const [suf, w] of VARIANTI) {
    const dest = `${b}${suf}.webp`;
    if (width <= w || (await esiste(dest))) continue;
    await sharp(`${b}.webp`).resize({ width: w }).webp({ quality: 74, effort: 6 }).toFile(dest);
    create++;
  }
  const q = `${b}-q.webp`;
  if (b.includes(`${path.sep}lavori${path.sep}`) && !(await esiste(q))) {
    await sharp(`${b}.webp`).resize({ width: QUADRATO, height: QUADRATO, fit: "cover", position: "centre" }).webp({ quality: 70, effort: 6 }).toFile(q);
    create++;
  }
}

// larghezze reali di ogni versione, senza doppioni
const mappa = {};
for (const f of (await elenca(path.join(ROOT, "img"))).sort()) {
  const p = "/" + path.relative(ROOT, f).split(path.sep).join("/").slice(0, -5);
  const suf = (p.match(SUFFISSO) || [""])[0];
  if (suf === "-q") continue; // il quadrato ha un altro formato: non entra nel srcset delle immagini rettangolari
  const base = suf ? p.slice(0, -suf.length) : p;
  const { width } = await sharp(f).metadata();
  (mappa[base] ??= {})[width] ??= suf;
}
const IMG = {};
for (const [base, v] of Object.entries(mappa).sort()) {
  const voci = Object.entries(v).map(([w, s]) => [Number(w), s]).sort((a, b) => a[0] - b[0]);
  if (voci.length > 1) IMG[base] = voci;
}

const ts = `// Larghezze reali delle versioni di ogni immagine: generato da scripts/immagini.mjs, non modificare a mano.
// Rigenerare con "npm run immagini" quando si aggiungono immagini.
export const IMG: Record<string, [number, string][]> = ${JSON.stringify(IMG)};

const base = (src: string) => src.replace(/\\.webp$/, "").replace(/-(m|t|s|q)$/, "");

// Attributi per un'immagine reattiva: il browser sceglie la versione più leggera adatta allo schermo.
export const resp = (src: string, sizes: string) => {
  const b = base(src), v = IMG[b];
  return { src, sizes: v ? sizes : undefined, srcSet: v ? v.map(([w, s]) => \`\${b}\${s}.webp \${w}w\`).join(", ") : undefined };
};
`;
await writeFile("lib/immagini.ts", ts);
console.log(`${create} versioni create · ${Object.keys(IMG).length} immagini con più misure`);
