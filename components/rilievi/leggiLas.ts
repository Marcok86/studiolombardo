import type { Nuvola } from "./nuvola";

// Lettura locale, LAS 1.2–1.4 non compresso. Specifica ASPRS LAS 1.4 R15, §§ 2.4 e 2.6.
// https://www.asprs.org/wp-content/uploads/2019/07/LAS_1_4_r15.pdf
// Si leggono XYZ e intensità. Gli offset geografici si elidono usando un'origine locale.
// Nessuna scrittura, chiamata di rete, lettura di VLR, immagini o attributi extra.
const MINIMI = [20, 28, 26, 34, 57, 63, 30, 36, 38, 59, 67];
const MASSIMO = 160_000;
const errore = () => new Error("File LAS incompleto o non valido. Controlla l’esportazione.");

export async function leggiLas(file: File, signal: AbortSignal, avanza: (valore: number) => void): Promise<Nuvola> {
  const h = new DataView(await file.slice(0, 375).arrayBuffer());
  if (h.byteLength < 227 || h.getUint32(0) !== 0x4c415346) throw errore();
  const v = h.getUint8(25);
  if (h.getUint8(24) !== 1 || v < 2 || v > 4) throw new Error("Usa il formato LAS dalla versione 1.2 alla 1.4.");
  const intestazione = h.getUint16(94, true), inizio = h.getUint32(96, true);
  const formato = h.getUint8(104), passo = h.getUint16(105, true);
  if (formato & 0xc0) throw new Error("Esporta in LAS non compresso. La lettura di LAZ non è disponibile.");
  if (intestazione < [227, 235, 375][v - 2] || inizio < intestazione || inizio > file.size ||
      formato > [3, 5, 10][v - 2] || passo < MINIMI[formato]) throw errore();
  const totale = (v === 4 && Number(h.getBigUint64(247, true))) || h.getUint32(107, true);
  if (!totale || totale > Math.floor((file.size - inizio) / passo)) throw errore();
  const scale = [131, 139, 147].map(offset => h.getFloat64(offset, true));
  if (scale.some(s => !Number.isFinite(s) || s <= 0)) throw errore();

  // Campione uniforme sull'intero rilievo, blocchi allineati ai record di circa 8 MiB.
  const n = Math.min(totale, MASSIMO), blocco = Math.floor(8388608 / passo);
  const campione = new Float64Array(3 * n), intensita = new Float32Array(n);
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  let minimoI = Infinity, massimoI = 0, indice = 0, ultimo = -1;
  for (let da = 0; da < totale; da += blocco) {
    signal.throwIfAborted();
    const a = Math.min(totale, da + blocco);
    const dati = new DataView(await file.slice(inizio + da * passo, inizio + a * passo).arrayBuffer());
    signal.throwIfAborted();
    while (indice < n) {
      const riga = Math.floor((indice + 0.5) * totale / n);
      if (riga >= a) break;
      const offset = (riga - da) * passo;
      for (let i = 0; i < 3; i++) {
        const val = dati.getInt32(offset + 4 * i, true) * scale[i];
        if (!Number.isFinite(val)) throw errore();
        campione[indice * 3 + i] = val;
        min[i] = Math.min(min[i], val);
        max[i] = Math.max(max[i], val);
      }
      const luce = dati.getUint16(offset + 12, true);
      intensita[indice++] = luce;
      minimoI = Math.min(minimoI, luce);
      massimoI = Math.max(massimoI, luce);
    }
    const percentuale = Math.floor(100 * a / totale);
    if (percentuale !== ultimo) avanza(ultimo = percentuale);
  }
  const [x, y, z] = max.map((val, i) => val - min[i]);
  if (![x, y, z].every(d => d > 0 && Number.isFinite(Math.fround(d)))) {
    throw new Error("L’area selezionata non contiene un volume 3D leggibile.");
  }
  const xyz = new Float32Array(3 * n);
  for (let i = 0; i < n; i++) {
    xyz[i * 3] = campione[i * 3] - min[0] - x / 2;
    xyz[i * 3 + 1] = campione[i * 3 + 2] - min[2];
    xyz[i * 3 + 2] = y / 2 - (campione[i * 3 + 1] - min[1]);
    if (massimoI > minimoI) intensita[i] = (intensita[i] - minimoI) / (massimoI - minimoI);
  }
  return {
    xyz, intensita: massimoI > minimoI ? intensita : null, limiti: [x / 2, z, y / 2],
    taglioX: [-x / 2, x / 2], semispessore: Math.min(x, z) * 0.015, demo: false
  };
}
