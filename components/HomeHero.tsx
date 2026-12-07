import GlassHero from "./GlassHero";
// Apertura della home: testo a sinistra, lenti di vetro 3D a destra (GlassHero), numeri dello Studio sotto.
const IC = {
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  docs: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  badge: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5 7 21l5-3 5 3-1.5-7.5"/>',
  scan: '<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M7 12h10"/>'
};
const I = ({ k }: { k: keyof typeof IC }) => <i aria-hidden="true"><svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: IC[k] }} /></i>;

export default function HomeHero() {
  return (
    <section className="hero2" id="top" aria-label="Presentazione">
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow">Studio tecnico di geometri · dal 2014</p>
          <h1>Il tuo immobile, <em>misurato</em> e in regola.</h1>
          <p className="lead">Rilievi, progetto, pratiche con Comune e Catasto, direzione lavori e sicurezza. Un solo studio tecnico che segue il tuo immobile dall&apos;inizio alla fine, in Lombardia e a distanza in tutta Italia.</p>
          <div className="cta">
            <a className="btn gold" href="#contatti">Descrivici il tuo intervento</a>
            <a className="btn ghost" href="#percorsi">Che pratica mi serve?</a>
          </div>
        </div>
        <GlassHero />
      </div>
      <div className="wrap">
        <div className="facts">
          <div><I k="cal" /><span><b>Dal 2008</b>abilitazione professionale</span></div>
          <div><I k="docs" /><span><b>100+</b>progetti e pratiche seguiti</span></div>
          <div><I k="badge" /><span><b>n. 2793</b>Albo Geometri di Como</span></div>
          <div><I k="scan" /><span><b>SLAM e GNSS</b>strumenti in dotazione</span></div>
        </div>
        <figure className="hero-media rv">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/hero.webp" alt="Render di progetto: villa singola a Tradate" fetchPriority="high" />
          <figcaption>Render di progetto · Villa singola, Tradate</figcaption>
        </figure>
      </div>
    </section>
  );
}
