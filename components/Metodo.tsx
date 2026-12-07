"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const PH = [
  ["Ascolto e rilievo", "Partiamo dall'immobile com'è davvero: sopralluogo, documenti, accesso agli atti e, quando serve, rilievo laser SLAM e GNSS."],
  ["Progetto", "Disegniamo la soluzione dentro le regole: piano del Comune, vincoli, strutture, costi. Ti diciamo prima cosa è possibile e cosa no."],
  ["Pratiche", "Scegliamo il titolo edilizio giusto e lo depositiamo noi. Con Comune, Catasto ed enti dialoghiamo direttamente."],
  ["Cantiere e consegna", "Direzione lavori, sicurezza, contabilità. Poi fine lavori, catasto aggiornato e agibilità: un immobile in regola, documentato."]
];
const LAB = ["Nuvola di punti", "Disegno di progetto", "Pratica depositata", "Progetto costruito"];

export default function Metodo() {
  const sec = useRef<HTMLElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const [i, setI] = useState(0);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPinned(true);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec.current, start: "top top", end: "+=320%", pin: true, scrub: 0.6, onUpdate: (s) => {
        setI(Math.min(3, Math.floor(s.progress * 4)));
        bars.current.forEach((b, j) => { if (b) b.style.width = Math.max(0, Math.min(100, (s.progress * 4 - j) * 100)) + "%"; });
      } } });
      tl.to(".L2", { clipPath: "inset(0 0 0 0%)", ease: "power2.inOut", duration: 1 }, 0.6)
        .fromTo(".L3 svg", { opacity: 0, scale: 2.4 }, { opacity: 0.9, scale: 1, ease: "back.out(2)", duration: 0.5 }, 1.8)
        .to(".L4", { clipPath: "inset(0 0 0 0%)", ease: "power2.inOut", duration: 1 }, 2.8)
        .to(".L3 svg", { opacity: 0, duration: 0.3 }, 3.1)
        .to({}, { duration: 0.6 });
    }, sec);
    return () => ctx.revert();
  }, []);
  return (
    <section id="metodo" ref={sec} aria-label="Il metodo">
      <div className={`wrap lay ${pinned ? "pinned" : "pinned-off"}`}>
        <div>
          <h2>Quattro strati, un solo referente.</h2>
          <div className="phases">
            {PH.map((p, j) => (
              <div key={p[0]} className={`phase${j === i ? " on" : ""}`}>
                <h3><small>{j + 1}</small>{p[0]}</h3>
                <p>{p[1]}</p>
              </div>
            ))}
          </div>
          <div className="pnav" aria-hidden="true">
            {PH.map((p, j) => <i key={p[0]}><b ref={(el) => { bars.current[j] = el; }} /></i>)}
          </div>
        </div>
        <div className="frame" aria-hidden="true">
          <div className="L1">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/img/bifamiliare.webp" alt="" /></div>
          <div className="L2">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/img/bifamiliare-linee.webp" alt="" /></div>
          <div className="L3">
            <svg viewBox="0 0 240 240">
              <defs><path id="ring" d="M120 120m-92 0a92 92 0 1 1 184 0a92 92 0 1 1-184 0" /></defs>
              <g fill="none" stroke="#8C2F1F" strokeWidth="5"><circle cx="120" cy="120" r="112" /><circle cx="120" cy="120" r="76" strokeWidth="3" /></g>
              <text fill="#8C2F1F" fontFamily="Inter Tight Variable,sans-serif" fontWeight="700" fontSize="17" letterSpacing="3.2"><textPath href="#ring">STUDIO TECNICO LOMBARDO · PRATICA EDILIZIA ·</textPath></text>
              <text x="120" y="114" textAnchor="middle" fill="#8C2F1F" fontFamily="Inter Tight Variable,sans-serif" fontWeight="800" fontSize="25">DEPOSITATA</text>
              <text x="120" y="142" textAnchor="middle" fill="#8C2F1F" fontFamily="Inter Tight Variable,sans-serif" fontWeight="600" fontSize="14">Comune · Catasto</text>
            </svg>
          </div>
          <div className="L4">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/img/bifamiliare.webp" alt="" /></div>
          <span className="flab">{pinned ? LAB[i] : LAB[3]}</span>
        </div>
      </div>
      <p className="wrap" style={{ fontSize: 13, color: "#8E8778", marginTop: 0, paddingBottom: 32 }}>Esempio su render di progetto della villa bifamiliare di Locate Varesino.</p>
    </section>
  );
}
