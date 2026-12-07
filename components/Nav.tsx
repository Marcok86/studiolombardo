"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

export default function Nav() {
  const path = usePathname();
  const home = path === "/";
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      const limit = home ? window.innerHeight * 1.6 : 60;
      setSolid(y > limit);
      if (y > limit + 80 && y > last + 2) setHide(true);
      else if (y < last - 2) setHide(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [home]);

  return (
    <header className={`nav${solid ? " solid" : ""}${hide ? " hide" : ""}`} id="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Studio Tecnico Lombardo, pagina iniziale">
          <Logo />
          <span>
            <b>Studio Tecnico Lombardo</b>
            <small>Geometri dal 2008 · Locate Varesino</small>
          </span>
        </Link>
        <nav className="links" aria-label="Principale">
          <Link href="/#percorsi">Di cosa hai bisogno</Link>
          <Link href="/verifica-conformita-immobile">Verifica conformità</Link>
          <Link href="/#lavori">Lavori</Link>
          <Link href="/rilievi-laser-scanner">Rilievi 3D</Link>
          <Link href="/#studio">Lo Studio</Link>
          <Link className="btn gold mag" href={path === "/privacy" ? "/#contatti" : "#contatti"}>Parliamo del tuo immobile</Link>
        </nav>
      </div>
    </header>
  );
}
