import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, findService, linkLabel } from "@/lib/pages";
import { SITE } from "@/lib/site";
import Split from "@/components/Split";
import Faq, { faqJsonLd } from "@/components/Faq";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";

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
      { "@type": "ListItem", position: 2, name: s.label, item: `${SITE.url}/${s.slug}` }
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
            <p className="crumb"><Link href="/">Home</Link> / {s.label}</p>
            <Split as="h1" text={s.title} />
            <p className="lead">{s.lead}</p>
            <div className="area">{s.area}</div>
            <div className="cta" style={{ marginBottom: 56 }}>
              <a className="btn gold mag" href="#contatti" data-need={s.need}>{s.promise}</a>
              <a className="btn ghost mag" href={`tel:${SITE.phoneHref}`}>Chiama lo {SITE.phone}</a>
            </div>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image} alt={s.imageAlt} />
            <figcaption>Render di progetto</figcaption>
          </figure>
        </div>
      </section>

      <section className="band">
        <div className="wrap svc">
          <div className="reveal">
            <h2>Il problema</h2>
            {s.problem.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="reveal">
            <h2>Come lavoriamo</h2>
            <ol className="route">
              {s.steps.map((st) => <li key={st[0]}><b>{st[0]}</b><span>{st[1]}</span></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap svc">
          <div className="reveal">
            <h2>Cosa ottieni</h2>
            <ul className="outcome">{s.outcome.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
          <div className="reveal">
            <h2>Per partire</h2>
            <p>Non serve avere tutto: ti diciamo noi cosa manca e come recuperarlo.</p>
            <div className="docs">{s.docs.map((d) => <span key={d}>{d}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap faq">
          <Split text="Domande frequenti" />
          <Faq items={s.faqs} />
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 style={{ fontSize: "clamp(30px,3vw,42px)", marginBottom: 24 }}>Approfondisci</h2>
          <div className="rel">
            {s.related.map((r) => <Link key={r} href={`/${r}`}>{linkLabel(r)}<span>{r.startsWith("guide/") ? "Guida" : "Servizio"} →</span></Link>)}
          </div>
        </div>
      </section>

      <ContactBand need={s.need} title="Parliamo del tuo caso." />
    </>
  );
}
