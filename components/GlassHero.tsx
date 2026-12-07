"use client";
import { useEffect, useRef, useState } from "react";

// Oggetto 3D dell'apertura: quattro lenti di vetro sovrapposte (rilievo, progetto, pratiche, cantiere)
// attraversate da un anello di punti di rilievo. Il vetro è uno shader leggero (bordo iridescente, centro limpido). three.js viene caricato solo qui e solo se il browser lo supporta;
// finché non c'è il primo fotogramma (o se WebGL non è disponibile) si vede l'immagine statica dello stesso oggetto.
const BG = "#F6F7F5";

export default function GlassHero() {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bot = /bot|crawl|spider|slurp|lighthouse|inspectiontool/i.test(navigator.userAgent);
    if (bot) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
      } catch { return; }
      const small = innerWidth < 760;
      renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(BG, 1);
      renderer.domElement.setAttribute("aria-hidden", "true");
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0, 9.2);

      // fondale: sfumature morbide verde, azzurro, lilla che il vetro rifrange; i bordi tornano al colore della pagina
      const c = document.createElement("canvas");
      c.width = c.height = 1024;
      const g = c.getContext("2d")!;
      g.fillStyle = BG; g.fillRect(0, 0, 1024, 1024);
      const blob = (x: number, y: number, r: number, col: string) => {
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, col); gr.addColorStop(1, "rgba(246,247,245,0)");
        g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
      };
      blob(360, 440, 300, "rgba(64,200,150,.95)");
      blob(680, 520, 300, "rgba(90,150,255,.85)");
      blob(560, 300, 240, "rgba(170,120,255,.75)");
      blob(450, 720, 220, "rgba(255,170,120,.7)");
      blob(720, 760, 160, "rgba(255,120,190,.45)");
      blob(520, 500, 200, "rgba(120,235,200,.75)");
      blob(600, 620, 180, "rgba(120,180,255,.6)");
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      back.position.z = -2.6;
      scene.add(back);

      // le quattro lenti
      const group = new THREE.Group();
      scene.add(group);
      const lensGeo = new THREE.SphereGeometry(1, 96, 64);
      lensGeo.scale(1.35, 1.35, 0.4);
      const tints = ["#f4fffb", "#dff6ee", "#e1ecff", "#efe6ff"];
      // vetro stilizzato come negli esempi: centro limpido, bordo iridescente (verde, azzurro, lilla, pesca), riflessi bianchi
      const VS = `varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ vec4 wp = modelMatrix*vec4(position,1.); vP = position; vN = normalize(mat3(modelMatrix)*normal);
          vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix*viewMatrix*wp; }`;
      const FS = `uniform vec3 uTint; uniform float uT; uniform float uSeed; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        vec3 pal(float t){ return .55 + .45*cos(6.2831*(vec3(.95,1.,1.05)*t + vec3(.0,.33,.67))); }
        void main(){ vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n;
          float f = pow(1. - abs(dot(n, vV)), 1.7);
          vec3 iri = mix(pal(f*1.6 + vP.y*.45 + vP.x*.2 + uSeed + uT*.03), vec3(.45,.9,.76), .18);
          vec3 L1 = normalize(vec3(.5,.8,.6)), L2 = normalize(vec3(-.7,-.2,.5));
          float s1 = pow(max(dot(reflect(-L1,n), vV), 0.), 70.), s2 = pow(max(dot(reflect(-L2,n), vV), 0.), 24.);
          vec3 col = mix(uTint, iri, clamp(f*1.5, 0., 1.)) + vec3(1.)*(s1*1.6 + s2*.45);
          float a = clamp(.1 + f*1.05 + s1*.9 + s2*.3, 0., .96);
          gl_FragColor = vec4(col, a); }`;
      const lenses = tints.map((t, i) => {
        const m = new THREE.ShaderMaterial({
          vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
          uniforms: { uTint: { value: new THREE.Color(t) }, uT: { value: 0 }, uSeed: { value: i * 0.17 } }
        });
        const mesh = new THREE.Mesh(lensGeo, m);
        mesh.renderOrder = 10 - i;
        mesh.position.set(-0.9 + i * 0.62, 0.5 - i * 0.32, -i * 0.3);
        mesh.rotation.set(0.15, -0.88 + i * 0.14, -0.5 + i * 0.12);
        group.add(mesh);
        return mesh;
      });

      // anello di punti di rilievo
      const N = 220, pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2, r = 2.05 + Math.sin(a * 7) * 0.05;
        pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.sin(a) * r * 0.42; pos[i * 3 + 2] = Math.sin(a) * 0.6;
      }
      const ringGeo = new THREE.BufferGeometry();
      ringGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const ring = new THREE.Points(ringGeo, new THREE.PointsMaterial({ color: "#1F6F5C", size: 0.035, transparent: true, opacity: 0.55, sizeAttenuation: true }));
      ring.rotation.set(0.35, 0, -0.18);
      group.add(ring);


      const size = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w / h < 0.9 ? 10.6 : 9.2;
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(el);

      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      addEventListener("pointermove", onMove, { passive: true });

      let visible = true, raf = 0, first = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !reduce) raf = requestAnimationFrame(tick); });
      io.observe(el);
      const t0 = performance.now();
      function frame(t: number) {
        const s = (t - t0) / 1000;
        mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
        group.rotation.y = Math.sin(s * 0.18) * 0.22 + mouse.x * 0.18;
        group.rotation.x = Math.cos(s * 0.14) * 0.08 + mouse.y * 0.1;
        lenses.forEach((l, i) => { l.position.y = 0.5 - i * 0.32 + Math.sin(s * 0.6 + i * 1.3) * 0.05; });
        ring.rotation.z = -0.18 + s * 0.05;
        lenses.forEach((l) => { ((l.material as import("three").ShaderMaterial).uniforms.uT.value = s); });
        renderer.render(scene, camera);
        if (first) { first = false; setLive(true); }
      }
      function tick(t: number) {
        raf = 0;
        if (disposed || !visible || document.hidden) return;
        frame(t);
        raf = requestAnimationFrame(tick);
      }
      const onVis = () => { if (!document.hidden && visible && !raf && !reduce) raf = requestAnimationFrame(tick); };
      document.addEventListener("visibilitychange", onVis);
      if (reduce) frame(t0 + 6000); else raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
        removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", onVis);
        scene.traverse((o) => { const m = o as import("three").Mesh; m.geometry?.dispose?.(); (m.material as import("three").Material | undefined)?.dispose?.(); });
        tex.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <div className={`glass3d${live ? " live" : ""}`} ref={host} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="poster" src="/img/hero-glass.webp" alt="" fetchPriority="high" />
      <div className="note"><span>Rilievo, progetto, pratiche, cantiere: <b>un solo referente.</b></span></div>
    </div>
  );
}
