import { piano, type Inquadratura, type Nuvola, type Vista } from "./nuvola";

const tono = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);
const rampa = (t: number) => {
  const basso = [71, 153, 183], mezzo = [156, 217, 204], alto = [244, 215, 159];
  return t < 0.5 ? basso.map((c, i) => tono(c, mezzo[i], t * 2)) : mezzo.map((c, i) => tono(c, alto[i], t * 2 - 1));
};
const tinte = Array.from({ length: 256 }, (_, i) => rampa(i / 255));

function superficie(elemento: HTMLCanvasElement) {
  const ctx = elemento.getContext("2d");
  if (!ctx) throw new Error("Canvas non disponibile");
  const px = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, Math.round(elemento.clientWidth * px)), h = Math.max(1, Math.round(elemento.clientHeight * px));
  if (elemento.width !== w) elemento.width = w;
  if (elemento.height !== h) elemento.height = h;
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h, px };
}

// Proiezione ortografica. Si ridisegna solo su richiesta, senza dipendere da WebGL.
// La vista sul foglio usa esclusivamente i punti compresi nella fascia evidenziata.
export function disegna(n: Nuvola, volume: HTMLCanvasElement, foglio: HTMLCanvasElement | null,
  angolo: Inquadratura, vista: Vista, quota: number, intensita: boolean, movimento: boolean) {
  const { ctx, w, h, px } = superficie(volume);
  const { xyz, limiti: [x, y, z] } = n;
  const az = angolo.azimut, el = angolo.altezza, ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
  const pianta = vista === "Pianta", taglio = vista !== "Volume";
  const centro = piano(n, vista, quota);
  const raggio = Math.hypot(x, z);
  const scala = Math.min(w * 0.91 / (2 * raggio), h * 0.95 / (y * ce + 2 * raggio * se));
  const cx = w / 2, cy = h / 2;
  const pos = (a: number, b: number, c: number) => [
    cx + scala * (a * ca - c * sa),
    cy + scala * ((a * sa + c * ca) * se - (b - y / 2) * ce)
  ] as const;
  const proiezione = foglio && taglio ? superficie(foglio) : null;
  let k = 1, punti = 0;
  if (proiezione) {
    const { ctx: f, w: fw, h: fh } = proiezione;
    k = Math.min(fw * 0.89 / (pianta ? 2 * x : 2 * z), fh * 0.92 / (pianta ? 2 * z : y));
    f.fillStyle = "#183739";
  }

  const immagine = ctx.createImageData(w, h);
  const buffer = immagine.data;
  const piccolo = w / px < 450;
  const lato = Math.max(1, Math.round(px * (piccolo ? 0.7 : 1.06)));
  const luce = intensita && n.intensita;
  const salta = movimento && !taglio && xyz.length > 240000 ? 2 : 1;
  for (let i = 0; i < xyz.length; i += 3 * salta) {
    const a = xyz[i], b = xyz[i + 1], c = xyz[i + 2];
    const distanza = (pianta ? b : a) - centro;
    const dentro = Math.abs(a) <= x && Math.abs(c) <= z;
    const evidenza = taglio && dentro && Math.abs(distanza) <= n.semispessore;
    if (evidenza && proiezione) {
      const { ctx: f, w: fw, h: fh, px: p } = proiezione;
      const fx = fw / 2 + (pianta ? a : -c) * k;
      const fy = fh / 2 + (pianta ? c : y / 2 - b) * k;
      const r = (fw / p < 390 ? 1.25 : 1.65) * p;
      f.fillRect(fx - r / 2, fy - r / 2, r, r);
      punti++;
    }
    const u = Math.floor(cx + scala * (a * ca - c * sa));
    const v = Math.floor(cy + scala * ((a * sa + c * ca) * se - (b - y / 2) * ce));
    const d = evidenza ? lato + 1 : lato;
    if (u < 0 || u + d > w || v < 0 || v + d > h) continue;
    const idx = Math.min(255, Math.max(0, Math.round(255 * (luce ? luce[i / 3] : b / y))));
    const rgb = tinte[idx];
    const attenua = taglio && (pianta ? distanza > 0 : distanza * sa > 0);
    // L'alfa conserva anche la priorità per pixel. La fascia è sempre in primo piano,
    // poi i punti più vicini alla camera. Le parti di contesto rimangono in trasparenza.
    const profondita = ((a * sa + c * ca) * ce + (b - y / 2) * se) / (raggio * ce + y * se / 2);
    const alpha = evidenza ? 255 : !dentro ? 48 : attenua ? 85 : Math.round(157 + 94 * profondita);
    const tonoSuperficie = n.demo && !luce ? 0.6 + 0.5 * (n.intensita?.[i / 3] ?? 0.8) : 1;
    for (let j = 0; j < d; j++) {
      let off = ((v + j) * w + u) * 4;
      for (let l = 0; l < d; l++, off += 4) {
        if (buffer[off + 3] > alpha) continue;
        buffer[off] = evidenza ? 255 : luce ? 60 + idx * 0.76 : rgb[0] * tonoSuperficie;
        buffer[off + 1] = evidenza ? 175 : luce ? 60 + idx * 0.74 : rgb[1] * tonoSuperficie;
        buffer[off + 2] = evidenza ? 64 : luce ? 60 + idx * 0.68 : rgb[2] * tonoSuperficie;
        buffer[off + 3] = alpha;
      }
    }
  }
  ctx.putImageData(immagine, 0, 0);
  if (taglio) {
    const corners = pianta ?
      [pos(-x, centro, -z), pos(x, centro, -z), pos(x, centro, z), pos(-x, centro, z)] :
      [pos(centro, 0, -z), pos(centro, y, -z), pos(centro, y, z), pos(centro, 0, z)];
    ctx.beginPath();
    for (const p of corners) ctx.lineTo(...p);
    ctx.closePath();
    ctx.fillStyle = "rgba(255,179,73,.105)";
    ctx.fill();
    ctx.lineWidth = 1.25 * px;
    ctx.strokeStyle = "#ffc267";
    ctx.stroke();
    ctx.fillStyle = "#ffca7d";
    corners.forEach(([u, v]) => ctx.fillRect(u - 2 * px, v - 2 * px, 4 * px, 4 * px));
  }
  return punti;
}
