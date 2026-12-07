"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Movimento leggero: comparsa discreta dei blocchi .rv allo scorrimento, nient'altro.
// Gestisce anche i link con data-need (preseleziona il servizio nel modulo). Lo scorrimento è quello nativo del browser.
export default function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a") as HTMLAnchorElement | null;
      const need = a?.dataset.need;
      if (need) window.dispatchEvent(new CustomEvent("stl:need", { detail: need }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv:not(.in)"));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || /bot|crawl|spider|slurp|lighthouse|inspectiontool/i.test(navigator.userAgent);
    if (still || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);

  return null;
}
