"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { resp } from "@/lib/immagini";

// Render dei progetti dello Studio in dissolvenza lenta, con didascalia e collegamento al progetto.
const SLIDES = [
  { src: "tcr-01", t: "Nuovo complesso residenziale", l: "Tradate (VA)", id: "complesso-tradate" },
  { src: "tvs-02", t: "Nuova villa singola", l: "Tradate (VA)", id: "villa-tradate" },
  { src: "bp-01", t: "Villa bifamiliare", l: "Locate Varesino (CO)", id: "bifamiliare-locate" }
];

export default function EdHero() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  // Si scarica solo l'immagine successiva, qualche secondo prima che compaia: chi lascia la pagina presto non paga le altre.
  const [pronte, setPronte] = useState<number[]>([0]);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setPronte((v) => { const n = (i + 1) % SLIDES.length; return v.includes(n) ? v : [...v, n]; }), 4000);
    return () => clearTimeout(t);
  }, [i, auto]);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 7000);
    return () => clearInterval(t);
  }, [auto]);
  const s = SLIDES[i];
  return (
    <>
      <section className="hx" aria-label="Presentazione">
        <div className="hx-img">
          {SLIDES.map((x, k) => (pronte.includes(k) || k === i) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={x.src} {...resp(`/img/lavori/${x.src}.webp`, "max(100vw, 141svh)")} alt={`Render di progetto: ${x.t}, ${x.l}`} className={k === i ? "on" : ""}
              fetchPriority={k === 0 ? "high" : "low"} aria-hidden={k !== i} />
          ))}
        </div>
        <div className="wrap">
          <p className="lab">Studio tecnico · Geometri dal 2008</p>
          <h1>Progettazione e servizi per l&apos;edilizia</h1>
          <p className="sub">Un unico referente per pratiche edilizie, rilievi 3D e direzione lavori, dalla prima verifica all&apos;agibilità.</p>
          <div className="cta">
            <a className="btn gold" href="#contatti">Richiedi una valutazione</a>
            <Link className="btn ghost" href="/lavori">Guarda i progetti</Link>
          </div>
        </div>
        <div className="hx-cap">
          <span><Link href={`/lavori/${s.id}`}>{s.t}</Link> · {s.l} · render</span>
          <span className="dots">
            {SLIDES.map((x, k) => (
              <button key={x.src} aria-label={`Mostra: ${x.t}`} aria-current={k === i} onClick={() => { setI(k); setAuto(false); }} />
            ))}
          </span>
        </div>
      </section>
      <nav className="home-paths wrap" aria-label="Scegli un servizio">
        <ul>
          <li><Link href="/ristrutturare-casa">Voglio ristrutturare</Link></li>
          <li><Link href="/verifica-conformita-immobile">Devo verificare un immobile</Link></li>
          <li><Link href="/servizi#rilievi">Mi serve un rilievo</Link></li>
        </ul>
      </nav>
      <section className="stats" aria-label="Lo Studio in numeri">
        <div className="wrap">
          <div>
            <div><b>18 anni</b><span>di attività, iscritti all&apos;Albo dal 2008</span></div>
            <div><b>100+</b><span>progetti tra cantieri, pratiche e consulenze</span></div>
            <div><b>3D</b><span>rilievi laser SLAM e GNSS RTK con strumenti propri</span></div>
            <div><b>1</b><span>referente per tutto l&apos;intervento</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
