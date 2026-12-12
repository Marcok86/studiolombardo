"use client";
import Link from "next/link";
import { useState } from "react";
import { resp } from "@/lib/immagini";
import styles from "./EdHero.module.css";

const annotazioni = [
  "La cucina si apre sul soggiorno",
  "Il divano separa le due zone",
  "Il tavolo prende luce dalla finestra"
];

export default function EdHero() {
  const [view, setView] = useState<"render" | "loading" | "drawing" | "error">("render");
  const [ready, setReady] = useState(false);
  const drawing = view === "drawing";

  return (
    <section className={styles.feature} aria-labelledby="titolo-progetto">
      <div className={styles.caption}>
        <h1>Progettazione e servizi per l’edilizia</h1>
        <span>Direzione lavori · Rilievi 3D · Conformità</span>
      </div>
      <div className={styles.sheet}>
        <div className={styles.heading}>
          <p>Gallarate (VA) <span>/</span> {drawing ? "Disegno al tratto" : "Render di progetto"}</p>
          <h2 id="titolo-progetto">Come convivono cucina, pranzo e soggiorno?</h2>
        </div>
        <div className={styles.visual} id="viste-gallarate">
          <picture>
            {/* Sui telefoni ad alta densità la variante da 1100 px pesa la metà di quella da 1600 px. */}
            <source media="(max-width: 480px) and (min-resolution: 2.5dppx)" srcSet="/img/lavori/gal-02-m.webp" />
            <img {...resp("/img/lavori/gal-02.webp", "(max-width: 960px) 100vw, (max-width: 1480px) 62vw, 920px")}
              alt="Render della zona giorno a Gallarate con cucina aperta, divano e tavolo vicino alla finestra"
              aria-hidden={drawing} fetchPriority="high" />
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
          ) : <p role={view === "error" ? "alert" : undefined}>{view === "error" ? "Il disegno non è disponibile. Puoi riprovare o aprire il progetto." :
            "Una famiglia, un appartamento da ripensare. Guarda come abbiamo organizzato la zona giorno."}</p>}
        </div>
        <div className={styles.controls}>
          <button type="button" className="btn gold" aria-controls="viste-gallarate" aria-busy={view === "loading"}
            onClick={() => setView(drawing || view === "loading" ? "render" : ready ? "drawing" : "loading")}>
            {drawing ? "Torna al render" : view === "loading" ? "Annulla caricamento" : "Mostra il disegno"}
          </button>
          <Link href="/lavori/appartamento-gallarate" prefetch={false}>Apri il progetto <span>di Gallarate</span></Link>
        </div>
      </div>
      <div className={styles.paper}>
        <nav className={styles.paths} aria-label="Scegli un servizio">
          {/* Le pagine dei servizi hanno immagini di apertura diverse. Scarichiamo solo quella scelta. */}
          <Link href="/ristrutturare-casa" prefetch={false}>Voglio ristrutturare</Link>
          <Link href="/costruire-casa#lotto" prefetch={false}>Sto valutando un lotto</Link>
          <Link href="/verifica-conformita-immobile" prefetch={false}>Devo verificare un immobile</Link>
          <Link href="/servizi#rilievi" prefetch={false}>Mi serve un rilievo</Link>
        </nav>
      </div>
    </section>
  );
}
