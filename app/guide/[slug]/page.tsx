import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDE_VISIBILI, findGuide, findService } from "@/lib/pages";
import { SITE, pageTitle, breadcrumbLd } from "@/lib/site";
import Faq, { faqJsonLd } from "@/components/Faq";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;
// solo le guide rivista (in anteprima anche le bozze): le altre rispondono 404
export function generateStaticParams() { return GUIDE_VISIBILI.map((g) => ({ slug: g.slug })); }

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = findGuide((await params).slug);
  if (!g) return {};
  return {
    title: { absolute: pageTitle(g.metaTitle) },
    description: g.metaDescription,
    alternates: { canonical: `/guide/${g.slug}` },
    // Le bozze non vanno su Google finché Marco non le ha riviste e firmate
    robots: g.reviewed ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { type: "article", title: g.metaTitle, description: g.metaDescription, url: `/guide/${g.slug}` }
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = findGuide((await params).slug);
  if (!g || !GUIDE_VISIBILI.includes(g)) notFound();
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
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Guide", "/guide"], [g.title, `/guide/${g.slug}`]])} />
      <section className="subhero" style={{ paddingBottom: 64 }}>
        <div className="wrap" style={{ display: "block" }}>
          <div className="article" style={{ margin: 0 }}>
            <p className="crumb"><Link href="/">Home</Link> / <Link href="/guide">Guide</Link></p>
            <h1>{g.title}</h1>
            <p className="lead">{g.lead}</p>
            {g.reviewed
              ? <div className="byline"><span>Di Geom. Marco Lombardo</span><span>Ultima revisione: {fmt(g.updated)}</span></div>
              : <p className="bozza">Bozza in revisione · non pubblicata, visibile solo in anteprima</p>}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <article className="article">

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
            {svc && <Link className="btn gold" href={`/${svc.slug}`}>{svc.promise} →</Link>}
          </article>
        </div>
      </section>
      <ContactBand need={svc?.need} title="Hai un dubbio sul tuo immobile?" />
    </>
  );
}
