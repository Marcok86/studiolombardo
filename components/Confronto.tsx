"use client";
import { useState } from "react";
import { resp } from "@/lib/immagini";
import styles from "./Confronto.module.css";

const annotazioni = [
  "La cucina si apre sul soggiorno",
  "Il divano separa le due zone",
  "Il tavolo prende luce dalla finestra"
];

export default function Confronto() {
  const [view, setView] = useState<"render" | "loading" | "drawing" | "error">("render");
  const [ready, setReady] = useState(false);
  const drawing = view === "drawing";

  return (
    <section className={"wrap"} aria-labelledby="titolo-progetto">
      <div className={styles.sheet}>
        <div className={styles.heading}>
          <p>Zona giorno <span>/</span> {drawing ? "Disegno al tratto" : "Render di progetto"}</p>
          <h2 id="titolo-progetto">Come convivono cucina, pranzo e soggiorno?</h2>
        </div>
        <div className={styles.visual} id="viste-gallarate">
          <picture>
            {/* Sui telefoni ad alta densità la variante da 1100 px pesa la metà di quella da 1600 px. */}
            <source media="(max-width: 480px) and (min-resolution: 2.5dppx)" srcSet="/img/lavori/gal-02-m.webp" />
            <img {...resp("/img/lavori/gal-02.webp", "(max-width: 960px) 100vw, (max-width: 1480px) 62vw, 920px")}
              alt="Render della zona giorno a Gallarate con cucina aperta, divano e tavolo vicino alla finestra"
              aria-hidden={drawing} loading="lazy" />
          </picture>
          {(ready || view === "loading") && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.drawing} {...resp("/img/gallarate-linee.webp", "(max-width: 960px) 100vw, (max-width: 1480px) 62vw, 920px")}
              alt="Disegno al tratto della stessa zona giorno" aria-hidden={!drawing}
              onLoad={() => {
                setReady(true);
                setView((v) => v === "loading" ? "drawing" : v);
              }}
              onError={() => { setReady(false); setView("error"); }} />
          )}
          {drawing && annotazioni.map((note, i) => <span className={styles.pin} key={note} aria-hidden="true">0{i + 1}</span>)}
        </div>
        <div className={styles.detail} aria-live="polite">
          {drawing ? (
            <ol>{annotazioni.map((note, i) => <li key={note}><span aria-hidden="true">0{i + 1}</span>{note}</li>)}</ol>
          ) : <p role={view === "error" ? "alert" : undefined}>{view === "error" ? "Il disegno non è disponibile. Puoi riprovare." :
            "Una famiglia, un appartamento da ripensare. Guarda come abbiamo organizzato la zona giorno."}</p>}
        </div>
        <div className={styles.controls}>
          <button type="button" className="btn gold" aria-controls="viste-gallarate" aria-busy={view === "loading"}
            onClick={() => setView(drawing || view === "loading" ? "render" : ready ? "drawing" : "loading")}>
            {drawing ? "Torna al render" : view === "loading" ? "Annulla caricamento" : "Mostra il disegno"}
          </button>
        </div>
      </div>
    </section>
  );
}
