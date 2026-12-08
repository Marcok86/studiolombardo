// Il rilievo laser scanner in cinque passaggi (masterplan, Fase 4).
// BOZZA da validare: lo strumento di elaborazione della nuvola va confermato da Marco
// (il masterplan cita Lixel Studio, lo Studio elabora i rilievi RS7 su CoCloud).
export type Passo = { t: string; d: string; ottieni: string; strumento: string };

export const RILIEVO_PASSI: { validato: boolean; passi: Passo[] } = {
  validato: false,
  passi: [
    {
      t: "Acquisizione",
      d: "Percorriamo l'edificio con lo scanner laser SLAM palmare: misura milioni di punti mentre camminiamo e riprende foto panoramiche degli ambienti. Se il rilievo va inquadrato nelle coordinate, misuriamo i punti di riferimento con il GNSS.",
      ottieni: "Dati grezzi e foto panoramiche",
      strumento: "CHCNAV RS7 · GNSS CHCNAV i89"
    },
    {
      t: "Nuvola di punti",
      d: "Elaboriamo i dati in una nuvola di punti colorata, la ripuliamo da persone e oggetti temporanei e ne controlliamo la precisione.",
      ottieni: "Nuvola in formato LAS o E57",
      strumento: "Software di elaborazione dello scanner"
    },
    {
      t: "Sezioni",
      d: "Dalla nuvola tagliamo piante, sezioni e prospetti alle quote utili al progetto, senza tornare sul posto per una misura dimenticata.",
      ottieni: "Piante, sezioni e prospetti di base",
      strumento: "Nuvola di punti"
    },
    {
      t: "Restituzione CAD",
      d: "Ridisegniamo gli elaborati in CAD con layer, scale e stili concordati, pronti per il progetto o per le pratiche.",
      ottieni: "Disegni vettoriali modificabili",
      strumento: "AutoCAD"
    },
    {
      t: "Elaborato",
      d: "Consegniamo i disegni, la nuvola e una breve relazione su metodo e precisioni, nei formati che usi tu o il tuo progettista.",
      ottieni: "DWG, PDF, nuvola e relazione",
      strumento: "Consegna digitale"
    }
  ]
};
