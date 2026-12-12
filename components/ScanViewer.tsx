"use client";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { resp } from "@/lib/immagini";
import styles from "./rilievi/Visore.module.css";

type Stato = "attesa" | "leggero" | "avvia" | "errore";

export default function ScanViewer({ compatto = false }: { compatto?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [stato, setStato] = useState<Stato>("attesa");
  const [Visore, imposta] = useState<ComponentType<{ compatto: boolean }> | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || stato === "errore" || stato === "leggero") return;
    let chiuso = false;
    const attiva = () => {
      const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
      if (stato !== "avvia" && (nav.connection?.saveData || (nav.deviceMemory ?? 8) <= 2 || navigator.hardwareConcurrency <= 2)) {
        setStato("leggero");
        return;
      }
      if (!("ResizeObserver" in window) || !("IntersectionObserver" in window) || !document.createElement("canvas").getContext("2d")) {
        setStato("errore");
        return;
      }
      import("./rilievi/Esplora")
        .then(m => { if (!chiuso) imposta(() => m.default); })
        .catch(() => { if (!chiuso) setStato("errore"); });
    };
    if (stato === "avvia" || !("IntersectionObserver" in window)) {
      attiva();
      return () => { chiuso = true; };
    }
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      attiva();
    }, { rootMargin: "360px 0px" });
    io.observe(el);
    return () => { chiuso = true; io.disconnect(); };
  }, [stato]);

  return (
    <div className={styles.frame} ref={box} data-compatto={compatto}>
      {Visore ? <Visore compatto={compatto} /> : (
        <div className={styles.attesa}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...resp("/img/scan-statica.webp", "(max-width: 760px) 100vw, 600px")}
            alt="Modello dimostrativo di un edificio in nuvola di punti" loading="lazy" width={960} height={768} />
          <span>Modello dimostrativo</span>
          {stato === "leggero" && <button type="button" onClick={() => setStato("avvia")}>Attiva il modello 3D</button>}
          {stato === "errore" && <p role="status">Vista statica. Il visore interattivo non è disponibile.</p>}
        </div>
      )}
    </div>
  );
}
