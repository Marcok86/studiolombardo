import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, findGuide, findService } from "@/lib/pages";
import { SITE } from "@/lib/site";
import Split from "@/components/Split";
import Faq, { faqJsonLd } from "@/components/Faq";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;
export function generateStaticParams() { return GUIDES.map((g) => ({ slug: g.slug })); }

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = findGuide((await params).slug);
  if (!g) return {};
  return {
    title: { absolute: `${g.metaTitle} · Studio Tecnico Lombardo` },
    description: g.metaDescription,
    alternates: { canonical: `/guide/${g.slug}` },
    // Le bozze non vanno su Google finché Marco non le ha riviste e firmate
    robots: g.reviewed ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { type: "article", title: g.metaTitle, description: g.metaDescription, url: `/guide/${g.slug}` }
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = findGuide((await params).slug);
  if (!g) notFound();
  const svc = findService(g.cta);
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.metaDescription,
    dateModified: g.updated,
    author: { "@type": "Person", name: "Marco Lombardo", jobTitle: "Geometra", worksFor: { "@id": SITE.url + "/#studio" } },
    publisher: { "@id": SITE.url + "/#studio" },
    mainEntityOfPage: `${SITE.url}/guide/${g.slug}`
  };
  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={faqJsonLd(g.faqs)} />
      <section className="subhero" style={{ paddingBottom: 64 }}>
        <div className="wrap" style={{ display: "block" }}>
          <div className="article" style={{ margin: 0 }}>
            <p className="crumb"><Link href="/">Home</Link> / Guide</p>
            <Split as="h1" text={g.title} />
            <p className="lead">{g.lead}</p>
            <div className="byline"><span>Di Geom. Marco Lombardo</span><span>Ultima revisione: {fmt(g.updated)}</span></div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <article className="article">
            {!g.reviewed && <p className="draft" role="note">Bozza in revisione: questa guida non è ancora indicizzata e va verificata da Marco sul testo normativo in vigore prima della pubblicazione.</p>}
            {g.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p) => <p key={p}>{p}</p>)}
              </section>
            ))}
            <h2>Domande frequenti</h2>
            <Faq items={g.faqs} openFirst={false} />
            <div className="author">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/marco.webp" alt="" />
              <p><b>Geom. Marco Lombardo</b>Titolare di Studio Tecnico Lombardo, {SITE.albo}. Questa guida ha valore informativo: ogni immobile va verificato sui suoi titoli.</p>
            </div>
            {svc && <Link className="btn gold mag" href={`/${svc.slug}`}>{svc.promise} →</Link>}
          </article>
        </div>
      </section>
      <ContactBand need={svc?.need} title="Hai un dubbio sul tuo immobile?" />
    </>
  );
}
