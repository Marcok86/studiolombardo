"use client";
import { useEffect, useEffectEvent, useRef, useState, type PointerEvent } from "react";
import { iniziale, type Nuvola, type Vista } from "./nuvola";
import { modello } from "./modello";
import { disegna } from "./disegna";
import styles from "./Visore.module.css";

const viste: Vista[] = ["Volume", "Sezione", "Pianta"];
const numero = new Intl.NumberFormat("it-IT");
const limita = (a: number) => Math.max(0.06, Math.min(1.46, a));

export default function Esplora({ compatto }: { compatto: boolean }) {
  const [nuvola, setNuvola] = useState(modello);
  const [vista, setVista] = useState<Vista>(compatto ? "Volume" : "Sezione");
  const [intensita, setIntensita] = useState(false);
  const [quote, setQuote] = useState({ Pianta: 17, Sezione: 18 });
  const [punti, setPunti] = useState<number | null>(null);
  const [angolo, setAngolo] = useState(iniziale);
  const [ruota, setRuota] = useState(false);
  const [drag, setDrag] = useState(false);
  const volume = useRef<HTMLCanvasElement>(null), foglio = useRef<HTMLCanvasElement>(null);
  const presa = useRef<{ id: number; x: number; y: number; azimut: number; altezza: number } | null>(null);
  const taglio = vista !== "Volume", pianta = vista === "Pianta";
  const quota = taglio ? quote[vista] : 0;
  const { demo } = nuvola;
  const locale = !compatto && ["127.0.0.1", "localhost", "[::1]"].includes(location.hostname);

  // Più movimenti del puntatore nello stesso fotogramma richiedono un solo ridisegno.
  const frame = useRef(0);
  const dipingi = useEffectEvent(() => {
    frame.current = 0;
    const canvas = volume.current;
    if (!canvas) return;
    setPunti(disegna(nuvola, canvas, foglio.current, angolo, vista, quota, intensita, drag || ruota));
  });
  const aggiorna = useEffectEvent(() => {
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => dipingi());
  });
  useEffect(() => {
    const canvas = volume.current;
    if (!canvas) return;
    const carta = foglio.current;
    const ro = new ResizeObserver(() => aggiorna());
    ro.observe(canvas);
    if (carta) ro.observe(carta);
    return () => { ro.disconnect(); cancelAnimationFrame(frame.current); frame.current = 0; };
  }, [taglio]);
  useEffect(() => { aggiorna(); }, [angolo, nuvola, intensita, vista, quota, drag, ruota]);

  useEffect(() => {
    if (!ruota || !volume.current) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const ferma = () => clearInterval(timer);
    const io = new IntersectionObserver(([entry]) => {
      ferma();
      if (entry.isIntersecting) timer = setInterval(() => {
        if (!document.hidden) setAngolo(a => ({ ...a, azimut: a.azimut + 0.012 }));
      }, 50);
    });
    io.observe(volume.current);
    return () => { io.disconnect(); ferma(); };
  }, [ruota]);

  function orienta(giro: number, inclina = 0) {
    setRuota(false);
    setAngolo(a => ({ azimut: a.azimut + giro, altezza: limita(a.altezza + inclina) }));
  }
  function inizia(e: PointerEvent<HTMLCanvasElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    presa.current = { id: e.pointerId, x: e.clientX, y: e.clientY, ...angolo };
    setRuota(false);
    setDrag(true);
  }
  function muovi(e: PointerEvent<HTMLCanvasElement>) {
    const p = presa.current;
    if (!p || e.pointerId !== p.id) return;
    setAngolo({ azimut: p.azimut - (e.clientX - p.x) * 0.008, altezza: limita(p.altezza + (e.clientY - p.y) * 0.006) });
  }
  function reset() {
    setRuota(false);
    setAngolo(iniziale);
    setQuote(demo ? { Pianta: 17, Sezione: 18 } : { Pianta: 50, Sezione: 50 });
    setIntensita(false);
  }
  function seleziona(v: Vista) {
    setVista(v);
    setRuota(false);
    if (v !== vista) setPunti(null);
  }

  return (
    <>
      <div className={styles.board} data-vista={vista}>
        <div className={styles.testata}>
          <div className={styles.fonte}>{demo ? "Modello dimostrativo" : "Campione LAS locale"}</div>
          <div className={styles.viste} role="group" aria-label="Vista della nuvola">
            {viste.map(v => (
              <button key={v} type="button" aria-pressed={vista === v} onClick={() => { if (vista !== v) seleziona(v); }}>
                {v === "Volume" ? "Volume 3D" : v}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.disegni}>
          <div className={styles.scena}>
            <div className={styles.titolo}><span>01 / Nuvola 3D</span><span>{numero.format(nuvola.xyz.length / 3)} punti</span></div>
            <canvas ref={volume} role="img" aria-label={`Nuvola di punti ${demo ? "dimostrativa" : "locale"}. ${taglio ? pianta ? "Taglio orizzontale" : "Taglio verticale" : "Volume completo"}`}
              onPointerDown={inizia} onPointerMove={muovi} onLostPointerCapture={() => { presa.current = null; setDrag(false); }} />
            <div className={styles.azioni} role="group" aria-label="Orientamento del modello">
              <button type="button" aria-label="Ruota a sinistra" title="Ruota a sinistra" onClick={() => orienta(-0.3)}>↶</button>
              <button type="button" aria-label="Ruota a destra" title="Ruota a destra" onClick={() => orienta(0.3)}>↷</button>
              <button type="button" aria-label="Guarda dall’alto" title="Guarda dall’alto" onClick={() => orienta(0, 0.24)}>↑</button>
              <button type="button" aria-label="Abbassa la vista" title="Abbassa la vista" onClick={() => orienta(0, -0.24)}>↓</button>
              <button type="button" aria-label={ruota ? "Ferma la rotazione" : "Avvia la rotazione"} title={ruota ? "Ferma" : "Avvia rotazione"} onClick={() => setRuota(!ruota)}>{ruota ? "Ⅱ" : "▷"}</button>
              <button type="button" onClick={reset}>Ripristina</button>
            </div>
          </div>
          {taglio && (
            <label className={styles.taglio}>
              <span>{pianta ? "Altezza del taglio" : "Posizione del taglio"}</span>
              <input type="range" min="0" max="100" step="1" value={quota}
                aria-label={pianta ? "Altezza del taglio" : "Posizione del taglio"}
                aria-valuetext={`${quota}% ${pianta ? "dal basso" : "da sinistra"}`}
                onChange={e => setQuote({ ...quote, [vista]: e.target.valueAsNumber })} />
              <span>{quota}%</span>
            </label>
          )}
          {taglio && (
            <div className={styles.carta}>
              <div className={styles.titolo}><span>02 / {pianta ? "Pianta" : "Sezione"}</span><span>{punti !== null ? numero.format(punti) + " punti" : ""}</span></div>
              <canvas ref={foglio} role="img" aria-label={`Proiezione dei punti della fascia ${pianta ? "orizzontale" : "verticale"} al ${quota}%`} />
              {punti === 0 && <span className={styles.vuota}>Nessun punto in questa fascia. Sposta il taglio.</span>}
              <div className={styles.nota}>Proiezione dei punti · fuori scala</div>
            </div>
          )}
        </div>
        <div className={styles.fondo}>
          <span className={styles.scala} data-intensita={intensita}>{intensita ? "Intensità" : "Quota"}</span>
          {nuvola.intensita && <div role="group" aria-label="Colore dei punti">
            <button type="button" aria-pressed={!intensita} onClick={() => setIntensita(false)}>Quota</button>
            <button type="button" aria-pressed={intensita} onClick={() => setIntensita(true)}>Intensità</button>
          </div>}
        </div>
      </div>
      <p className={styles.guida} aria-live="polite">
        {!taglio ? "Trascina per ruotare il volume. Scegli Sezione o Pianta per vedere come si ricava un disegno dai punti." :
          pianta ? "Sposta il taglio dal basso verso l’alto per leggere la disposizione degli ambienti alle diverse quote." :
            "Sposta il taglio. Sul foglio compaiono solo i punti della fascia evidenziata."}
      </p>
      {locale && <ProvaLocale demo={demo} cambia={n => {
        setNuvola(n);
        setRuota(false);
        setIntensita(false);
        setAngolo(iniziale);
        setQuote(n.demo ? { Pianta: 17, Sezione: 18 } : { Pianta: 50, Sezione: 50 });
        seleziona("Sezione");
      }} />}
    </>
  );
}

function ProvaLocale({ demo, cambia }: { demo: boolean; cambia: (n: Nuvola) => void }) {
  const lettura = useRef<AbortController | null>(null);
  const [progresso, setProgresso] = useState<number | null>(null);
  const [errore, setErrore] = useState("");
  useEffect(() => () => lettura.current?.abort(), []);
  function annulla() {
    lettura.current?.abort();
    lettura.current = null;
    setProgresso(null);
    setErrore("");
  }
  async function carica(file: File) {
    annulla();
    const ctrl = new AbortController();
    lettura.current = ctrl;
    setProgresso(0);
    try {
      const { leggiLas } = await import("./leggiLas");
      const n = await leggiLas(file, ctrl.signal, setProgresso);
      if (!ctrl.signal.aborted) cambia(n);
    } catch (e) {
      if (!ctrl.signal.aborted) setErrore(e instanceof Error ? e.message : "Impossibile leggere il file.");
    } finally {
      if (!ctrl.signal.aborted) setProgresso(null);
    }
  }
  return (
    <details className={styles.locale}>
      <summary>Prova privata sul computer · Apri un LAS</summary>
      <p>Usa un ritaglio di un edificio in LAS non compresso, versione 1.2–1.4, con asse Z verticale.
        Il file resta in memoria su questo dispositivo. Il visore mostra fino a 160.000 punti, senza salvare il file né inviarlo allo Studio.</p>
      <div>
        <label>Apri LAS<input type="file" accept=".las" onChange={e => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void carica(file);
        }} /></label>
        {progresso !== null && <button type="button" onClick={annulla}>Annulla</button>}
        {!demo && <button type="button" onClick={() => { annulla(); cambia(modello()); }}>Rimuovi campione</button>}
      </div>
      <span role="status">{progresso !== null ? `Lettura ${progresso}%` : !demo ? "Campione locale attivo." : ""}</span>
      {errore && <p role="alert">{errore}</p>}
    </details>
  );
}
