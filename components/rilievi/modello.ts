import type { Nuvola } from "./nuvola";

// Geometria dimostrativa già presente nel sito. Nessun dato di un committente.
export function modello(): Nuvola {
  let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const P: number[] = [], I: number[] = [];
  const add = (x: number, y: number, z: number, i: number) => { P.push(x + (rnd() - 0.5) * 0.03, y + (rnd() - 0.5) * 0.03, z + (rnd() - 0.5) * 0.03); I.push(i * (0.75 + rnd() * 0.25)); };
  const holes = [[-3, 1, 1.2, 2.4], [0, 1, 1.2, 2.4], [3, 1, 1.2, 2.4], [-3, 4, 1.2, 1.4], [0, 4, 1.2, 1.4], [3, 4, 1.2, 1.4]];
  const inHole = (u: number, v: number) => holes.some((h) => Math.abs(u - h[0]) < h[2] / 2 && v > h[1] - 0.2 && v < h[1] - 0.2 + h[3]);
  const wall = (n: number, i: number, f: (u: number, v: number) => number[] | undefined) => { for (let k = 0; k < n; k++) { const r = f(rnd(), rnd()); if (r) add(r[0], r[1], r[2], i); } };
  wall(24000, 0.85, (u, v) => { const x = (u - 0.5) * 10, y = v * 6; if (inHole(x, y)) return; return [x, y, 3.5]; });
  wall(16000, 0.8, (u, v) => { const x = (u - 0.5) * 10, y = v * 6; if (inHole(x, y) && rnd() < 0.6) return; return [x, y, -3.5]; });
  wall(13000, 0.7, (u, v) => { const z = (u - 0.5) * 7, y = v * (6 + 2.5 * (1 - Math.abs(z) / 3.5)); if (Math.abs(z) < 0.6 && y > 1 && y < 3.2) return; return [-5, y, z]; });
  wall(13000, 0.7, (u, v) => { const z = (u - 0.5) * 7, y = v * (6 + 2.5 * (1 - Math.abs(z) / 3.5)); return [5, y, z]; });
  wall(20000, 0.45, (u, v) => { const x = (u - 0.5) * 10.8, zz = (v - 0.5) * 7.8; return [x, 6 + 2.5 * (1 - Math.abs(zz) / 3.9) + 0.02, zz]; });
  wall(12000, 0.55, (u, v) => [(u - 0.5) * 9.9, 3, (v - 0.5) * 6.9]);
  wall(12000, 0.5, (u, v) => [(u - 0.5) * 9.9, 0.02, (v - 0.5) * 6.9]);
  wall(6000, 0.95, (u, v) => { const z = (u - 0.5) * 6.9, y = v * 6; if (Math.abs(z + 1) < 0.5 && (y < 2.2 || (y > 3 && y < 5.2))) return; return [0, y, z]; });
  wall(5000, 0.95, (u, v) => { const x = (u - 0.5) * 9.9, y = v * 6; if (Math.abs(x - 2.5) < 0.5 && (y < 2.2 || (y > 3 && y < 5.2))) return; return [x, y, 0.4]; });
  wall(2600, 0.6, (u, v) => { const k = Math.floor(u * 14); return [-3.8 + v * 1.2, k * 0.21, -2.8 + k * 0.27]; });
  wall(8000, 0.6, (u, v) => [(u - 0.5) * 10, 3.05, 3.5 + v * 2.4]);
  [-4.6, -1.5, 1.5, 4.6].forEach((x) => wall(900, 0.9, (u) => [x + Math.cos(u * 6.28) * 0.14, rnd() * 3, 5.8 + Math.sin(u * 6.28) * 0.14]));
  wall(26000, 0.35, (u, v) => { const a = u * 6.283, r = Math.sqrt(v) * 15; return [Math.cos(a) * r, (rnd() - 0.5) * 0.06 + Math.sin(a * 3 + r) * 0.04, Math.sin(a) * r]; });
  [[-10, -6, 2.4], [9, -7, 2], [-9, 8, 2.8], [11, 6, 1.8]].forEach((t) => {
    wall(500, 0.6, (u, v) => [t[0], v * 3, t[1]]);
    wall(4500, 0.5, (u, v) => { const th = u * 6.283, ph = Math.acos(2 * v - 1), rr = t[2] * (0.75 + rnd() * 0.25); return [t[0] + rr * Math.sin(ph) * Math.cos(th), 3 + t[2] * 0.8 + rr * Math.cos(ph) * 0.9, t[1] + rr * Math.sin(ph) * Math.sin(th)]; });
  });
  return {
    xyz: new Float32Array(P), intensita: new Float32Array(I),
    // Area di interesse del fabbricato. Il terreno e gli alberi sono solo contesto.
    limiti: [5.6, 8.6, 6], taglioX: [-4.95, 4.95], semispessore: 0.13, demo: true
  };
}
