import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, findService, linkLabel } from "@/lib/pages";
import { SITE } from "@/lib/site";
import Faq, { faqJsonLd } from "@/components/Faq";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { Ico } from "@/components/Ico";
import { PROGETTI } from "@/lib/progetti";
import { AREE } from "@/lib/aree";

// Progetto del portfolio da mostrare in fondo a ciascun servizio, quando pertinente.
const CASO: Record<string, string> = {
  "ristrutturare-casa": "appartamento-gallarate",
  "costruire-casa": "villa-tradate",
  "progetto-distribuzione-appartamento": "sottotetto-azzate",
  "direzione-lavori-sicurezza-cantieri": "complesso-tradate",
  "computo-metrico-contabilita-lavori": "bifamiliare-locate",
  "stima-costi-ristrutturazione": "appartamento-gallarate"
};

export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = findService((await params).slug);
  if (!s) return {};
  return {
    title: { absolute: `${s.metaTitle} · Studio Tecnico Lombardo` },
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
      <section className="subhero">
        <div className="wrap">
          <div>
            <p className="crumb"><Link href="/">Home</Link> / <Link href={area ? `/servizi#${area.id}` : "/servizi"}>{area ? area.title : "Servizi"}</Link> / {s.label}</p>
            <h1>{s.title}</h1>
            <p className="lead">{s.lead}</p>
            <div className="area">{s.area}</div>
            <div className="cta" style={{ alignItems: "center", gap: 28 }}>
              <a className="btn gold" href="#contatti" data-need={s.need}>Richiedi una valutazione</a>
              <a className="tl-link" href={`tel:${SITE.phoneHref}`}>Chiama lo {SITE.phone}</a>
            </div>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image} alt={s.imageAlt} />
            <figcaption>Render di progetto</figcaption>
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

      <section className="band">
        <div className="wrap svc">
          <div className="rv">
            <h2>Il problema</h2>
            {s.problem.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="rv">
            <h2>Come lavoriamo</h2>
            <ol className="route num">
              {s.steps.map((st) => <li key={st[0]}><b>{st[0]}</b><span>{st[1]}</span></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap svc">
          <div className="rv">
            <h2>Cosa ottieni</h2>
            <ul className="outcome">{s.outcome.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
          <div className="rv">
            <h2>Per partire</h2>
            <p>Non serve avere tutto: ti diciamo noi cosa manca e come recuperarlo.</p>
            <div className="docs">{s.docs.map((d) => <span key={d}>{d}</span>)}</div>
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
            <Link className="svc-case" href={`/lavori#${caso.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/lavori/${caso.img[0]}-m.webp`} alt={`Render di progetto: ${caso.titolo}, ${caso.luogo}`} loading="lazy" width={1100} height={620} />
              <span className="svc-case-b">
                <small>Un progetto dello Studio · {caso.luogo}</small>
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
            {s.related.map((r) => <Link key={r} href={`/${r}`}>{linkLabel(r)}<span>{r.startsWith("guide/") ? "Guida" : "Servizio"} →</span></Link>)}
          </div>
        </div>
      </section>

      <ContactBand need={s.need} title="Parliamo del tuo caso." />
    </>
  );
}
