"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import Split from "./Split";

const VERT = `uniform float uP,uT,uScan,uProj,uPx,uStep,uW;uniform vec2 uM;attribute vec3 aCol,aRnd;attribute float aZ;varying vec3 vC;varying float vA,vS;
void main(){float p=smoothstep(0.,1.,uP);vec3 q=position;float j=1.-p;
 q.z=aZ*j+sin(uT*.7+aRnd.z*6.283)*.05*j;q.xy+=(aRnd.xy-.5)*uStep*2.2*j;
 vec2 d=q.xy-uM;float f=exp(-dot(d,d)/1.1)*j;q.xy+=d/(length(d)+.05)*f*.9;q.z+=f*1.8;
 vec4 mv=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mv;
 float gap=uStep*uProj/(-mv.z);gl_PointSize=mix(max(1.6*uPx,gap*.55),gap*1.5,p)*(1.+f*.8);
 float xn=position.x/uW+.5;float shown=1.-smoothstep(uScan-.015,uScan,xn);float edge=(1.-smoothstep(0.,.025,abs(xn-uScan)))*shown;
 float l=dot(aCol,vec3(.299,.587,.114));vec3 mono=mix(vec3(.16,.17,.19),vec3(.98,.93,.82),pow(l,1.25));
 vC=mix(mono,aCol,smoothstep(.25,1.,p))+edge*vec3(1.,.66,.25)*1.4*j+f*vec3(.79,.66,.31);vA=shown*mix(.9,1.,p);vS=p;}`;
const FRAG = `varying vec3 vC;varying float vA,vS;void main(){vec2 d=gl_PointCoord-.5;if(vS<.85&&dot(d,d)>.25)discard;gl_FragColor=vec4(vC,vA);}`;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function HomeHero() {
  const top = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fill = useRef<HTMLElement>(null);
  const cap = useRef<HTMLElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const [pre, setPre] = useState<"on" | "gone" | "off">("on");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("stl-pre") === "1"; } catch {}
    let heroP = reduce ? 1 : 0;
    let heroStart: number | null = null;
    let disposed = false;
    const cleanups: (() => void)[] = [];

    // progresso della hero legato allo scroll
    const onScroll = () => {
      const r = top.current!.getBoundingClientRect();
      const span = r.height - innerHeight;
      if (!reduce) heroP = clamp(-r.top / span, 0, 1);
      if (fill.current) fill.current.style.width = heroP * 100 + "%";
      const k = heroP < 0.33 ? 0 : heroP < 0.78 ? 1 : 2;
      steps.current?.querySelectorAll("li").forEach((s, i) => s.classList.toggle("on", i <= k));
      if (cap.current) cap.current.textContent = heroP > 0.95 ? "Render di progetto · Villa singola, Tradate" : "Scorri: il rilievo diventa progetto";
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    cleanups.push(() => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); });

    // nuvola di punti WebGL
    const heroReady = new Promise<void>((resolve) => {
      let R: THREE.WebGLRenderer;
      try { R = new THREE.WebGLRenderer({ canvas: canvas.current!, antialias: false, alpha: true, powerPreference: "high-performance" }); }
      catch { resolve(); return; }
      const img = new Image();
      img.onerror = () => resolve();
      img.onload = () => {
        if (disposed) return resolve();
        const cols = innerWidth < 700 ? 200 : innerWidth < 1300 ? 320 : 420;
        const rows = Math.round((cols * img.height) / img.width);
        const c = document.createElement("canvas"); c.width = cols; c.height = rows;
        const x = c.getContext("2d")!; x.drawImage(img, 0, 0, cols, rows);
        const px = x.getImageData(0, 0, cols, rows).data, n = cols * rows, W = 16, H = (W * rows) / cols, stp = W / cols;
        const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), rnd = new Float32Array(n * 3), zz = new Float32Array(n);
        let s = 7; const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
        for (let j = 0, i = 0; j < rows; j++) for (let k = 0; k < cols; k++, i++) {
          const r = px[i * 4] / 255, g = px[i * 4 + 1] / 255, b = px[i * 4 + 2] / 255, lu = 0.299 * r + 0.587 * g + 0.114 * b, yn = j / rows;
          pos[i * 3] = (k / cols - 0.5) * W; pos[i * 3 + 1] = (0.5 - yn) * H;
          col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b;
          zz[i] = (yn - 0.55) * 5.5 - (yn < 0.42 && lu > 0.55 ? 3.2 : 0) + (lu - 0.5) * 0.9;
          rnd[i * 3] = rand(); rnd[i * 3 + 1] = rand(); rnd[i * 3 + 2] = rand();
        }
        const G = new THREE.BufferGeometry();
        G.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        G.setAttribute("aCol", new THREE.BufferAttribute(col, 3));
        G.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 3));
        G.setAttribute("aZ", new THREE.BufferAttribute(zz, 1));
        const U = { uP: { value: 0 }, uT: { value: 0 }, uScan: { value: reduce ? 2 : 0 }, uProj: { value: 1 }, uPx: { value: 1 }, uStep: { value: stp }, uW: { value: W }, uM: { value: new THREE.Vector2(99, 99) } };
        const M = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: VERT, fragmentShader: FRAG });
        const S = new THREE.Scene(); S.add(new THREE.Points(G, M));
        const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 200), ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), hit = new THREE.Vector3(), ndc = new THREE.Vector2(9, 9), mw = new THREE.Vector2(99, 99);
        let mx = 0, my = 0, tmx = 0, tmy = 0, fitD = 20, vis = true, raf = 0;
        const size = () => {
          const w = stage.current!.clientWidth, h = stage.current!.clientHeight, dpr = Math.min(devicePixelRatio, 2);
          R.setPixelRatio(dpr); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
          const t = Math.tan(THREE.MathUtils.degToRad(17.5));
          fitD = (Math.min(H, W / cam.aspect) / (2 * t)) * 0.985; U.uProj.value = (h * dpr) / (2 * t); U.uPx.value = dpr;
        };
        size();
        const pm = (e: PointerEvent) => { tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5; ndc.set(tmx * 2, -tmy * 2); };
        addEventListener("resize", size); addEventListener("pointermove", pm, { passive: true });
        const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; }); io.observe(stage.current!);
        stage.current!.classList.add("gl");
        const loop = (t: number) => {
          raf = requestAnimationFrame(loop); if (!vis) return;
          U.uT.value = t / 1000;
          if (!reduce && heroStart !== null) U.uScan.value = Math.min(1.1, (t - heroStart) / 2600);
          U.uP.value += (heroP - U.uP.value) * 0.08;
          const p = U.uP.value, e = p * p * (3 - 2 * p);
          mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
          const yaw = (-0.62 + mx * 0.25) * (1 - e) + mx * 0.03, pitch = (0.16 + my * 0.12) * (1 - e), d = fitD * (1.32 - 0.32 * e);
          cam.position.set(Math.sin(yaw) * d, Math.sin(pitch) * d + (1 - e) * 0.6, Math.cos(yaw) * d); cam.lookAt(0, (1 - e) * -0.4, 0); cam.updateMatrixWorld();
          ray.setFromCamera(ndc, cam); if (ray.ray.intersectPlane(plane, hit)) mw.set(hit.x, hit.y); U.uM.value.lerp(mw, 0.18);
          R.render(S, cam);
        };
        raf = requestAnimationFrame(loop);
        cleanups.push(() => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); removeEventListener("pointermove", pm); G.dispose(); M.dispose(); R.dispose(); });
        resolve();
      };
      img.src = "/img/hero.webp";
    });

    // apertura: logo che si disegna, poi la hero parte
    const start = () => {
      heroStart = performance.now();
      if (!reduce) {
        gsap.from("#h1 .w>span", { yPercent: 115, duration: 1.3, ease: "power4.out", stagger: 0.06, delay: 0.35 });
        gsap.from(".hero .fade", { y: 30, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.12, delay: 0.7 });
      }
    };
    if (seen || reduce) {
      setPre("off");
      heroReady.then(start);
    } else {
      document.documentElement.classList.add("loading");
      window.__lenis?.stop();
      const jobs = [heroReady, document.fonts?.ready ?? Promise.resolve()];
      let done = 0;
      jobs.forEach((j) => Promise.resolve(j).then(() => setPct(Math.round((++done / jobs.length) * 100))));
      const minT = new Promise((r) => setTimeout(r, 1500)), maxT = new Promise((r) => setTimeout(r, 4500));
      Promise.race([Promise.all([...jobs, minT]), maxT]).then(() => {
        if (disposed) return;
        setPct(100);
        setTimeout(() => {
          setPre("gone");
          document.documentElement.classList.remove("loading");
          window.__lenis?.start();
          try { sessionStorage.setItem("stl-pre", "1"); } catch {}
          start();
          setTimeout(() => setPre("off"), 1200);
        }, 350);
      });
    }
    return () => { disposed = true; document.documentElement.classList.remove("loading"); cleanups.forEach((f) => f()); };
  }, []);

  return (
    <>
      {pre !== "off" && (
        <div id="pre" className={pre === "gone" ? "gone" : ""} aria-hidden="true">
          <div className="in">
            <svg viewBox="0 0 640 600">
              <g fill="none" stroke="#C9A94E" strokeWidth="10" transform="translate(-440 -40)">
                <path pathLength={1} d="M766 55V632" />
                <path pathLength={1} d="M766 150L470 632M766 150L1050 632" />
                <path pathLength={1} d="M458 605H1062" />
                <circle pathLength={1} cx="766" cy="428" r="177" />
                <circle pathLength={1} cx="766" cy="92" r="11" />
              </g>
            </svg>
            <b>Studio Tecnico Lombardo</b>
            <div className="ln"><i style={{ width: pct + "%" }} /></div>
            <span className="pct">{pct}%</span>
          </div>
        </div>
      )}
      <section id="top" ref={top} aria-label="Presentazione">
        <div className="stage" ref={stage}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="poster" src="/img/hero.webp" alt="Render di progetto: villa singola a Tradate" fetchPriority="high" />
          <canvas ref={canvas} aria-hidden="true" />
          <div className="scrim" />
          <div className="cue" aria-hidden="true">Muovi il mouse sulla nuvola, poi scorri<i /></div>
          <div className="hero">
            <div className="wrap">
              <div>
                <Split as="h1" id="h1" text="Dal primo punto rilevato all'ultima firma in cantiere." />
                <p className="fade">Rilievi, progetto, pratiche con Comune e Catasto, direzione lavori e sicurezza. Un solo studio tecnico che segue il tuo immobile dall&apos;inizio alla fine, in tutta Italia.</p>
                <div className="cta fade">
                  <a className="btn gold mag" href="#contatti">Descrivici il tuo intervento</a>
                  <a className="btn ghost mag" href="#percorsi">Che pratica mi serve?</a>
                </div>
              </div>
              <div className="meter fade" aria-hidden="true">
                <ol ref={steps}>
                  <li className="on"><i />Nuvola di punti dal laser scanner</li>
                  <li><i />Rilievo restituito e verificato</li>
                  <li><i />Progetto pronto da costruire</li>
                </ol>
                <div className="bar"><b ref={fill} /></div>
                <small ref={cap}>Scorri: il rilievo diventa progetto</small>
              </div>
            </div>
            <div className="wrap">
              <div className="facts fade">
                <div><b>Dal 2008</b>abilitazione professionale</div>
                <div><b>100+</b>progetti e pratiche seguiti</div>
                <div><b>n. 2793</b>Albo Geometri di Como</div>
                <div><b>Laser SLAM</b>e GNSS RTK in dotazione</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
