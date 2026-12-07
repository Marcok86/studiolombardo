import Link from "next/link";
import { Ico } from "./Ico";
export { Ico };

// Apertura della home sul modello scelto da Marco (dic 2026): titolo a sinistra, immagine 3D (compasso di vetro sulla pianta)
// a tutta larghezza sullo sfondo, pannello di vetro con il metodo, servizi a icone, "Di cosa hai bisogno?" e numeri dello Studio.
const SERVIZI: [string, string, string][] = [
  ["pianta", "Progettazione e ristrutturazioni", "/ristrutturare-casa"],
  ["casco", "Direzione lavori e sicurezza", "/direzione-lavori-sicurezza-cantieri"],
  ["doc", "Pratiche edilizie e sanatorie", "/sanatoria-edilizia"],
  ["cubo", "Rilievi 3D e SLAM", "/rilievi-laser-scanner"],
  ["gnss", "Rilievi topografici GNSS", "/rilievo-topografico-gnss"],
  ["lente", "Due diligence immobiliare", "/due-diligence-immobiliare"],
  ["monete", "Stime, perizie e valutazioni", "/perizie-stime-immobiliari"]
];
const ESIGENZE: [string, string, string][] = [
  ["casa", "Ho acquistato un appartamento", "/progetto-distribuzione-appartamento"],
  ["rullo", "Voglio ristrutturare casa", "/ristrutturare-casa"],
  ["lista", "Devo regolarizzare un immobile", "/sanatoria-edilizia"],
  ["treppiede", "Ho bisogno di un rilievo", "/rilievi-laser-scanner"],
  ["blocchi", "Voglio conoscere i costi", "/stima-costi-ristrutturazione"]
];

export default function HomeHero() {
  return (
    <section className="hx" id="top" aria-label="Presentazione">
      <div className="hx-bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/hero-compasso.webp" alt="" fetchPriority="high" />
      </div>
      <div className="hx-orbs" aria-hidden="true">
        <span className="orb o1" data-speed="0.18" />
        <span className="orb o2" data-speed="-0.12" />
        <span className="orb o3" data-speed="0.3" />
      </div>
      <div className="wrap hx-main">
        <div className="hx-text">
          <p className="eyebrow line">Servizi tecnici per l&apos;edilizia</p>
          <h1><span className="ln"><span>Dalle tue idee</span></span> <strong className="ln"><span>al progetto reale.</span></strong></h1>
          <p className="lead">Progettazione, rilievi, pratiche edilizie, stime e consulenze. Un unico partner tecnico per dare valore al tuo immobile, con competenza, tecnologia e risultati concreti.</p>
          <div className="cta">
            <a className="btn green" href="#percorsi">Di cosa hai bisogno?</a>
            <Link className="btn glass" href="/studio"><Ico k="play" />Scopri lo Studio</Link>
          </div>
          <ul className="hx-meta">
            <li><Ico k="pin" />Como · Varese · tutta Italia</li>
            <li><Ico k="badge" />Geometri iscritti all&apos;Albo di Como</li>
          </ul>
        </div>
        <ol className="hx-steps" aria-label="Come lavoriamo">
          <li><Ico k="target" />Analisi della tua esigenza</li>
          <li><Ico k="strati" />Soluzione tecnica su misura</li>
          <li><Ico k="monete" />Stima di costi e tempi</li>
          <li><Ico k="check" />Un unico referente</li>
        </ol>
      </div>

      <div className="wrap">
        <nav className="hx-serv" aria-label="Servizi principali">
          {SERVIZI.map(([k, t, h]) => (
            <Link key={h + t} href={h}><span className="tile"><Ico k={k} /></span>{t}</Link>
          ))}
        </nav>

        <div className="hx-need">
          <div className="hx-need-h">
            <p className="eyebrow line">Parti dalla tua esigenza</p>
            <h2>Di cosa hai bisogno?</h2>
          </div>
          <div className="hx-need-list">
            {ESIGENZE.map(([k, t, h]) => (
              <Link key={h} href={h}><Ico k={k} /><span>{t}</span></Link>
            ))}
          </div>
          <a className="hx-more" href="#percorsi" aria-label="Altre situazioni">→</a>
        </div>

        <div className="hx-stats">
          <div><Ico k="anni" /><b data-to="18">18</b><span>anni di attività<br />professionale, dal 2008</span></div>
          <div><Ico k="strati" /><b data-to="2014">2014</b><span>Studio fondato<br />a Locate Varesino</span></div>
          <div><Ico k="gente" /><b data-to="100" data-s="+">100+</b><span>progetti svolti tra cantieri,<br />pratiche e consulenze</span></div>
          <div><Ico k="edifici" /><b>Italia</b><span>Como e Varese in presenza,<br />il resto a distanza</span></div>
          <div className="hx-techbox">
            <p className="hx-tech-l">Tecnologia al servizio del progetto</p>
          <ul className="hx-tech">
            <li><Ico k="slam" /><b>RS7</b>Laser SLAM</li>
            <li><Ico k="gnss" /><b>i89</b>GNSS RTK</li>
            <li><Ico k="render" /><b>3D</b>Render e modelli</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
