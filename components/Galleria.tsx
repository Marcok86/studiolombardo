"use client";
import { useEffect, useReducer, useRef, useState, useSyncExternalStore, type KeyboardEvent, type TouchEvent } from "react";
import Link from "next/link";
import type { Progetto } from "@/lib/progetti";
import { resp } from "@/lib/immagini";
import { viste } from "@/lib/viste";
import styles from "./Galleria.module.css";

const reduce = "(prefers-reduced-motion: reduce)";
const osservaMovimento = (notify: () => void) => {
  const media = matchMedia(reduce);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const numero = (n: number) => String(n).padStart(2, "0");

// Un unico orologio per tutto il portfolio. Se due progetti sono affiancati
// le immagini cambiano a turno. Non scarichiamo viste di gallerie fuori schermo.
function useRotazione() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const album = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-album]"));
    const visibili = new Set<Element>();
    let turno = 0;
    let timer: number | undefined;
    function avanza() {
      if (document.hidden || document.querySelector("dialog[open], [aria-modal=true]:not(dialog)") || document.documentElement.classList.contains("menu-open")) return;
      const attivi = album.filter((a) => visibili.has(a) && a.dataset.auto === "true");
      if (!attivi.length) return;
      const el = attivi[turno++ % attivi.length];
      if ((el.matches(":focus-within") || (matchMedia("(hover: hover)").matches && el.matches(":hover"))) && !el.querySelector("[data-play]:focus")) return;
      el.dispatchEvent(new Event("avanza"));
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.intersectionRatio >= .55) visibili.add(e.target);
        else visibili.delete(e.target);
      }
      if (!visibili.size) { window.clearInterval(timer); timer = undefined; }
      else if (timer === undefined) timer = window.setInterval(avanza, 4800);
    }, { threshold: .55 });
    album.forEach((a) => io.observe(a));
    return () => { io.disconnect(); window.clearInterval(timer); };
  }, []);
  return root;
}

function Album({ p, primo, home }: { p: Progetto; primo: boolean; home: boolean }) {
  const n = p.img.length;
  // Manteniamo il render precedente sotto quello in arrivo durante il caricamento.
  const [{ indice, prima, verso, passo }, scorri] = useReducer(
    (vista: { indice: number; prima: number | null; verso: number; passo: number }, d: number) =>
      ({ indice: (vista.indice + d + n) % n, prima: vista.indice, verso: d, passo: vista.passo + 1 }),
    { indice: 0, prima: null, verso: 1, passo: 0 }
  );
  const [vicino, setVicino] = useState(!home);
  const [aperto, setAperto] = useState(false);
  const [manuale, setManuale] = useState<boolean | null>(null);
  const statico = useSyncExternalStore(osservaMovimento, () => matchMedia(reduce).matches, () => true);
  const auto = manuale ?? !statico;
  const corrente = p.img[indice];
  const titolo = viste[corrente] ?? p.titolo;
  const alt = `Render di progetto, ${p.titolo} a ${p.luogo}. ${titolo}`;
  const figura = useRef<HTMLElement>(null);
  const zoom = useRef<HTMLButtonElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const inizio = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = figura.current!;
    const avanti = () => scorri(1);
    el.addEventListener("avanza", avanti);
    // Il lazy loading nativo può anticipare diversi schermi di immagini.
    // In home teniamo lo spazio dell'album e prepariamo i render poco prima dello scroll.
    const anteprima = home ? new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      setVicino(true);
      observer.disconnect();
    }, { rootMargin: "720px 0px" }) : null;
    anteprima?.observe(el);
    return () => {
      el.removeEventListener("avanza", avanti);
      anteprima?.disconnect();
    };
  }, [home]);

  function sposta(d: number) {
    setManuale(false);
    scorri(d);
  }
  function tastiera(e: KeyboardEvent) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      sposta(e.key === "ArrowRight" ? 1 : -1);
    }
    if (e.key === "Tab" && dialogo.current?.open) {
      const tasti = dialogo.current.querySelectorAll("button");
      const primo = tasti[0], ultimo = tasti[tasti.length - 1];
      if (e.shiftKey && e.target === primo) { e.preventDefault(); ultimo.focus(); }
      if (!e.shiftKey && e.target === ultimo) { e.preventDefault(); primo.focus(); }
    }
  }
  const tocco = {
    onTouchStart(e: TouchEvent) {
      inizio.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    },
    onTouchEnd(e: TouchEvent) {
      if (!inizio.current) return;
      const x = e.changedTouches[0].clientX - inizio.current.x;
      const y = e.changedTouches[0].clientY - inizio.current.y;
      inizio.current = null;
      if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.4) {
        if (e.cancelable) e.preventDefault();
        sposta(x < 0 ? 1 : -1);
      }
    },
    onTouchCancel() { inizio.current = null; }
  };
  const contatore = <span className={styles.counter}>{numero(indice + 1)} / {numero(n)}</span>;
  const frecce = <>
    <button type="button" aria-label="Immagine precedente" onClick={() => sposta(-1)}>←</button>
    <button type="button" aria-label="Immagine successiva" onClick={() => sposta(1)}>→</button>
  </>;
  const comando = auto ? "Pausa anteprime" : "Avvia anteprime";
  const sizes = home ? "(max-width: 760px) calc(100vw - 40px), (min-width: 1320px) 590px, 45vw" :
    "(max-width: 900px) calc(100vw - 40px), (min-width: 1320px) 710px, 55vw";
  const foto = (prima === null ? [indice] : [prima, indice]).map((i) => (
    <picture key={i === indice ? passo : passo - 1}>
      <source media="(max-width: 480px)" srcSet={`/img/lavori/${p.img[i]}-t.webp`} />
      <img {...resp(`/img/lavori/${p.img[i]}-m.webp`, sizes)}
        alt={i === indice ? alt : ""} aria-hidden={i !== indice}
        loading={primo || prima !== null ? "eager" : "lazy"}
        fetchPriority={primo && prima === null ? "high" : "auto"}
        onLoad={(e) => {
          if (statico || prima === null || i !== indice || aperto) return;
          e.currentTarget.animate([
            { transform: `translateX(${verso * 12}%)`, opacity: 0 },
            { transform: "translateX(0)", opacity: 1 }
          ], { duration: 540, easing: "cubic-bezier(.22,.68,.26,1)" });
        }} />
    </picture>
  ));
  return (
    <figure className={styles.album} aria-label={`Viste del progetto ${p.titolo}`} data-album={p.id} data-auto={auto} ref={figura} onKeyDown={tastiera}>
      <button type="button" className={`case-main ${styles.main}`} ref={zoom}
        aria-label={`Ingrandisci · ${titolo} · ${p.titolo}`} aria-haspopup="dialog" {...tocco}
        onClick={() => {
          setManuale(false);
          setAperto(true);
          dialogo.current?.showModal();
          dialogo.current?.querySelector<HTMLButtonElement>("[data-chiudi]")?.focus();
        }}>
        {vicino || prima !== null ? foto : <noscript>{foto}</noscript>}
        <span aria-hidden="true" className={styles.expand}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6" /></svg>
        </span>
      </button>
      <figcaption className={styles.bar}>
        <span className={styles.info} aria-live={auto || aperto ? "off" : "polite"} aria-atomic="true">{contatore}<span>{titolo}</span></span>
        <span className={styles.buttons}>
          <button type="button" aria-label={comando} title={comando} data-play="" onClick={() => setManuale(!auto)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d={auto ? "M4 2h2.5v12H4zm5.5 0H12v12H9.5z" : "M4 2l10 6-10 6z"} /></svg>
          </button>
          {frecce}
        </span>
      </figcaption>
      <dialog className={`${aperto ? "lbx" : ""} ${styles.zoom}`} ref={dialogo} aria-label={p.titolo}
        role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onClose={() => { setAperto(false); zoom.current?.focus({ preventScroll: true }); }}>
        {/* Il visore carica la vista originale solo su richiesta. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {aperto && <img src={`/img/lavori/${corrente}.webp`} alt={alt} {...tocco} />}
        <div className={styles.bar}>
          <span className={styles.info} aria-live="polite" aria-atomic="true">{contatore}<span>{titolo}</span></span>
          <span className={styles.buttons}>{frecce}<button type="button" onClick={() => dialogo.current?.close()} aria-label="Chiudi la galleria" data-chiudi>×</button></span>
        </div>
      </dialog>
    </figure>
  );
}

export default function Galleria({ progetti, solo = false, home = false }: { progetti: Progetto[]; solo?: boolean; home?: boolean }) {
  const root = useRotazione();
  const [filtro, setFiltro] = useState<"tutti" | Progetto["gruppo"]>("tutti");
  const archivio = !home && !solo;
  const filtri = [
    ["tutti", "Tutti"],
    ["nuovo", "Nuove costruzioni"],
    ["recupero", "Ristrutturazioni e recuperi"]
  ] as const;
  const conta = (valore: typeof filtro) => progetti.filter((p) => valore === "tutti" || p.gruppo === valore).length;

  return (
    <>
      {archivio && <div className={styles.filters} role="group" aria-label="Filtra i progetti per intervento">
        {filtri.map(([valore, testo]) => (
          <button key={valore} type="button" aria-pressed={valore === filtro} onClick={() => setFiltro(valore)}>
            {testo} <small>{conta(valore)}</small>
          </button>
        ))}
      </div>}
      <div className={home ? `pg ${styles.grid}` : styles.list} ref={root}>
        {progetti.map((p, i) => (
          <article className={styles.item} id={p.id} key={p.id} hidden={filtro !== "tutti" && filtro !== p.gruppo}>
            {archivio && <div className={styles.heading}>
              <p>{p.luogo} · {p.tipo}</p>
              <h2>{p.titolo}</h2>
            </div>}
            <Album p={p} primo={!home && i === 0} home={home} />
            {home ? (
              <Link href={`/lavori/${p.id}`} prefetch={false} className={styles.caption}>
                <span><small>{p.luogo}</small>{p.titolo}</span><span aria-hidden="true">↗</span>
              </Link>
            ) : (
              <div className={styles.body}>
                <p>{p.esigenza}</p>
                <p className={styles.role}>Il ruolo dello Studio</p>
                <ul className="case-roles">{p.ruolo.map((r) => <li key={r}>{r}</li>)}</ul>
                {!solo && <Link className="tl-link" href={`/lavori/${p.id}`} prefetch={false} aria-label={`Scheda del progetto · ${p.titolo}`}>Scheda del progetto</Link>}
              </div>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
