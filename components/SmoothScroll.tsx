"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Movimento leggero: comparsa discreta dei blocchi .rv allo scorrimento, nient'altro.
// I link al modulo gli segnalano l'apertura e l'eventuale servizio indicato dal link.
export default function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href="#contatti"]');
      if (link && (!link.target || link.target === "_self")) {
        window.dispatchEvent(new CustomEvent("stl:contact", {
          detail: { need: link.dataset.need, intervento: link.dataset.intervento }
        }));
      }
    };
    // WCAG 2.4.11: l'elemento che riceve il focus da tastiera non resta sotto la barra in alto o i pulsanti fissi in basso
    const onFocus = (e: FocusEvent) => {
      const t = e.target as HTMLElement;
      if (!t?.getBoundingClientRect || t.closest("header, .scta, dialog, [role=dialog]")) return;
      const r = t.getBoundingClientRect();
      const alto = (document.getElementById("nav")?.getBoundingClientRect().bottom ?? 0) + 8;
      // su telefono i pulsanti fissi possono comparire durante lo scorrimento: il loro spazio resta sempre riservato
      const scta = document.querySelector<HTMLElement>(".scta");
      const basso = innerHeight - (scta && getComputedStyle(scta).display !== "none" ? 90 : 8);
      if (r.top < alto) scrollBy({ top: r.top - alto, behavior: "instant" });
      else if (r.bottom > basso) scrollBy({ top: r.bottom - basso, behavior: "instant" });
    };
    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("focusin", onFocus); };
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
