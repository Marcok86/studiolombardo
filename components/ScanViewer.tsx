"use client";
import { useEffect, useRef, useState } from "react";
import type * as T from "three";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const VERT = `uniform float uMode,uCut,uPx;attribute vec3 aCol;attribute float aI;varying vec3 vC;varying float vK;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=uPx*2.2*(22./-mv.z);
 vec3 gi=vec3(aI)*vec3(.95,.92,.86);vC=mix(aCol,gi,clamp(uMode,0.,1.));
 float dz=position.z-uCut;vK=dz>0.?0.:1.;if(abs(dz)<.09){vC=vec3(1.,.78,.3);gl_PointSize*=1.6;}}`;
const FRAG = `varying vec3 vC;varying float vK;void main(){if(vK<.5)discard;vec2 d=gl_PointCoord-.5;if(dot(d,d)>.25)discard;gl_FragColor=vec4(vC,.95);}`;

// Modello illustrativo di un edificio scansionato. Da sostituire con una nuvola RS7 reale (.las → .ply/.bin) quando disponibile.
function buildCloud() {
  let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const P: number[] = [], I: number[] = [];
  const add = (x: number, y: number, z: number, i: number) => { P.push(x + (rnd() - 0.5) * 0.03, y + (rnd() - 0.5) * 0.03, z + (rnd() - 0.5) * 0.03); I.push(i * (0.75 + rnd() * 0.25)); };
  const holes = [[-3, 1, 1.2, 2.4], [0, 1, 1.2, 2.4], [3, 1, 1.2, 2.4], [-3, 4, 1.2, 1.4], [0, 4, 1.2, 1.4], [3, 4, 1.2, 1.4]];
  const inHole = (u: number, v: number) => holes.some((h) => Math.abs(u - h[0]) < h[2] / 2 && v > h[1] - 0.2 && v < h[1] - 0.2 + h[3]);
  const wall = (n: number, i: number, f: (u: number, v: number) => number[] | undefined) => { for (let k = 0; k < n; k++) { const r = f(rnd(), rnd()); if (r) add(r[0], r[1], r[2], i); } };
  wall(24000, 0.85, (u, v) => { const x = (u - 0.5) * 10, y = v * 6; if (inHole(x, y)) return; return [x, y, 3.5]; });
  wall(16000, 0.8, (u, v) => { const x = (u - 0.5) * 10, y = v * 6; if (inHole(x, y) && rnd() < 0.6) return; return [x, y, -3.5]; });
  wall(13000, 0.7, (u, v) => { const z = (u - 0.5) * 7, y = v * (6 + 2.5 * (1 - Math.abs(z) / 3.5)); if (Math.abs(z) < 0.6 && y > 1 && y < 3.2) return; return [-5, y, z]; });
  wall(13000, 0.7, (u, v) => { const z = (u - 0.5) * 7, y = v * (6 + 2.5 * (1 - Math.abs(z) / 3.5)); return [5, y, z]; });
  wall(20000, 0.45, (u, v) => { const x = (u - 0.5) * 10.8, zz = (v - 0.5) * 7.8; return [x, 6 + 2.5 * (1 - Math.abs(zz) / 3.9) + 0.02, zz]; });
  wall(12000, 0.55, (u, v) => [(u - 0.5) * 9.9, 3, (v - 0.5) * 6.9]);
  wall(12000, 0.5, (u, v) => [(u - 0.5) * 9.9, 0.02, (v - 0.5) * 6.9]);
  wall(6000, 0.95, (u, v) => { const z = (u - 0.5) * 6.9, y = v * 6; if (Math.abs(z + 1) < 0.5 && (y < 2.2 || (y > 3 && y < 5.2))) return; return [0, y, z]; });
  wall(5000, 0.95, (u, v) => { const x = (u - 0.5) * 9.9, y = v * 6; if (Math.abs(x - 2.5) < 0.5 && (y < 2.2 || (y > 3 && y < 5.2))) return; return [x, y, 0.4]; });
  wall(2600, 0.6, (u, v) => { const k = Math.floor(u * 14); return [-3.8 + v * 1.2, k * 0.21, -2.8 + k * 0.27]; });
  wall(8000, 0.6, (u, v) => [(u - 0.5) * 10, 3.05, 3.5 + v * 2.4]);
  [-4.6, -1.5, 1.5, 4.6].forEach((x) => wall(900, 0.9, (u) => [x + Math.cos(u * 6.28) * 0.14, rnd() * 3, 5.8 + Math.sin(u * 6.28) * 0.14]));
  wall(26000, 0.35, (u, v) => { const a = u * 6.283, r = Math.sqrt(v) * 15; return [Math.cos(a) * r, (rnd() - 0.5) * 0.06 + Math.sin(a * 3 + r) * 0.04, Math.sin(a) * r]; });
  [[-10, -6, 2.4], [9, -7, 2], [-9, 8, 2.8], [11, 6, 1.8]].forEach((t) => {
    wall(500, 0.6, (u, v) => [t[0], v * 3, t[1]]);
    wall(4500, 0.5, (u, v) => { const th = u * 6.283, ph = Math.acos(2 * v - 1), rr = t[2] * (0.75 + rnd() * 0.25); return [t[0] + rr * Math.sin(ph) * Math.cos(th), 3 + t[2] * 0.8 + rr * Math.cos(ph) * 0.9, t[1] + rr * Math.sin(ph) * Math.sin(th)]; });
  });
  const n = P.length / 3, pos = new Float32Array(P), col = new Float32Array(n * 3);
  const ramp = [[0.17, 0.37, 1], [0.09, 0.76, 0.78], [0.61, 0.88, 0.36], [0.96, 0.83, 0.37], [1, 0.42, 0.21]];
  for (let i = 0; i < n; i++) {
    const h = clamp(pos[i * 3 + 1] / 9, 0, 0.999) * 4, a = Math.floor(h), f = h - a, c0 = ramp[a], c1 = ramp[a + 1];
    const dim = pos[i * 3 + 1] < 0.25 && Math.hypot(pos[i * 3], pos[i * 3 + 2]) > 6 ? 0.42 : 1;
    for (let k = 0; k < 3; k++) col[i * 3 + k] = (c0[k] + (c1[k] - c0[k]) * f) * dim;
  }
  return { n, pos, col, inten: new Float32Array(I) };
}

const MODES = ["Quota", "Intensità", "Sezione"];

// un punto su due, per i telefoni
function dimezza(c: ReturnType<typeof buildCloud>) {
  const n = Math.floor(c.n / 2), pos = new Float32Array(n * 3), col = new Float32Array(n * 3), inten = new Float32Array(n);
  for (let i = 0; i < n; i++) { const j = i * 2; pos.set(c.pos.subarray(j * 3, j * 3 + 3), i * 3); col.set(c.col.subarray(j * 3, j * 3 + 3), i * 3); inten[i] = c.inten[j]; }
  return { n, pos, col, inten };
}

export default function ScanViewer() {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef(0);
  const giro = useRef(0); // rotazione chiesta con i pulsanti (alternativa al trascinamento, WCAG 2.5.7)
  const [mode, setMode] = useState(0);
  const [count, setCount] = useState("");
  const [stato, setStato] = useState<"attesa" | "pronto" | "statico">("attesa");
  useEffect(() => {
    // La libreria 3D (circa 530 KB) si scarica solo quando la sezione si avvicina allo schermo.
    const el0 = box.current!;
    let stop: (() => void) | undefined, gone = false;
    // Dispositivi deboli o risparmio dati: niente 3D, resta l'immagine fissa della stessa nuvola (nessun download di three.js).
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (nav.connection?.saveData || (nav.deviceMemory ?? 8) <= 2 || (navigator.hardwareConcurrency ?? 8) <= 2) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- stato deciso dalle capacità del dispositivo, leggibili solo nel browser
      setStato("statico");
      return;
    }
    const lazy = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      lazy.disconnect();
      import("three").then((THREE) => { if (!gone) stop = run(THREE); }).catch(() => setStato("statico"));
    }, { rootMargin: "400px 0px" });
    lazy.observe(el0);
    return () => { gone = true; lazy.disconnect(); stop?.(); };

  function run(THREE: typeof T): (() => void) | undefined {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const telefono = matchMedia("(pointer: coarse) and (max-width: 860px)").matches;
    let R: T.WebGLRenderer;
    // senza WebGL resta l'immagine fissa della stessa nuvola; su telefono niente antialiasing e scheda grafica a basso consumo
    try { R = new THREE.WebGLRenderer({ canvas: cv.current!, antialias: !telefono, alpha: true, powerPreference: "low-power" }); } catch { setStato("statico"); return; }
    const intera = buildCloud();
    // su telefono un punto su due: metà memoria e metà lavoro per la scheda grafica, aspetto quasi identico
    const { n, pos, col, inten } = telefono ? dimezza(intera) : intera;
    setCount(n.toLocaleString("it-IT") + " punti");
    const G = new THREE.BufferGeometry();
    G.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    G.setAttribute("aCol", new THREE.BufferAttribute(col, 3));
    G.setAttribute("aI", new THREE.BufferAttribute(inten, 1));
    const U = { uMode: { value: 0 }, uCut: { value: 20 }, uPx: { value: 1 } };
    const M = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: VERT, fragmentShader: FRAG });
    const S = new THREE.Scene(); S.add(new THREE.Points(G, M));
    const tr: number[] = []; for (let i = 0; i <= 400; i++) { const a = (i / 400) * 6.283 * 1.15, r = 8.5 + Math.sin(a * 3) * 0.6; tr.push(Math.cos(a) * r, 1.4, Math.sin(a) * r); }
    const TG = new THREE.BufferGeometry(); TG.setAttribute("position", new THREE.BufferAttribute(new Float32Array(tr), 3));
    const LM = new THREE.LineBasicMaterial({ color: 0xc9a94e }); S.add(new THREE.Line(TG, LM));
    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
    const el = box.current!;
    const size = () => { const w = el.clientWidth, h = el.clientHeight, dpr = Math.min(devicePixelRatio, telefono ? 1.5 : 2); R.setPixelRatio(dpr); U.uPx.value = dpr; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    size(); const ro = new ResizeObserver(size); ro.observe(el);
    let yaw = 0.7, pitch = 0.32, drag: { x: number; y: number; yaw: number; pitch: number } | null = null, vis = false, raf = 0, last = -1;
    const vy = reduce ? 0 : 0.0025;
    const down = (e: PointerEvent) => { if ((e.target as HTMLElement).closest("button")) return; drag = { x: e.clientX, y: e.clientY, yaw, pitch }; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!drag) return; yaw = drag.yaw - (e.clientX - drag.x) * 0.006; pitch = clamp(drag.pitch + (e.clientY - drag.y) * 0.004, 0.05, 1.2); };
    const up = () => { drag = null; };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    // il ciclo di disegno gira solo mentre la sezione è a schermo
    const io = new IntersectionObserver((es) => { const v = es[0].isIntersecting; if (v && !vis) { vis = true; loop(); } else if (!v) { vis = false; cancelAnimationFrame(raf); } }); io.observe(el);
    // se il sistema toglie il contesto grafico (memoria, scheda in background) si torna all'immagine fissa
    const perso = (e: Event) => { e.preventDefault(); cancelAnimationFrame(raf); vis = false; setStato("statico"); };
    cv.current!.addEventListener("webglcontextlost", perso);
    const loop = () => {
      raf = requestAnimationFrame(loop); if (!vis) return;
      if (giro.current) { yaw += giro.current; giro.current = 0; }
      const m = modeRef.current;
      if (m !== last) { if (m === 2) { U.uCut.value = 6; yaw = 0.35; pitch = 0.42; } last = m; }
      if (!drag && m !== 2) yaw += vy;
      U.uMode.value += ((m === 1 ? 1 : 0) - U.uMode.value) * 0.1;
      U.uCut.value += ((m === 2 ? 0.2 : 20) - U.uCut.value) * (reduce ? 1 : 0.04);
      const d = 23; cam.position.set(Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d + 2, Math.cos(yaw) * Math.cos(pitch) * d); cam.lookAt(0, 3, 0);
      R.render(S, cam);
    };
    setStato("pronto");
    return () => { cancelAnimationFrame(raf); cv.current?.removeEventListener("webglcontextlost", perso); ro.disconnect(); io.disconnect(); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); G.dispose(); M.dispose(); TG.dispose(); LM.dispose(); R.dispose(); };
  }
  }, []);
  const pick = (m: number) => { modeRef.current = m; setMode(m); };
  return (
    <div className={`scan ${stato}`} ref={box} data-cur="Ruota">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="scan-ph" src="/img/scan-statica.webp" alt="" aria-hidden="true" width={960} height={768} loading="lazy" />
      <canvas ref={cv} role="img" aria-label="Nuvola di punti illustrativa di un edificio, ruotabile trascinando" />
      <div className="lbl t"><span>{stato === "statico" ? "Anteprima fissa" : "Trascina per ruotare"}</span><span>{count}</span></div>
      {stato !== "statico" && <div className="modes" role="group" aria-label="Visualizzazione">
        {MODES.map((m, i) => <button key={m} type="button" aria-pressed={mode === i} onClick={() => pick(i)}>{m}</button>)}
        <button type="button" className="giro" aria-label="Ruota a sinistra" onClick={() => { giro.current -= 0.4; }}>↺</button>
        <button type="button" className="giro" aria-label="Ruota a destra" onClick={() => { giro.current += 0.4; }}>↻</button>
      </div>}
      <div className="lbl b"><span className="legend"><i />quota</span><span>Modello dimostrativo di nuvola di punti</span></div>
    </div>
  );
}
