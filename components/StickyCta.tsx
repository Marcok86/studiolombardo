"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Ico } from "./Ico";
import { SITE } from "@/lib/site";

// Barra contatti fissa su telefono: compare dopo l'apertura e sparisce quando il modulo è a schermo.
export default function StickyCta() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const [href, setHref] = useState("/#contatti");
  useEffect(() => {
    let formOn = false;
    const f = document.getElementById("contatti");
    // dipende dalla presenza del modulo nella pagina, leggibile solo dopo il montaggio
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHref(f ? "#contatti" : "/#contatti");
    const io = f && "IntersectionObserver" in window ? new IntersectionObserver(([e]) => { formOn = e.isIntersecting; on(); }, { threshold: 0.05 }) : null;
    if (io && f) io.observe(f);
    const on = () => setShow(scrollY > innerHeight * 0.7 && !formOn);
    on(); addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); io?.disconnect(); };
  }, [path]);
  return (
    <div className={`scta${show ? " on" : ""}`} aria-hidden={!show}>
      <a href={`tel:${SITE.phoneHref}`} tabIndex={show ? 0 : -1}><Ico k="tel" />Chiama</a>
      <a className="go" href={href} tabIndex={show ? 0 : -1}>Richiedi consulenza<Ico k="freccia" /></a>
    </div>
  );
}
