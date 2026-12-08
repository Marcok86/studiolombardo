import type { Metadata } from "next";

// Pagina interna di riferimento (non indicizzata, non collegata): mostra token e componenti dal vivo.
// La documentazione scritta è in DESIGN.md.
export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
  alternates: { canonical: "/design-system" }
};

const COLORI: [string, string, string][] = [
  ["--bg", "#0F1213", "Fondo"], ["--bg-2", "#151A1C", "Fasce e schede"], ["--bg-3", "#1B2123", "Rilievo"],
  ["--ink", "#ECEAE6", "Testo"], ["--ink-2", "#C8C6C1", "Testo secondario"], ["--mute", "#9BA09F", "Etichette"],
  ["--line", "rgba(255,255,255,.09)", "Bordi"], ["--line-2", "rgba(255,255,255,.16)", "Bordi attivi"],
  ["--acc", "#C9AE86", "Accento"], ["--acc-soft", "rgba(201,174,134,.14)", "Accento tenue"]
];

export default function DesignSystem() {
  return (
    <>
      <section className="subhero lv-hero">
        <div className="wrap" style={{ display: "block" }}>
          <p className="eyebrow">Riferimento interno · DESIGN.md</p>
          <h1>Design <em>system</em>.</h1>
          <p className="lead" style={{ maxWidth: "40em" }}>Token e componenti del sito, come appaiono davvero. Per aggiungere una pagina si parte da qui.</p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sh"><p className="lab">Colori</p><div><h2>Un solo <em>accento</em>.</h2><p>Grafite profonda, testo caldo, oro-tortora per le azioni e i dettagli.</p></div></div>
          <div className="ds-col">
            {COLORI.map(([t, v, u]) => (
              <div key={t}><i style={{ background: `var(${t})` }} /><b>{t}</b><span>{v}</span><span>{u}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="sh"><p className="lab">Caratteri</p><div><h2>Geist e <em>Geist Mono</em>.</h2><p>Titoli peso 600 con spaziatura stretta; il mono solo per le etichette tecniche.</p></div></div>
          <div className="ds-type">
            <div><span className="lab">h1 · 46–98 px</span><p className="ds-h1">Il tuo immobile, <em>in buone mani</em>.</p></div>
            <div><span className="lab">h2 · 34–62 px</span><h2>Fase per fase, <em>per iscritto</em>.</h2></div>
            <div><span className="lab">h3 · 20 px</span><h3>Verifica dello stato legittimo</h3></div>
            <div><span className="lab">lead · 18–20 px</span><p className="lead">Ricostruiamo la storia dell&apos;immobile, lo misuriamo e confrontiamo realtà, titoli edilizi e catasto.</p></div>
            <div><span className="lab">corpo · 17 px</span><p>Conformità catastale e conformità urbanistica non sono la stessa cosa.</p></div>
            <div><span className="lab">etichetta · mono 12 px</span><p className="eyebrow" style={{ margin: 0 }}>Nuova costruzione · Tradate (VA)</p></div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sh"><p className="lab">Azioni</p><div><h2>Pulsanti e <em>collegamenti</em>.</h2><p>Un solo pulsante principale per fascia; il secondario ha il bordo.</p></div></div>
          <div className="cta" style={{ alignItems: "center", gap: 24 }}>
            <a className="btn gold" href="#ds">btn gold</a>
            <a className="btn ghost" href="#ds">btn ghost</a>
            <a className="tl-link" href="#ds">tl-link</a>
            <p className="bozza" style={{ margin: 0 }}>bozza · solo anteprima</p>
          </div>
        </div>
      </section>

      <section className="band alt" id="ds">
        <div className="wrap">
          <div className="sh"><p className="lab">Componenti</p><div><h2>Le schede <em>ricorrenti</em>.</h2><p>Stesse classi in tutte le pagine: bordo sottile, angoli morbidi, accento solo nei dettagli.</p></div></div>
          <div className="ds-stack">
            <div><span className="lab">outcome</span><ul className="outcome"><li>Relazione tecnica scritta</li><li>Elenco delle difformità</li></ul></div>
            <div><span className="lab">cat</span><ul className="cat"><li>Accesso agli atti</li><li>Visure storiche</li><li>Rilievo dell&apos;immobile</li></ul></div>
            <div><span className="lab">sk3</span><div className="sk3"><div><h3>A chi si rivolge</h3><ul><li>Chi compra casa</li><li>Chi vende</li></ul></div><div><h3>Quando serve</h3><ul><li>Prima del preliminare</li></ul></div><div><h3>Cosa rischi</h3><ul><li>Trattative da riaprire</li></ul></div></div></div>
            <div><span className="lab">fasi</span><ol className="fasi"><li><span className="n">01</span><div><h3>Ricerche</h3><p>Accesso agli atti e visure.</p></div></li><li><span className="n">02</span><div><h3>Rilievo</h3><p>Misura dello stato di fatto.</p></div></li></ol></div>
            <div><span className="lab">docs</span><div className="docs"><span>Atto di provenienza</span><span>Planimetria catastale</span></div></div>
          </div>
        </div>
      </section>
    </>
  );
}
