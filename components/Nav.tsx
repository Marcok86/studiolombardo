"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

export default function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`nav${solid ? " solid" : ""}`} id="nav">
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
          <Link href="/#servizi">Servizi</Link>
          <Link href="/#lavori">Lavori</Link>
          <Link href="/#rilievi">Rilievi 3D</Link>
          <Link href="/#studio">Lo Studio</Link>
          <Link className="btn gold" href={path === "/" ? "#contatti" : "/#contatti"}><span className="lg">Parliamo del tuo immobile</span><span className="sm">Contattaci</span></Link>
        </nav>
      </div>
    </header>
  );
}
