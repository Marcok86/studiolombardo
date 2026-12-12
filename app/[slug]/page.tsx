import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, findService, linkLabel, collegamentoVisibile } from "@/lib/pages";
import { SITE, pageTitle, FATTIBILITA, NUOVA_COSTRUZIONE } from "@/lib/site";
import Faq, { faqJsonLd } from "@/components/Faq";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { Ico } from "@/components/Ico";
import { PROGETTI } from "@/lib/progetti";
import { AREE } from "@/lib/aree";
import { INCARICHI } from "@/lib/incarichi";
import { resp } from "@/lib/immagini";
import { didascaliaImmagine } from "@/lib/immagini-editoriali";
import { SCHEDE } from "@/lib/schede";
import { visibile } from "@/lib/bozze";
import { RILIEVO_PASSI } from "@/lib/rilievo";
import RilievoPassi from "@/components/RilievoPassi";
import ScanViewer from "@/components/ScanViewer";
import styles from "./Lotto.module.css";

// Progetto del portfolio da mostrare in fondo a ciascun servizio, quando pertinente.
const CASO: Record<string, string> = {
  "ristrutturare-casa": "appartamento-gallarate",
  "costruire-casa": "villa-tradate",
  "progetto-distribuzione-appartamento": "sottotetto-azzate",
  "direzione-lavori": "complesso-tradate",
  "computo-metrico-contabilita-lavori": "bifamiliare-locate",
  "stima-costi-ristrutturazione": "appartamento-gallarate",
  "progettazione-architettonica": "bifamiliare-locate",
  "modellazione-3d-rendering": "complesso-tradate",
  "sviluppo-immobiliare-imprese": "bifamiliare-vendita",
  "rilievi-laser-scanner": "sottotetto-azzate"
};

export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = findService((await params).slug);
  if (!s) return {};
  return {
    title: { absolute: pageTitle(s.metaTitle) },
    description: s.metaDescription,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { title: s.metaTitle, description: s.metaDescription, url: `/${s.slug}`, images: [{ url: s.image }] }
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = findService((await params).slug);
  if (!s) notFound();
  const area = AREE.find((a) => a.slugs.includes(s.slug));
  const caso = PROGETTI.find((p) => p.id === CASO[s.slug]);
  const inc = INCARICHI[s.slug];
  const foto = inc?.foto && inc.foto.src !== s.image ? inc.foto : null;
  const sk = SCHEDE[s.slug] && visibile(SCHEDE[s.slug].validato) ? SCHEDE[s.slug] : null;
  const lotto = s.slug === "costruire-casa" && sk !== null && !!inc;
  const laser = s.slug === "rilievi-laser-scanner";
  const passi = laser && visibile(RILIEVO_PASSI.validato) ? RILIEVO_PASSI : null;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.metaDescription,
    serviceType: s.label,
    areaServed: s.area,
    provider: { "@id": SITE.url + "/#studio" },
    url: `${SITE.url}/${s.slug}`
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Servizi", item: `${SITE.url}/servizi` },
      { "@type": "ListItem", position: 3, name: s.label, item: `${SITE.url}/${s.slug}` }
    ]
  };
  return (
    <>
      <JsonLd data={service} />
      <JsonLd data={crumbs} />
      <JsonLd data={faqJsonLd(s.faqs)} />
      <section className="subhero svc-hero">
        <div className="wrap">
          <div>
            <p className="crumb"><Link href="/">Home</Link> / <Link href={area ? `/servizi#${area.id}` : "/servizi"}>{area ? area.title : "Servizi"}</Link> / {s.label}</p>
            <h1>{s.title}</h1>
            <p className="lead">{s.lead}</p>
            {lotto && (
              <section id="lotto" className={styles.lot} aria-labelledby="titolo-lotto">
                <p>Prima dell’acquisto</p>
                <h2 id="titolo-lotto">Vale la pena acquistare questo terreno?</h2>
                <p>Puoi affidarci il solo studio di fattibilità del lotto. Ecco cosa comprende.</p>
                <ol>{sk.consegne.slice(0, 3).map((voce, i) => <li key={voce}><span aria-hidden="true">0{i + 1}</span>{voce}</li>)}</ol>
                <a className="btn gold" href="#contatti" data-need={s.need} data-intervento={FATTIBILITA}>Chiedi la valutazione del lotto</a>
                <nav aria-label="Indice di Costruire casa">
                  <a href="#incarico">Le {inc.fasi.length} fasi</a>
                  <a href="#consegne">Consegne e costi</a>
                  <a href="#documenti">Documenti utili</a>
                </nav>
              </section>
            )}
            <div className="cta" style={{ alignItems: "center", gap: 28 }}>
              <a className={lotto ? "tl-link" : "btn gold"} href="#contatti" data-need={s.need} data-intervento={lotto ? NUOVA_COSTRUZIONE : undefined}>
                {lotto ? "Parliamo del progetto completo" : "Richiedi una valutazione"}
              </a>
              {laser && <a className="tl-link" href="#esplora">Esplora il modello 3D</a>}
              <a className="tl-link" href={`tel:${SITE.phoneHref}`}>Chiama lo {SITE.phone}</a>
            </div>
            <div className="svc-results">
              <h2>Cosa ottieni</h2>
              <ul className="tc">{s.outcome.map((o) => <li key={o}>{o}</li>)}</ul>
            </div>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...resp(s.image, "(max-width: 900px) calc(100vw - 40px), 42vw")} alt={s.imageAlt} fetchPriority="high" />
            <figcaption>{didascaliaImmagine(s.image)}</figcaption>
          </figure>
        </div>
      </section>

      <div className="wrap">
        <ul className="trust">
          <li><b>18 anni</b>di attività professionale</li>
          <li><b>100+</b>progetti svolti</li>
          <li><b>Albo Geometri di Como</b>n. 2793</li>
          <li><b>Incarico scritto</b>prestazioni, fasi e costi chiari</li>
        </ul>
      </div>

      {laser && (
        <section className="band" aria-labelledby="titolo-nuvola" style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <div className="sh">
              <p className="lab">Dal rilievo al disegno</p>
              <div>
                <h2 id="titolo-nuvola">Dove passa <em>la sezione?</em></h2>
                <p>Un taglio verticale mostra come si sovrappongono i piani. Un taglio orizzontale mette in evidenza i muri e le aperture. Da queste tracce ricaviamo le tavole CAD.</p>
              </div>
            </div>
            <div id="esplora"><ScanViewer /></div>
            <div className="cta" style={{ marginTop: 24 }}>
              <a className="btn gold" href="#contatti" data-need={s.need}>Parliamo del tuo rilievo</a>
              <a className="tl-link" href="#documenti">Documenti utili</a>
            </div>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap svc">
          <div className="rv">
            <h2>Il problema</h2>
            {s.problem.map((p) => <p key={p}>{p}</p>)}
          </div>
          {!inc && (
            <div className="rv">
              <h2>Come lavoriamo</h2>
              <ol className="route num">
                {s.steps.map((st) => <li key={st[0]}><b>{st[0]}</b><span>{st[1]}</span></li>)}
              </ol>
            </div>
          )}
        </div>
      </section>

      {sk && (
        <section className="band" style={{ paddingTop: 0 }} id="in-breve">
          <div className="wrap">
            {!sk.validato && <p className="bozza">Bozza da validare · visibile solo in anteprima</p>}
            <div className="sk3">
              <div className="rv"><h3>A chi si rivolge</h3><ul>{sk.perChi.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div className="rv"><h3>Quando serve</h3><ul>{sk.quando.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div className="rv"><h3>Cosa rischi se aspetti</h3><ul>{sk.rischi.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
          </div>
        </section>
      )}

      {s.offerti && (
        <section className="band alt" id="prestazioni">
          <div className="wrap">
            <div className="sh">
              <p className="lab">Le prestazioni</p>
              <div>
                <h2>{s.motto ?? "Cosa facciamo"}</h2>
                <p>L&apos;elenco completo di ciò che lo Studio svolge in questo ambito. Le singole prestazioni si combinano nell&apos;incarico in base al tuo caso.</p>
              </div>
            </div>
            {s.offerti.map((g, gi) => (
              <div className="cat-g" key={gi}>
                {g.h && <h3>{g.h}</h3>}
                <ul className="cat">{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {foto && (
        <figure className="ctx-fig wrap rv">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...resp(foto.src, "(max-width: 1320px) calc(100vw - 40px), 1220px")} alt={foto.alt} loading="lazy" width={1600} height={1075} />
          <figcaption>{foto.didascalia ?? `${didascaliaImmagine(foto.src)} · ${foto.alt}`}</figcaption>
        </figure>
      )}

      {passi && <RilievoPassi passi={passi} />}

      {inc && (
        <section className="band" id="incarico">
          <div className="wrap">
            <div className="sh">
              <p className="lab">L&apos;incarico</p>
              <div>
                <h2>{inc.fasi.length > 4 ? <>{inc.fasi.length} fasi, <em>descritte per iscritto</em>.</> : <>Fase per fase, <em>per iscritto</em>.</>}</h2>
                <p>Sono le stesse voci del nostro preventivo d&apos;incarico: per ogni fase sai cosa facciamo e cosa ricevi. Il compenso è suddiviso per fasi e i pagamenti seguono l&apos;avanzamento. <Link className="tl-link" href="/metodo">Il metodo dello Studio</Link></p>
              </div>
            </div>
            {lotto && (
              <details className={styles.index}>
                <summary>Vai a una fase dell’incarico</summary>
                <ol>{inc.fasi.map((f, i) => <li key={f.t}><a href={`#fase-${i + 1}`}>{f.t}</a></li>)}</ol>
              </details>
            )}
            <ol className="fasi">
              {inc.fasi.map((f, i) => (
                <li key={f.t + i} className="rv" id={lotto ? `fase-${i + 1}` : undefined}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{f.t}</h3>
                    <p>{f.d}</p>
                    {f.p && <ul>{f.p.map((x) => <li key={x}>{x}</li>)}</ul>}
                  </div>
                </li>
              ))}
            </ol>
            <div className="aparte">
              <div>
                <b>Da valutare a parte</b>
                <span>Le escludiamo dall&apos;incarico base e le quantifichiamo prima, solo se servono.</span>
              </div>
              <ul>{inc.aParte.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </section>
      )}

      {sk && (
        <section className="band" style={inc ? { paddingTop: 0 } : undefined} id="consegne">
          <div className="wrap">
            {!sk.validato && <p className="bozza">Bozza da validare · visibile solo in anteprima</p>}
            <div className="svc">
              <div className="rv">
                <h2>Cosa ti consegniamo</h2>
                <ul className="outcome">{sk.consegne.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="rv">
                <h2>Tempi e costi dipendono da</h2>
                <ul className="tc">{sk.tempiCosti.map((x) => <li key={x}>{x}</li>)}</ul>
                <p className="tc-n">Li valutiamo sul tuo caso e li scriviamo nel preventivo d&apos;incarico, prima di iniziare.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="band" style={inc || sk ? { paddingTop: 0 } : undefined}>
        <div className="wrap svc">
          <div className="rv">
            <h2 id="documenti">Per partire</h2>
            <p>Non serve avere tutto: ti diciamo noi cosa manca e come recuperarlo.</p>
            <div className="docs">{s.docs.map((d) => <span key={d}>{d}</span>)}</div>
          </div>
          <div className="rv start-cta">
            <h2>Il primo passo</h2>
            <p>Raccontaci l&apos;immobile e l&apos;obiettivo. Ti rispondiamo con il percorso, i documenti utili e un preventivo d&apos;incarico scritto.</p>
            <div className="cta" style={{ alignItems: "center", gap: 28 }}>
              <a className="btn gold" href="#contatti" data-need={s.need}>Richiedi una valutazione</a>
              <a className="tl-link" href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap"><div className="faq">
          <h2>Domande frequenti</h2>
          <Faq items={s.faqs} />
        </div></div>
      </section>

      {caso && (
        <section className="band" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Link className="svc-case" href={`/lavori/${caso.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...resp(`/img/lavori/${caso.img[0]}-m.webp`, "(max-width: 800px) calc(100vw - 40px), 58vw")} alt={`Render di progetto: ${caso.titolo}, ${caso.luogo}`} loading="lazy" width={1100} height={620} />
              <span className="svc-case-b">
                <small>{caso.servizi.includes(s.slug) ? "Un progetto dello Studio" : "Progetto affine dello Studio"} · {caso.luogo}</small>
                <b>{caso.titolo}</b>
                <span>{caso.esigenza}</span>
                <i>Vedi il progetto <Ico k="freccia" /></i>
              </span>
            </Link>
          </div>
        </section>
      )}

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sh"><p className="lab">Approfondisci</p><div><h2>Servizi e guide <em>collegati</em>.</h2></div></div>
          <div className="rel">
            {s.related.filter(collegamentoVisibile).map((r) => <Link key={r} href={`/${r}`}>{linkLabel(r)}<span>{r.startsWith("guide/") ? "Guida" : "Servizio"} →</span></Link>)}
          </div>
        </div>
      </section>

      <ContactBand need={s.need} title="Parliamo del tuo caso." />
    </>
  );
}
