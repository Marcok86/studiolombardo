"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const txt = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cur = ref.current!;
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy, raf = 0;
    const check = (el: Element | null) => {
      const h = el?.closest<HTMLElement>("[data-cur]");
      cur.classList.toggle("big", !!h);
      if (h && txt.current) txt.current.textContent = h.dataset.cur || "";
    };
    const mv = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; check(e.target as Element); };
    const sc = () => check(document.elementFromPoint(tx, ty));
    const lp = () => { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cur.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(lp); };
    addEventListener("pointermove", mv, { passive: true });
    addEventListener("scroll", sc, { passive: true });
    lp();
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", mv); removeEventListener("scroll", sc); };
  }, []);
  return (
    <div id="cur" ref={ref} aria-hidden="true">
      <i />
      <span ref={txt} />
    </div>
  );
}
