"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { PROGETTI } from "@/lib/progetti";

// Carosello 3D dei progetti: le schede ruotano in prospettiva in base alla distanza dal centro.
// Si scorre con trascinamento, rotellina, frecce o tocco; senza JS resta una fila scorrevole normale.
export default function Coverflow() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = track.current; if (!t) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(t.children) as HTMLElement[];
    let raf = 0;
    const paint = () => {
      raf = 0;
      const c = t.scrollLeft + t.clientWidth / 2;
      cards.forEach((el) => {
        const m = el.offsetLeft + el.offsetWidth / 2; const d = Math.max(-1.6, Math.min(1.6, (m - c) / el.offsetWidth));
        el.style.setProperty("--d", d.toFixed(3));
        el.style.setProperty("--a", Math.abs(d).toFixed(3));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint(); t.addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll);
    if (!reduce) t.classList.add("cf-3d");
    // trascinamento col mouse
    let down = false, sx = 0, sl = 0, moved = false;
    const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = t.scrollLeft; t.classList.add("drag"); };
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; t.scrollLeft = sl - dx; };
    const pu = () => { if (!down) return; down = false; t.classList.remove("drag"); };
    const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    t.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu); t.addEventListener("click", clk, true);
    // centra la seconda scheda all'avvio
    t.scrollLeft = cards[1] ? cards[1].offsetLeft + cards[1].offsetWidth / 2 - t.clientWidth / 2 : 0;
    return () => { t.removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); t.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu); t.removeEventListener("click", clk, true); };
  }, []);

  const go = (d: number) => { const t = track.current; if (t) t.scrollBy({ left: d * (t.firstElementChild as HTMLElement).offsetWidth * 0.9, behavior: "smooth" }); };

  return (
    <div className="cf">
      <div className="cf-track" ref={track} tabIndex={0} aria-label="Progetti dello Studio, scorri lateralmente"
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
        {PROGETTI.map((p) => (
          <Link className="cf-card" key={p.id} href={`/lavori#${p.id}`} draggable={false}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/img/lavori/${p.img[0]}-m.webp`} alt={`Render di progetto: ${p.titolo}, ${p.luogo}`} loading="lazy" draggable={false} />
            <span className="cf-cap"><small>{p.tipo} · {p.luogo}</small><b>{p.titolo}</b><i>Vedi il progetto →</i></span>
          </Link>
        ))}
      </div>
      <div className="cf-nav">
        <button onClick={() => go(-1)} aria-label="Progetto precedente">←</button>
        <Link className="btn green" href="/lavori">Tutti i progetti</Link>
        <button onClick={() => go(1)} aria-label="Progetto successivo">→</button>
      </div>
    </div>
  );
}
