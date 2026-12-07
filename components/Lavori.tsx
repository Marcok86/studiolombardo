"use client";

const L = [
  { k: "complesso", t: "Complesso residenziale plurifamiliare", p: "Tradate (VA)", r: "Progetto, permesso di costruire, direzione lavori" },
  { k: "interni-tradate", t: "Villa singola, progetto degli interni", p: "Tradate (VA)", r: "Progetto architettonico e d'interni, pratiche" },
  { k: "bifamiliare", t: "Villa bifamiliare, progetto e vendita", p: "Locate Varesino (CO)", r: "Progetto, titolo edilizio, gestione dell'intervento" },
  { k: "gallarate", t: "Appartamento ripensato per una famiglia", p: "Gallarate (VA)", r: "Progetto d'interni, CILA, render" }
];

export default function Lavori() {
  return (
    <section className="band" id="lavori">
      <div className="wrap">
        <div className="lv-head">
          <div>
            <p className="eyebrow">Lavori</p>
            <h2>Dal disegno <em>al progetto</em>.</h2>
            <p>Trascina il cursore su ogni immagine: a sinistra il disegno, a destra il render di progetto. Sotto, il ruolo dello Studio.</p>
          </div>
        </div>
        <div className="pjs">
          {L.map((l) => (
            <article className="pj rv" key={l.k}>
              <div className="cmp">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/img/${l.k}-linee.webp`} alt={`Disegno a linee: ${l.t}`} loading="lazy" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="r" src={`/img/${l.k}.webp`} alt={`Render di progetto: ${l.t}`} loading="lazy" />
                <div className="h" />
                <span className="tag" style={{ left: 12 }}>Disegno</span>
                <span className="tag" style={{ right: 12 }}>Render</span>
                <input type="range" min={0} max={100} defaultValue={55} aria-label={`Confronta disegno e render: ${l.t}`}
                  onInput={(e) => (e.currentTarget.parentElement as HTMLElement).style.setProperty("--x", e.currentTarget.value + "%")} />
              </div>
              <h3>{l.t}</h3>
              <div className="meta"><b>{l.p}</b><span>{l.r}</span></div>
            </article>
          ))}
        </div>
        <p style={{ fontSize: 13, color: "var(--mute)", marginTop: 20 }}>Le immagini a colori sono render di progetto; i disegni a linee sono elaborati a partire dagli stessi render.</p>
      </div>
    </section>
  );
}
