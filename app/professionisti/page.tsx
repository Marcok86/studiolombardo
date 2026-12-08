import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { findService } from "@/lib/pages";
import { breadcrumbLd } from "@/lib/site";
import { PROFESSIONISTI } from "@/lib/professionisti";
import { visibile } from "@/lib/bozze";

// Esiste solo quando è validata (o in anteprima): in produzione, finché è una bozza, risponde 404.
const attiva = visibile(PROFESSIONISTI.validato);

export const metadata: Metadata = {
  title: "Per geometri, architetti, ingegneri e imprese",
  description: "Rilievi laser scanner e GNSS, restituzioni CAD, render, computi e coordinamento sicurezza per studi tecnici e imprese: incarico scritto e formati aperti.",
  alternates: { canonical: "/professionisti" },
  robots: PROFESSIONISTI.validato ? { index: true, follow: true } : { index: false, follow: false }
};

export default function Professionisti() {
  if (!attiva) notFound();
  const P = PROFESSIONISTI;
  return (
    <>
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Per i professionisti", "/professionisti"]])} />
      <section className="subhero lv-hero">
        <div className="wrap" style={{ display: "block" }}>
          {!P.validato && <p className="bozza">Bozza da validare · visibile solo in anteprima</p>}
          <p className="crumb"><Link href="/">Home</Link> / Per i professionisti</p>
          <p className="eyebrow">Per geometri, architetti, ingegneri e imprese</p>
          <h1>Il supporto tecnico <em>per i tuoi incarichi</em>.</h1>
          <p className="lead" style={{ maxWidth: "40em" }}>Rilievi, restituzioni e prestazioni specialistiche per studi tecnici e imprese: lavoriamo sulle tue scadenze e consegniamo nei formati che usi.</p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="sh"><p className="lab">Cosa possiamo fare per te</p><div><h2>Le prestazioni <em>più richieste</em>.</h2><p>Ognuna ha la sua scheda, con le fasi e gli elaborati.</p></div></div>
          <div className="rel">
            {P.servizi.map((s) => {
              const v = findService(s);
              return v ? <Link key={s} href={`/${s}`}>{v.label}<span>{v.promise} →</span></Link> : null;
            })}
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="wrap">
          <div className="sh"><p className="lab">Come lavoriamo con te</p><div><h2>Regole chiare, <em>dall&apos;inizio</em>.</h2></div></div>
          <ol className="rg rg4">
            {P.regole.map((r, i) => <li key={r.t}><span className="n">{String(i + 1).padStart(2, "0")}</span><h3>{r.t}</h3><p>{r.d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap svc">
          <div className="rv">
            <h2>Per chiederci un preventivo</h2>
            <p>Bastano poche informazioni: ti rispondiamo con tempi, formati e compenso.</p>
            <div className="docs">{P.serve.map((d) => <span key={d}>{d}</span>)}</div>
          </div>
          <div className="rv start-cta">
            <h2>Parliamone</h2>
            <p>Descrivi il lavoro nel modulo qui sotto, scegliendo «Rilievo 3D o topografico» o «Impresa o investimento».</p>
            <div className="cta"><a className="btn gold" href="#contatti" data-need="rilievo">Scrivici</a></div>
          </div>
        </div>
      </section>
      <ContactBand need="rilievo" title="Raccontaci l'incarico." />
    </>
  );
}
