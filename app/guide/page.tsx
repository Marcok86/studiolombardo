import type { Metadata } from "next";
import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { GUIDE_VISIBILI, findService } from "@/lib/pages";
import { AREE } from "@/lib/aree";
import { breadcrumbLd } from "@/lib/site";

// Indice del knowledge center (masterplan, Fase 4). Finché nessuna guida è rivista da Marco resta fuori da Google.
const rivista = GUIDE_VISIBILI.some((g) => g.reviewed);

export const metadata: Metadata = {
  title: "Guide tecniche sulla casa",
  description: "Guide dello Studio Tecnico Lombardo su compravendite, conformità, catasto e pratiche edilizie: cosa sapere prima di comprare, vendere o ristrutturare.",
  alternates: { canonical: "/guide" },
  robots: rivista ? { index: true, follow: true } : { index: false, follow: true }
};

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });

export default function GuideIndice() {
  if (!GUIDE_VISIBILI.length) notFound(); // in produzione, finché nessuna guida è rivista, l'indice non esiste
  // ogni guida sta sotto la disciplina della scheda servizio a cui rimanda
  const gruppi = AREE.map((a) => ({ a, guide: GUIDE_VISIBILI.filter((g) => a.slugs.includes(g.cta)) })).filter((x) => x.guide.length);
  return (
    <>
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Guide", "/guide"]])} />
      <section className="subhero lv-hero">
        <div className="wrap" style={{ display: "block" }}>
          <p className="crumb"><Link href="/">Home</Link> / Guide</p>
          <p className="eyebrow">Guide tecniche</p>
          <h1>Prima di decidere, <em>capire</em>.</h1>
          <p className="lead" style={{ maxWidth: "40em" }}>Risposte scritte dallo Studio alle domande che riceviamo più spesso su compravendite, conformità e pratiche. Hanno valore informativo: ogni immobile va verificato sui suoi documenti.</p>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 24 }}>
        <div className="wrap">
          {gruppi.map(({ a, guide }) => (
            <div className="gd-g" key={a.id}>
              <p className="lab">{a.title}</p>
              <div className="gd">
                {guide.map((g) => {
                  const s = findService(g.cta);
                  return (
                    <Link key={g.slug} href={`/guide/${g.slug}`}>
                      <span className="gd-m">{g.reviewed ? `Rivista il ${fmt(g.updated)}` : "Bozza in revisione"}{s ? ` · ${s.label}` : ""}</span>
                      <b>{g.title}</b>
                      <span className="gd-l">{g.lead}</span>
                      <i>Leggi la guida</i>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
      <ContactBand title="Non trovi la tua risposta?" />
    </>
  );
}
