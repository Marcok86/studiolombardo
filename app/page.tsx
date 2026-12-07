import type { Metadata } from "next";
import HomeHero from "@/components/HomeHero";
import Manifesto from "@/components/Manifesto";
import Percorsi from "@/components/Percorsi";
import Metodo from "@/components/Metodo";
import Lavori from "@/components/Lavori";
import ScanViewer from "@/components/ScanViewer";
import Faq, { faqJsonLd } from "@/components/Faq";
import ContactBand from "@/components/ContactBand";
import Destinatari from "@/components/Destinatari";
import Aree from "@/components/Aree";
import JsonLd from "@/components/JsonLd";
import Link from "next/link";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const FAQ = [
  { q: "Lavorate anche fuori dalla Lombardia?", a: "Sì. Successioni, pratiche catastali, due diligence documentali, computi e consulenze si gestiscono a distanza tramite i portali telematici nazionali. Quando serve la presenza, per rilievi o sopralluoghi, programmiamo un'uscita dedicata." },
  { q: "Come ci scambiamo i documenti se sono lontano?", a: "Con canali digitali sicuri per atti, visure, planimetrie, foto e video, più videochiamate di avvio e di aggiornamento. Ti diciamo noi quali documenti servono, uno per uno." },
  { q: "Quanto tempo serve per avere un preventivo?", a: "Con comune, tipo di immobile e obiettivo inviamo di norma una proposta entro 24-48 ore lavorative, con documenti necessari, fasi e costi. Per incarichi complessi può servire prima un sopralluogo." },
  { q: "Posso fare una prima chiamata prima di affidare l'incarico?", a: "Sì, una videochiamata conoscitiva di 15 minuti per inquadrare l'esigenza e capire insieme la strada migliore." },
  { q: "Fate solo la pratica o seguite anche i lavori?", a: "Entrambe. Possiamo occuparci di una singola prestazione o accompagnarti dal progetto al cantiere, fino a fine lavori, aggiornamento catastale e agibilità." }
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />
      <HomeHero />
      <Manifesto />
      <Percorsi />
      <Metodo />
      <Lavori />

      <section className="band" id="rilievi">
        <div className="wrap rl">
          <div>
            <p className="eyebrow">Rilievi 3D</p>
            <h2>Misuriamo l&apos;esistente <em>prima di cambiarlo</em>.</h2>
            <p>Con lo scanner laser palmare CHCNAV RS7 acquisiamo interi edifici camminando e li inquadriamo con il GNSS RTK. Dalla nuvola di punti ricaviamo piante, sezioni e prospetti con il livello di dettaglio concordato per l&apos;incarico. Lavoriamo anche per altri studi tecnici, progettisti e imprese.</p>
            <ul className="dl">
              <li><b>Nuvola di punti</b>formati .LAS e .E57</li>
              <li><b>Restituzione CAD</b>piante, sezioni, prospetti in DWG</li>
              <li><b>Topografia GNSS RTK</b>piani quotati, confini, picchettamenti</li>
              <li><b>Catasto</b>tipi mappale e frazionamento PREGEO</li>
            </ul>
            <div className="cta">
              <a className="btn gold" href="#contatti" data-need="rilievo">Parliamo del tuo rilievo</a>
              <Link className="btn ghost" href="/rilievi-laser-scanner">Come lavoriamo</Link>
            </div>
          </div>
          <ScanViewer />
        </div>
      </section>

      <section className="band" id="servizi">
        <div className="wrap">
          <div className="ph"><div><p className="eyebrow">Servizi</p><h2>Sei aree, <em>un solo referente</em>.</h2></div><p>Ogni servizio parte da un problema concreto e arriva a un risultato verificabile. Le prestazioni specialistiche le coordiniamo noi con professionisti qualificati.</p></div>
          <Aree />
          <div className="cta" style={{ marginTop: 28, justifyContent: "center" }}><Link className="btn green" href="/servizi">Tutti i servizi</Link></div>
        </div>
      </section>

      <Destinatari />

      <section className="band" id="studio" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="ph"><div><p className="eyebrow">Lo Studio</p><h2>Persone reali, <em>responsabilità chiare</em>.</h2></div></div>
          <div className="sd">
            <figure id="portrait" data-tilt>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/marco.webp" alt="Geom. Marco Lombardo" width={800} height={1000} loading="lazy" />
              <figcaption><b>Geom. Marco Lombardo</b>Titolare · Albo Geometri di Como n. 2793</figcaption>
            </figure>
            <div>
              <p className="quote">&quot;Ogni immobile porta con sé vincoli, opportunità e decisioni. Il nostro lavoro è renderle chiare, una alla volta.&quot;</p>
              <p>Marco Lombardo è abilitato dal 2008 e nel 2014 fonda lo Studio a Locate Varesino, in provincia di Como. Oggi lo Studio segue privati, imprese e investitori in tutta Italia: le pratiche e le analisi documentali si gestiscono a distanza, i sopralluoghi e i rilievi si programmano sul posto. Per strutture, impianti ed energia coordina una rete stabile di professionisti specializzati.</p>
              <ul className="team2">
                <li><b>Geom. Marco Lombardo</b><span>Titolare · progettazione, direzione lavori, CSP/CSE, due diligence, rilievi</span></li>
                <li><b>Geom. Jessica Lombardo</b><span>Dal 2017 · pratiche edilizie, catasto DOCFA e PREGEO, successioni, computi</span></li>
                <li><b>Collaboratori interni ed esterni</b><span>Ciascuno per la propria specifica materia: strutture, impianti, energia</span></li>
              </ul>
              <div className="cta" style={{ marginTop: 28 }}><Link className="btn green" href="/studio">Conosci lo Studio</Link></div>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="faq" style={{ paddingTop: 0 }}>
        <div className="wrap faq">
          <div><p className="eyebrow">Domande frequenti</p><h2>Le domande che ci fanno <em>più spesso</em>.</h2></div>
          <Faq items={FAQ} />
        </div>
      </section>

      <ContactBand />
    </>
  );
}
