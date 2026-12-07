"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { Ico } from "./Ico";
import { AREE } from "@/lib/aree";
import { findService } from "@/lib/pages";
import { SITE } from "@/lib/site";

// Intestazione: menu Servizi a tendina in vetro (aree e schede) su desktop, menu a pannello su tablet e telefono.
export default function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [mega, setMega] = useState(false);
  const [open, setOpen] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { setMega(false); setOpen(false); }, [path]);

  useEffect(() => {
    if (!mega) return;
    const out = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest(".mega-w")) setMega(false); };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, [mega]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { if (mega) megaBtn.current?.focus(); setMega(false); setOpen(false); } };
    document.addEventListener("keydown", k);
    document.documentElement.classList.toggle("menu-open", open);
    return () => document.removeEventListener("keydown", k);
  }, [mega, open]);

  const enter = () => { if (t.current) clearTimeout(t.current); setMega(true); };
  const leave = () => { t.current = setTimeout(() => setMega(false), 160); };
  const contatti = path === "/" ? "#contatti" : "/#contatti";

  return (
    <header className={`nav${solid ? " solid" : ""}${mega ? " mega-on" : ""}`} id="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Studio Tecnico Lombardo, pagina iniziale">
          <Logo />
          <span>
            <b>Studio Tecnico Lombardo</b>
            <small>Geometri · Locate Varesino (CO)</small>
          </span>
        </Link>
        <nav className="links" aria-label="Principale">
          <Link href="/#percorsi">Di cosa hai bisogno</Link>
          <div className="mega-w" onMouseEnter={enter} onMouseLeave={leave}>
            <button ref={megaBtn} className="mega-b" aria-expanded={mega} aria-controls="mega" onClick={(e) => (e.detail === 0 ? setMega((m) => !m) : setMega(true))}>
              Servizi <Ico k="chev" />
            </button>
            <div className="mega" id="mega" hidden={!mega}>
              <div className="mega-in">
                {AREE.map((a) => (
                  <div className="mega-col" key={a.id}>
                    <Link className="mega-h" href={`/servizi#${a.id}`}><span className="dest-ic"><Ico k={a.icon} /></span>{a.title}</Link>
                    {a.slugs.map((sl) => <Link key={sl} href={`/${sl}`}>{findService(sl)!.label}</Link>)}
                  </div>
                ))}
                <div className="mega-foot">
                  <span>Non sai da dove partire? Descrivi l&apos;immobile, ti indichiamo noi il percorso.</span>
                  <Link href="/servizi">Tutti i servizi →</Link>
                </div>
              </div>
            </div>
          </div>
          <Link href="/lavori">Progetti</Link>
          <Link href="/rilievi-laser-scanner">Rilievi 3D</Link>
          <Link href="/studio">Lo Studio</Link>
          <Link className="btn green" href={contatti}><span className="lg">Richiedi una consulenza</span><span className="sm">Contattaci</span></Link>
        </nav>
        <button className="burger" aria-label={open ? "Chiudi il menu" : "Apri il menu"} aria-expanded={open} aria-controls="mmenu" onClick={() => setOpen((o) => !o)}>
          <Ico k={open ? "x" : "menu"} />
        </button>
      </div>

      <div className="mmenu" id="mmenu" hidden={!open}>
        <nav aria-label="Menu" className="mm-in">
          <Link className="mm-big" href="/#percorsi">Di cosa hai bisogno</Link>
          <p className="mm-l">Servizi</p>
          {AREE.map((a) => (
            <div className={`mm-acc${acc === a.id ? " on" : ""}`} key={a.id}>
              <button aria-expanded={acc === a.id} onClick={() => setAcc(acc === a.id ? null : a.id)}>
                <span className="dest-ic"><Ico k={a.icon} /></span>{a.title}<Ico k="chev" className="chev" />
              </button>
              {acc === a.id && (
                <div className="mm-sub">
                  {a.slugs.map((sl) => <Link key={sl} href={`/${sl}`}>{findService(sl)!.label}</Link>)}
                </div>
              )}
            </div>
          ))}
          <Link className="mm-big" href="/servizi">Tutti i servizi</Link>
          <Link className="mm-big" href="/lavori">Progetti</Link>
          <Link className="mm-big" href="/studio">Lo Studio</Link>
          <div className="mm-cta">
            <Link className="btn green" href={contatti} onClick={() => setOpen(false)}>Richiedi una consulenza</Link>
            <a className="btn glass" href={`tel:${SITE.phoneHref}`}><Ico k="tel" />{SITE.phone}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
