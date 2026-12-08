"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Progetto } from "@/lib/progetti";
import Link from "next/link";
import { resp } from "@/lib/immagini";

// Schede caso con galleria: immagine principale che cambia passando sulle miniature, visore a tutto schermo
// con frecce, tastiera (← → Esc) e scorrimento al tocco.
// solo: pagina del singolo progetto (titolo e numero sono già nella testata).
export default function Galleria({ progetti, solo = false }: { progetti: Progetto[]; solo?: boolean }) {
  const [open, setOpen] = useState<{ p: number; i: number } | null>(null);
  const [cur, setCur] = useState<number[]>(() => progetti.map(() => 0));

  const step = useCallback((d: number) => setOpen((o) => o && { p: o.p, i: (o.i + d + progetti[o.p].img.length) % progetti[o.p].img.length }), [progetti]);

  const aperta = open !== null;
  const dlg = useRef<HTMLDivElement>(null);
  const torna = useRef<HTMLElement | null>(null); // l'elemento che ha aperto la galleria: ci torna il focus alla chiusura
  const apri = (p: number, i: number) => { torna.current = document.activeElement as HTMLElement | null; setOpen({ p, i }); };

  // Finestra modale vera (WCAG 2.4.3, 2.1.2): fuori portale, resto della pagina inerte, focus dentro e Tab che non esce.
  useEffect(() => {
    if (!aperta) return;
    const fuori = [...document.body.children].filter((e) => e !== dlg.current) as HTMLElement[];
    fuori.forEach((e) => e.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    dlg.current?.querySelector<HTMLButtonElement>("button[data-chiudi]")?.focus();
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dlg.current) {
        const b = [...dlg.current.querySelectorAll<HTMLElement>("button")];
        const i = b.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); b[b.length - 1].focus(); }
        else if (!e.shiftKey && i === b.length - 1) { e.preventDefault(); b[0].focus(); }
      }
    };
    document.addEventListener("keydown", k);
    return () => {
      document.removeEventListener("keydown", k);
      fuori.forEach((e) => e.removeAttribute("inert"));
      document.body.style.overflow = "";
      torna.current?.focus();
    };
  }, [aperta, step]);

  const x0 = useRef(0); // inizio dello scorrimento col dito, conservato tra un rendering e l'altro
  return (
    <>
      <div className="cases">
        {progetti.map((p, pi) => (
          <article className="case rv" id={p.id} key={p.id}>
            <button className="case-main" onClick={() => apri(pi, cur[pi])}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...resp(`/img/lavori/${p.img[cur[pi]]}-m.webp`, "(max-width: 900px) calc(100vw - 40px), 60vw")} alt={`Render di progetto: ${p.titolo}, ${p.luogo}`} width={1100} height={620} loading={pi < 1 ? "eager" : "lazy"} fetchPriority={pi < 1 ? "high" : "auto"} />
              {!solo && <span className="case-n" aria-hidden="true">{String(pi + 1).padStart(2, "0")}</span>}
              <span className="case-zoom">Apri la galleria · {p.img.length} immagini</span>
            </button>
            <div className="case-body">
              {!solo && <p className="eyebrow">{p.tipo} · {p.luogo}</p>}
              {!solo && <h2>{p.titolo}</h2>}
              <p className="case-need"><b>L&apos;esigenza.</b> {p.esigenza}</p>
              <p className="case-rl"><b>Il ruolo dello Studio</b></p>
              <ul className="case-roles">{p.ruolo.map((r) => <li key={r}>{r}</li>)}</ul>
              <div className="case-th">
                {p.img.map((src, i) => (
                  <button key={src} className={i === cur[pi] ? "on" : ""} aria-label={`Immagine ${i + 1} di ${p.img.length}`}
                    onMouseEnter={() => setCur((c) => c.map((v, j) => (j === pi ? i : v)))}
                    onFocus={() => setCur((c) => c.map((v, j) => (j === pi ? i : v)))}
                    onClick={() => apri(pi, i)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/img/lavori/${src}-q.webp`} alt="" loading="lazy" width={240} height={240} />
                  </button>
                ))}
              </div>
              {!solo && <Link className="tl-link case-link" href={`/lavori/${p.id}`}>Scheda del progetto</Link>}
            </div>
          </article>
        ))}
      </div>

      {open && createPortal(
        <div className="lbx" ref={dlg} role="dialog" aria-modal="true" aria-label={progetti[open.p].titolo} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}
          onTouchStart={(e) => { x0.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 40) step(d < 0 ? 1 : -1); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={open.i} src={`/img/lavori/${progetti[open.p].img[open.i]}.webp`} alt={`Render di progetto: ${progetti[open.p].titolo}`} />
          <div className="lbx-bar">
            <span><b>{progetti[open.p].titolo}</b> · {progetti[open.p].luogo} · {open.i + 1}/{progetti[open.p].img.length}</span>
            <span className="lbx-btns">
              <button onClick={() => step(-1)} aria-label="Immagine precedente">←</button>
              <button onClick={() => step(1)} aria-label="Immagine successiva">→</button>
              <button onClick={() => setOpen(null)} aria-label="Chiudi la galleria" data-chiudi>✕</button>
            </span>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
