// Assi del visore: X verso destra, Y in alto, Z verso chi guarda.
// Le coordinate sono relative al centro in pianta e alla quota minima.
export type Nuvola = {
  xyz: Float32Array;
  intensita: Float32Array | null;
  limiti: [number, number, number]; // semi-larghezza, altezza, semi-profondità
  taglioX: [number, number];
  semispessore: number;
  demo: boolean;
};

export type Vista = "Volume" | "Sezione" | "Pianta";
export type Inquadratura = { azimut: number; altezza: number };
export const iniziale: Inquadratura = { azimut: 0.68, altezza: 0.38 };

export function piano(n: Nuvola, vista: Vista, percentuale: number) {
  const [inizio, fine] = vista === "Pianta" ? [0, n.limiti[1]] : n.taglioX;
  return inizio + (fine - inizio) * percentuale / 100;
}
