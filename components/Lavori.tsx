"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Split from "./Split";

const L = [
  { k: "complesso", t: "Complesso residenziale plurifamiliare", p: "Tradate (VA)", r: "Progetto, permesso di costruire, direzione lavori" },
  { k: "interni-tradate", t: "Villa singola, progetto degli interni", p: "Tradate (VA)", r: "Progetto architettonico e d'interni, pratiche" },
  { k: "bifamiliare", t: "Villa bifamiliare, progetto e vendita", p: "Locate Varesino (CO)", r: "Progetto, titolo edilizio, gestione dell'intervento" },
  { k: "gallarate", t: "Appartamento ripensato per una famiglia", p: "Gallarate (VA)", r: "Progetto d'interni, CILA, render" },
  { k: "azzate", t: "Recupero di sottotetto ai fini abitativi", p: "Azzate (VA)", r: "Progetto, verifica dei requisiti, pratica edilizia" }
];

export default function Lavori() {
  const sec = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(1);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(rail.current!.children);
    const ioC = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setN(cards.indexOf(e.target) + 1); }), { threshold: 0.6 });
    cards.forEach((c) => ioC.observe(c));
    let ioS: IntersectionObserver | null = null;
    if (!reduce) {
      ioS = new IntersectionObserver((es) => es.forEach((en) => {
        if (!en.isIntersecting) return;
        const c = en.target as HTMLElement; ioS!.unobserve(c);
        const t0 = performance.now();
        const an = (t: number) => { const k = Math.min(1, (t - t0) / 1700); c.style.setProperty("--x", 55 + Math.sin(k * Math.PI * 2) * 32 * (1 - k) + "%"); if (k < 1) requestAnimationFrame(an); };
        requestAnimationFrame(an);
      }), { threshold: 0.65 });
      rail.current!.querySelectorAll(".cmp").forEach((c) => ioS!.observe(c));
    }
    const mm = gsap.matchMedia();
    if (!reduce) mm.add("(min-width: 900px)", () => {
      document.documentElement.classList.add("hpin");
      const dist = () => rail.current!.scrollWidth - innerWidth;
      gsap.to(rail.current, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: sec.current, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      return () => document.documentElement.classList.remove("hpin");
    });
    return () => { ioC.disconnect(); ioS?.disconnect(); mm.revert(); };
  }, []);
  return (
    <section className="band" id="lavori" ref={sec}>
      <div className="wrap lv-head">
        <div>
          <Split text="Dal disegno al progetto." />
          <p>Trascina il cursore su ogni immagine: a sinistra la linea del disegno, a destra il render di progetto. Sotto, il ruolo dello Studio.</p>
        </div>
        <div className="count" aria-hidden="true"><span>{n}</span> <small>/ {L.length}</small></div>
      </div>
      <div className="rail2" ref={rail} tabIndex={0} aria-label="Progetti">
        {L.map((l) => (
          <article className="pj" key={l.k}>
            <div className="cmp" data-cur="Trascina">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/${l.k}-linee.webp`} alt={`Disegno a linee: ${l.t}`} loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="r" src={`/img/${l.k}.webp`} alt={`Render di progetto: ${l.t}`} loading="lazy" />
              <div className="h" />
              <span className="tag" style={{ left: 14 }}>Disegno</span>
              <span className="tag" style={{ right: 14 }}>Render di progetto</span>
              <input type="range" min={0} max={100} defaultValue={55} aria-label={`Confronta disegno e render: ${l.t}`}
                onInput={(e) => (e.currentTarget.parentElement as HTMLElement).style.setProperty("--x", e.currentTarget.value + "%")} />
            </div>
            <h3>{l.t}</h3>
            <div className="meta"><b>{l.p}</b><span>{l.r}</span></div>
          </article>
        ))}
      </div>
      <p className="wrap" style={{ fontSize: 13, color: "var(--mute)", marginTop: 8 }}>Le immagini a colori sono render di progetto; i disegni a linee sono elaborati a partire dagli stessi render.</p>
    </section>
  );
}
