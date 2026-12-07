"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const SERV = ["Progettazione edilizia", "Pratiche CILA, SCIA e permessi", "Sanatorie e stato legittimo", "Direzione lavori", "Sicurezza CSP e CSE", "Catasto DOCFA e PREGEO", "Successioni e volture", "Due diligence immobiliare", "Computi metrici", "Rilievi laser SLAM", "Topografia GNSS RTK", "APE e Legge 10"];
const TEXT = "Un immobile non è mai solo un progetto. È un rilievo da fare bene, una pratica da depositare nel modo giusto, un cantiere da tenere in ordine e una firma che si assume la responsabilità. Noi ci occupiamo di tutto questo, con un solo referente.";

export default function Manifesto() {
  const tick = useRef<HTMLDivElement>(null);
  const mani = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tw = gsap.to(tick.current, { xPercent: -50, duration: 48, ease: "none", repeat: -1 });
      const words = mani.current!.querySelectorAll(".mw");
      gsap.set(words, { opacity: 0.14 });
      gsap.to(words, { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: mani.current, start: "top 78%", end: "bottom 40%", scrub: true } });
      gsap.timeline({ scrollTrigger: { start: 0, end: "max", onUpdate: (s) => {
        const v = s.getVelocity();
        gsap.to(tw, { timeScale: 1 + Math.min(6, Math.abs(v) / 400), duration: 0.3, overwrite: true });
        gsap.to(tick.current, { skewX: Math.max(-8, Math.min(8, -v / 300)), duration: 0.3, overwrite: "auto" });
      } } });
    });
    return () => ctx.revert();
  }, []);
  return (
    <>
      <div className="ticker" aria-hidden="true">
        <div ref={tick}>{[...SERV, ...SERV].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>
      <section className="band" aria-label="Il nostro approccio">
        <div className="wrap">
          <p className="mani" ref={mani}>
            {TEXT.split(" ").map((w, i) => <span key={i}><span className="mw">{w}</span> </span>)}
          </p>
        </div>
      </section>
    </>
  );
}
