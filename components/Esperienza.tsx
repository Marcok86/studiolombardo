"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Strato di esperienza: parallasse allo scorrimento e al puntatore, schede in vetro che si inclinano in 3D con riflesso,
// pulsanti "magnetici", luce che segue il puntatore sulle fasce scure, numeri che contano, barra di avanzamento.
// Tutto spento con "riduci movimento"; inclinazione e magnetismo solo con mouse (non al tocco).
const TILT = ".hx-serv a, .hx-need-list a, .rel a, .step, .team div, .hx-steps, [data-tilt]";
const MAGNET = ".btn.green, .btn.gold, .btn.glass, .hx-more";
const GLOW = ".hx-stats, .cbox, .dark";

export default function Esperienza() {
  const path = usePathname();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const root = document.documentElement;
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: EventTarget, ev: K | string, fn: (e: never) => void, o?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn as EventListener, o);
      off.push(() => t.removeEventListener(ev, fn as EventListener));
    };

    // numeri che contano quando entrano in vista
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-to]"));
    if (!reduce && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target as HTMLElement; io.unobserve(el);
        const to = Number(el.dataset.to); const from = to > 1000 ? to - 40 : 0; const t0 = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / 1400); const e = 1 - Math.pow(1 - k, 3);
          el.textContent = String(Math.round(from + (to - from) * e)) + (el.dataset.s || "");
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }), { threshold: 0.6 });
      counters.forEach((c) => io.observe(c));
      off.push(() => io.disconnect());
    }

    if (reduce) return () => off.forEach((f) => f());
    root.classList.add("xp");

    // scorrimento: barra di avanzamento, parallasse dell'immagine d'apertura e dei livelli [data-speed]
    const bar = document.createElement("div"); bar.className = "xp-bar"; document.body.appendChild(bar);
    off.push(() => bar.remove());
    const heroImg = document.querySelector<HTMLElement>(".hx-bg img");
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-speed]"));
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
        if (heroImg && y < innerHeight * 1.4) heroImg.style.setProperty("--sy", `${y * 0.22}px`);
        layers.forEach((l) => {
          const r = l.getBoundingClientRect(); const c = r.top + r.height / 2 - innerHeight / 2;
          l.style.setProperty("--py", `${(-c * Number(l.dataset.speed)).toFixed(1)}px`);
        });
      });
    };
    onScroll(); on(window, "scroll", onScroll, { passive: true }); on(window, "resize", onScroll);

    if (!fine) return () => off.forEach((f) => f());

    // puntatore sull'apertura: l'immagine e il vetro si muovono su piani diversi
    const hx = document.querySelector<HTMLElement>(".hx");
    if (hx) {
      on(hx, "pointermove", (e: PointerEvent) => {
        const r = hx.getBoundingClientRect();
        hx.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        hx.style.setProperty("--my", ((e.clientY - r.top) / Math.min(r.height, innerHeight) - 0.5).toFixed(3));
      });
      on(hx, "pointerleave", () => { hx.style.setProperty("--mx", "0"); hx.style.setProperty("--my", "0"); });
    }

    // schede in vetro che si inclinano verso il puntatore, con riflesso
    document.querySelectorAll<HTMLElement>(TILT).forEach((el) => {
      el.classList.add("tilt");
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        const max = r.width > 420 ? 3 : 8;
        el.style.setProperty("--rx", `${((0.5 - y) * max).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((x - 0.5) * max).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`); el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
        el.classList.add("tilting");
      });
      on(el, "pointerleave", () => { el.classList.remove("tilting"); el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); });
    });

    // pulsanti magnetici
    document.querySelectorAll<HTMLElement>(MAGNET).forEach((el) => {
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1)}px`;
      });
      on(el, "pointerleave", () => { el.style.translate = ""; });
    });

    // luce che segue il puntatore sulle superfici scure
    document.querySelectorAll<HTMLElement>(GLOW).forEach((el) => {
      el.classList.add("glow");
      on(el, "pointermove", (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--lx", `${e.clientX - r.left}px`); el.style.setProperty("--ly", `${e.clientY - r.top}px`);
      });
    });

    return () => { off.forEach((f) => f()); root.classList.remove("xp"); };
  }, [path]);

  return null;
}
