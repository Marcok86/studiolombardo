import type { Metadata } from "next";
import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { METODO, REGOLE } from "@/lib/metodo";
import { findService } from "@/lib/pages";
import { SITE, breadcrumbLd } from "@/lib/site";
import { resp } from "@/lib/immagini";

export const metadata: Metadata = {
  title: "Il metodo",
  description: "Otto passaggi, dall'analisi documentale e dal rilievo 3D fino a cantiere e agibilità. Incarico scritto, compenso per fasi, spese dichiarate prima.",
  alternates: { canonical: "/metodo" }
};

const didascalia = (src: string) => (src.startsWith("/img/ctx/") ? "Immagine illustrativa" : "Render di progetto");

export default function Metodo() {
  const howto = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Il metodo dello Studio Tecnico Lombardo",
    description: "Otto passaggi per seguire un intervento edilizio dall'analisi alla consegna.",
    step: METODO.map((p, i) => ({ "@type": "HowToStep", position: i + 1, name: p.t, text: p.d, url: `${SITE.url}/metodo#${p.id}` }))
  };
  return (
    <>
      <JsonLd data={howto} />
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Il metodo", "/metodo"]])} />
      <section className="subhero st-hero">
        <div className="wrap" style={{ display: "block" }}>
          <p className="crumb"><Link href="/">Home</Link> / Il metodo</p>
          <h1>Un unico partner, <em>dall&apos;analisi alla consegna</em>.</h1>
          <p className="lead" style={{ maxWidth: "44em" }}>
            Ogni intervento edilizio attraversa gli stessi momenti: conoscere l&apos;immobile, misurarlo, verificarlo, progettare, stimare i costi, ottenere i permessi, costruire, chiudere le carte. Li abbiamo messi in ordine in otto passaggi, gli stessi che trovi descritti nei nostri preventivi d&apos;incarico.
          </p>
          <nav className="area-jump" aria-label="Vai al passaggio">
            {METODO.map((p, i) => <a key={p.id} href={`#${p.id}`}>{String(i + 1).padStart(2, "0")} {p.t}</a>)}
          </nav>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <ol className="mp">
            {METODO.map((p, i) => (
              <li key={p.id} id={p.id} className="rv">
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...resp(p.img.replace(".webp", "-m.webp"), "(max-width: 900px) calc(100vw - 66px), 45vw")} alt={p.alt} loading={i < 2 ? "eager" : "lazy"} width={1100} height={740} />
                  <figcaption>{didascalia(p.img)}</figcaption>
                </figure>
                <div className="mp-b">
                  <span className="n">{String(i + 1).padStart(2, "0")} / {String(METODO.length).padStart(2, "0")}</span>
                  <h2>{p.t}</h2>
                  <p>{p.d}</p>
                  <div className="mp-cols">
                    <div>
                      <b>Cosa comprende</b>
                      <ul>{p.fasi.map((f) => <li key={f}>{f}</li>)}</ul>
                    </div>
                    <div>
                      <b>Cosa ricevi</b>
                      <ul className="ok">{p.ricevi.map((f) => <li key={f}>{f}</li>)}</ul>
                    </div>
                  </div>
                  <p className="mp-links">
                    {p.servizi.map((sl) => <Link key={sl} className="tl-link" href={`/${sl}`}>{findService(sl)!.label}</Link>)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="sh">
            <p className="lab">Le regole dell&apos;incarico</p>
            <div>
              <h2>Chiaro prima di iniziare, <em>non a fine lavori</em>.</h2>
              <p>Ogni incarico parte da un preventivo scritto. Queste sono le regole che applichiamo sempre, per un singolo rilievo come per un intero cantiere.</p>
            </div>
          </div>
          <ol className="rg">
            {REGOLE.map(([t, d], i) => (
              <li key={t} className="rv" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <div className="area-help" style={{ marginTop: 56 }}>
            <div>
              <b>Ti serve solo una parte del percorso?</b>
              <span>Puoi affidarci un singolo passaggio, come il rilievo, la verifica prima del rogito o la sola direzione lavori. Ti diciamo noi da dove conviene partire.</span>
            </div>
            <Link className="btn green" href="/servizi">Vedi i servizi</Link>
          </div>
        </div>
      </section>

      <ContactBand need="nonso" title="Raccontaci il tuo intervento." />
    </>
  );
}
