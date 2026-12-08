"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// Apertura: titolo netto, una frase che dice chi siamo e cosa facciamo, e i render dei progetti dello Studio
// che si alternano lentamente (fermi con "riduci movimento"). Le didascalie dicono sempre cosa si sta guardando.
const SLIDES = [
  { src: "tcr-24", t: "Nuovo complesso residenziale", l: "Tradate (VA)", id: "complesso-tradate" },
  { src: "tvs-01", t: "Nuova villa singola", l: "Tradate (VA)", id: "villa-tradate" },
  { src: "bp-01", t: "Villa bifamiliare", l: "Locate Varesino (CO)", id: "bifamiliare-locate" }
];

export default function EdHero() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [auto]);
  const s = SLIDES[i];
  return (
    <section className="ed-hero" aria-label="Presentazione">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="lab">Studio Tecnico Lombardo · Geometri dal 2008</p>
            <h1>Il tuo immobile, <em>dal progetto alla consegna</em>.</h1>
          </div>
          <div className="side">
            <p>Progettiamo e ristrutturiamo, regolarizziamo immobili, dirigiamo i lavori e facciamo rilievi 3D. Un solo referente, dalla prima verifica alla fine dei lavori.</p>
            <div className="cta">
              <a className="btn gold" href="#contatti">Richiedi una valutazione</a>
              <Link className="btn ghost" href="/lavori">I progetti</Link>
            </div>
          </div>
        </div>
        <div className="ed-frame">
          {SLIDES.map((x, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={x.src} src={`/img/lavori/${x.src}.webp`} alt={`Render di progetto: ${x.t}, ${x.l}`} className={k === i ? "on" : ""}
              fetchPriority={k === 0 ? "high" : "low"} loading={k === 0 ? "eager" : "lazy"} aria-hidden={k !== i} />
          ))}
        </div>
        <div className="ed-cap">
          <span><Link href={`/lavori#${s.id}`}>{s.t}</Link> · {s.l} · render di progetto</span>
          <span className="dots">
            {SLIDES.map((x, k) => (
              <button key={x.src} aria-label={`Mostra: ${x.t}`} aria-current={k === i} onClick={() => { setI(k); setAuto(false); }} />
            ))}
          </span>
        </div>
        <div className="facts2">
          <div><b>2008</b><span>Abilitazione e iscrizione all&apos;Albo dei Geometri di Como, n. 2793</span></div>
          <div><b>2014</b><span>Nasce lo Studio a Locate Varesino (CO)</span></div>
          <div><b>100+</b><span>Progetti svolti tra cantieri, pratiche e consulenze</span></div>
          <div><b>CO · VA</b><span>In presenza tra Como e Varese, a distanza in tutta Italia</span></div>
        </div>
      </div>
    </section>
  );
}
