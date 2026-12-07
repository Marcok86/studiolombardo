"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window { __lenis?: Lenis | null }
}

// Niente animazioni per chi chiede movimento ridotto e per i motori di ricerca: il testo deve essere sempre visibile.
const reduced = () => typeof window !== "undefined" && (window.matchMedia("(prefers-reduced-motion: reduce)").matches || /bot|crawl|spider|slurp|lighthouse|inspectiontool/i.test(navigator.userAgent));

export function scrollToTarget(target: Element | number, offset = -70) {
  const l = window.__lenis;
  if (l) l.scrollTo(target as HTMLElement | number, { offset, duration: 1.4 });
  else if (typeof target === "number") window.scrollTo({ top: target, behavior: reduced() ? "auto" : "smooth" });
  else (target as HTMLElement).scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
}

export default function SmoothScroll() {
  const path = usePathname();

  // Lenis + collegamento a ScrollTrigger, una volta sola
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = null; };
  }, []);

  // Ancore interne e scelta del servizio nel modulo
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a") as HTMLAnchorElement | null;
      if (!a) return;
      const need = a.dataset.need;
      if (need) window.dispatchEvent(new CustomEvent("stl:need", { detail: need }));
      const href = a.getAttribute("href") || "";
      const hash = href.startsWith("#") ? href : href.startsWith("/#") && window.location.pathname === "/" ? href.slice(1) : "";
      if (!hash) return;
      const t = hash === "#top" ? 0 : document.querySelector(hash);
      if (t === null) return;
      e.preventDefault();
      scrollToTarget(t as Element | number, hash === "#top" ? 0 : -70);
      history.replaceState(null, "", hash === "#top" ? window.location.pathname : hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Rivelazioni comuni a tutte le pagine, rifatte a ogni cambio di pagina
  useEffect(() => {
    if (reduced()) {
      document.querySelectorAll<HTMLElement>(".nums b[data-n]").forEach((b) => (b.textContent = (b.dataset.n === "yrs" ? String(new Date().getFullYear() - 2008) : b.dataset.n) + (b.dataset.s || "")));
      return;
    }
    if (window.location.hash && window.location.hash.length > 1) {
      const t = document.querySelector(window.location.hash);
      if (t) setTimeout(() => scrollToTarget(t, -70), 60);
    } else window.__lenis?.scrollTo(0, { immediate: true });

    const ctx = gsap.context(() => {
      document.querySelectorAll(".split").forEach((el) => {
        if (el.id === "h1") return;
        gsap.from(el.querySelectorAll(".w>span"), { yPercent: 115, duration: 1.1, ease: "power4.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      const big = document.querySelectorAll("#big span");
      if (big.length) gsap.from(big, { yPercent: 100, opacity: 0, stagger: 0.05, duration: 1, ease: "power4.out", scrollTrigger: { trigger: "#big", start: "top 95%" } });
      const portrait = document.querySelector("#portrait");
      if (portrait) {
        gsap.fromTo(portrait, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.4, ease: "power4.inOut", scrollTrigger: { trigger: portrait, start: "top 82%" } });
        gsap.fromTo(portrait.querySelector("img"), { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: portrait, start: "top 82%" } });
      }
      document.querySelectorAll<HTMLElement>(".nums b[data-n]").forEach((b) => {
        const n = b.dataset.n === "yrs" ? new Date().getFullYear() - 2008 : Number(b.dataset.n);
        const suf = b.dataset.s || "";
        const o = { v: 0 };
        b.textContent = "0" + suf;
        gsap.to(o, { v: n, duration: 2, ease: "power3.out", scrollTrigger: { trigger: b, start: "top 88%" }, onUpdate: () => { b.textContent = Math.round(o.v) + suf; } });
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) =>
        gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } })
      );
    });

    // pulsanti "magnetici"
    const mags = Array.from(document.querySelectorAll<HTMLElement>(".mag"));
    const fine = window.matchMedia("(pointer:fine)").matches;
    const offs: (() => void)[] = [];
    if (fine) mags.forEach((b) => {
      const mv = (e: PointerEvent) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`; };
      const lv = () => { b.style.transition = "transform .5s cubic-bezier(.2,.8,.2,1)"; b.style.transform = ""; setTimeout(() => (b.style.transition = ""), 500); };
      b.addEventListener("pointermove", mv); b.addEventListener("pointerleave", lv);
      offs.push(() => { b.removeEventListener("pointermove", mv); b.removeEventListener("pointerleave", lv); });
    });
    const id = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => { clearTimeout(id); ctx.revert(); offs.forEach((f) => f()); };
  }, [path]);

  return null;
}
