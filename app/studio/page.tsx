import type { Metadata } from "next";
import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { Ico } from "@/components/Ico";
import { SITE, breadcrumbLd } from "@/lib/site";
import { resp } from "@/lib/immagini";

export const metadata: Metadata = {
  title: "Lo Studio",
  description: "Studio Tecnico Lombardo, Locate Varesino (CO): geometri dal 2008, Studio dal 2014. Persone, metodo, strumentazione e collaboratori interni ed esterni.",
  alternates: { canonical: "/studio" }
};

const TAPPE: [string, string, string][] = [
  ["2008", "L'abilitazione", "Marco Lombardo si abilita alla professione e si iscrive all'Albo dei Geometri della Provincia di Como."],
  ["2014", "Nasce lo Studio", "Apre lo Studio Tecnico Lombardo a Locate Varesino: progettazione, pratiche, cantiere."],
  ["2017", "Lo Studio cresce", "Jessica Lombardo entra in attività e prende in carico pratiche edilizie, catasto e successioni."],
  ["Oggi", "Dal rilievo al cantiere", "Rilievi laser SLAM e GNSS RTK, più di 100 progetti svolti, clienti in tutta Italia per le pratiche gestibili a distanza."]
];

const PRINCIPI: [string, string, string][] = [
  ["target", "Precisione", "Partiamo da dati verificabili: stato di fatto, titoli, vincoli e obiettivi, prima di qualunque proposta."],
  ["badge", "Responsabilità", "Ogni incarico è scritto: prestazioni, interlocutori, adempimenti e limiti sono chiari dall'inizio."],
  ["monete", "Concretezza", "Il progetto tiene insieme permessi, costi, esecuzione e manutenzione, non solo l'aspetto."],
  ["strati", "Continuità", "Seguiamo la commessa nelle sue fasi con un solo referente, senza dispersione di informazioni."],
  ["cubo", "Innovazione utile", "Usiamo strumenti digitali quando migliorano davvero la qualità del dato e delle decisioni."]
];

export default function Studio() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Marco Lombardo",
    jobTitle: "Geometra",
    worksFor: { "@id": SITE.url + "/#studio" },
    hasCredential: SITE.albo
  };
  return (
    <>
      <JsonLd data={person} />
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Lo Studio", "/studio"]])} />
      <section className="subhero st-hero">
        <div className="wrap" style={{ display: "block" }}>
          <p className="crumb"><Link href="/">Home</Link> / Lo Studio</p>
          <h1>Metodo, responsabilità, <em>un solo referente</em>.</h1>
          <p className="lead" style={{ maxWidth: "42em" }}>Ogni immobile porta con sé opportunità, vincoli e decisioni. Affianchiamo privati, imprese e operatori immobiliari nella valutazione, nella progettazione e nella gestione degli interventi, mettendo insieme esperienza professionale, presenza sul campo e strumenti digitali.</p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 16 }}>
        <div className="wrap">
          <ol className="tl">
            {TAPPE.map(([y, t, d], i) => (
              <li className="rv" key={y} style={{ transitionDelay: `${i * 80}ms` }}>
                <b className="tl-y">{y}</b>
                <span className="tl-t">{t}</span>
                <span className="tl-d">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" id="persone" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="ph"><div><p className="eyebrow">Persone</p><h2>Chi segue <em>il tuo incarico</em>.</h2></div><p>Uno studio strutturato attorno a responsabilità personali chiare e a una rete professionale affidabile: né un professionista isolato, né un&apos;organizzazione sovradimensionata.</p></div>
          <div className="ppl">
            <article className="ppl-card rv">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...resp("/img/marco.webp", "(max-width: 600px) calc(100vw - 70px), (max-width: 960px) 50vw, 33vw")} alt="Geom. Marco Lombardo" width={800} height={1000} loading="lazy" />
              <div>
                <p className="eyebrow">Titolare</p>
                <h3>Geom. Marco Lombardo</h3>
                <p className="ppl-al">Albo dei Geometri della Provincia di Como n. 2793 · abilitato dal 2008</p>
                <p>Referente tecnico dello Studio. Coordina progettazione, direzione lavori, sicurezza in cantiere (CSP/CSE), due diligence, rilievi e analisi tecnico-economiche.</p>
                <ul className="case-roles"><li>Progettazione</li><li>Direzione lavori</li><li>CSP/CSE</li><li>Due diligence</li><li>Rilievi SLAM e GNSS</li></ul>
              </div>
            </article>
            <article className="ppl-card rv">
              <span className="ppl-av" aria-hidden="true">JL</span>
              <div>
                <p className="eyebrow">Pratiche e catasto</p>
                <h3>Geom. Jessica Lombardo</h3>
                <p className="ppl-al">Albo dei Geometri della Provincia di Como n. 3073 · in attività dal 2017</p>
                <p>Gestisce l&apos;iter documentale, urbanistico e catastale degli immobili, anche a distanza su tutto il territorio nazionale.</p>
                <ul className="case-roles"><li>Pratiche edilizie</li><li>Catasto DOCFA e PREGEO</li><li>Successioni e volture</li><li>Computi e quadri economici</li></ul>
              </div>
            </article>
            <article className="ppl-card ppl-net rv">
              <span className="ppl-av" aria-hidden="true"><Ico k="gente" /></span>
              <div>
                <p className="eyebrow">Rete</p>
                <h3>Collaboratori interni ed esterni</h3>
                <p>Ciascuno per la propria specifica materia: strutture, impianti, energia. Lo Studio li coordina con incarichi e responsabilità definiti e resta il tuo unico referente.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="ph"><div><p className="eyebrow">Principi</p><h2>Come <em>lavoriamo</em>.</h2></div></div>
          <div className="pr">
            {PRINCIPI.map(([, t, d], i) => (
              <div className="pr-card rv" key={t} style={{ transitionDelay: `${i * 60}ms` }}>
                <b>{t}</b>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band dark st-tech">
        <div className="wrap rl">
          <div>
            <p className="eyebrow">Strumentazione</p>
            <h2>Dallo stato di fatto <em>al dato utilizzabile</em>.</h2>
            <p>Il rilievo non è una semplice scansione: è un processo tecnico fatto di pianificazione, acquisizione, controllo del dato, elaborazione e restituzione mirata a ciò che serve all&apos;incarico.</p>
            <ul className="dl">
              <li><b>CHCNAV RS7</b>scanner laser SLAM palmare per edifici e interni</li>
              <li><b>CHCNAV i89 GNSS RTK</b>con correzioni dalla rete regionale SPIN3 per l&apos;inquadramento</li>
              <li><b>Controllo del dato</b>metriche di qualità e relazione tecnica per ogni rilievo topografico</li>
              <li><b>Restituzione</b>nuvola di punti .LAS/.E57, piante, sezioni e prospetti DWG</li>
            </ul>
            <div className="cta"><Link className="btn green" href="/rilievi-laser-scanner">I rilievi 3D</Link><Link className="btn ghost" href="/rilievo-topografico-gnss" style={{ color: "#EEF3F0" }}>Topografia GNSS</Link></div>
          </div>
          <div className="st-where">
            <p className="eyebrow">Dove siamo</p>
            <p><b>Sede</b>{SITE.street}, {SITE.postalCode} {SITE.city} ({SITE.province})</p>
            <p><b>A distanza, in tutta Italia</b>Pratiche telematiche, catasto, successioni, due diligence documentali, computi e consulenze</p>
          </div>
        </div>
      </section>

      <ContactBand title="Parliamo del tuo immobile." />
    </>
  );
}
