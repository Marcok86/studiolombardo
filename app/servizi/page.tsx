import type { Metadata } from "next";
import Link from "next/link";
import Indice from "@/components/home/Indice";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { AREE } from "@/lib/aree";
import { findService } from "@/lib/pages";
import { SITE, breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servizi",
  description: "Progettazione, rilievi laser SLAM e GNSS, conformità e sanatorie, pratiche, paesaggistica e PGT, direzione lavori, sicurezza, computi ed energia.",
  alternates: { canonical: "/servizi" }
};

export default function Servizi() {
  const n = AREE.reduce((t, a) => t + a.slugs.length, 0);
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Servizi dello Studio Tecnico Lombardo",
    itemListElement: AREE.flatMap((a) => a.slugs).map((sl, i) => ({ "@type": "ListItem", position: i + 1, name: findService(sl)!.title, url: `${SITE.url}/${sl}` }))
  };
  return (
    <>
      <JsonLd data={list} />
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Servizi", "/servizi"]])} />
      <section className="subhero st-hero">
        <div className="wrap" style={{ display: "block" }}>
          <p className="crumb"><Link href="/">Home</Link> / Servizi</p>
          <h1>Servizi tecnici per l&apos;edilizia, <em>con un solo referente</em>.</h1>
          <p className="lead" style={{ maxWidth: "42em" }}>Quattro discipline, {n} servizi, un solo referente. Ogni scheda elenca le prestazioni, le fasi dell&apos;incarico come compaiono nei nostri preventivi, cosa serve per partire e cosa ottieni. Le progettazioni specialistiche (strutture, impianti, energia) le coordiniamo con professionisti qualificati.</p>
          <nav className="area-jump" aria-label="Vai all'area">
            {AREE.map((a) => <a key={a.id} href={`#${a.id}`}>{a.title}</a>)}
          </nav>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 16 }}>
        <div className="wrap">
          <Indice full />
          <div className="area-help">
            <div>
              <b>Non sai da quale servizio partire?</b>
              <span>Descrivi l&apos;immobile e l&apos;obiettivo: ti indichiamo noi il percorso, i documenti utili e i tempi.</span>
            </div>
            <a className="btn green" href="#contatti" data-need="nonso">Aiutatemi a capire</a>
          </div>
        </div>
      </section>
      <ContactBand need="nonso" title="Raccontaci cosa ti serve." />
    </>
  );
}
