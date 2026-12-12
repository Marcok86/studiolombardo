import type { Metadata } from "next";
import Link from "next/link";
import { CookieNotice } from "@/components/CookiePreferences";
import EdHero from "@/components/home/EdHero";
import Discipline from "@/components/home/Discipline";
import ProgettiHome from "@/components/home/ProgettiHome";
import Metodo from "@/components/Metodo";
import ScanViewer from "@/components/ScanViewer";
import ContactBand from "@/components/ContactBand";
import { resp } from "@/lib/immagini";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Home editoriale (dic 2026): sette blocchi, nessun doppione.
// Apertura → Servizi → Progetti → Metodo → Rilievi → Lo Studio → Contatti.
export default function Home() {
  return (
    <>
      <EdHero />
      <CookieNotice home />
      <section className="stats" aria-label="Lo Studio in numeri">
        <div className="wrap">
          <div>
            <div><b>18 anni</b><span>di attività, iscritti all&apos;Albo dal 2008</span></div>
            <div><b>100+</b><span>progetti tra cantieri, pratiche e consulenze</span></div>
            <div><b>3D</b><span>rilievi laser SLAM e GNSS RTK con strumenti propri</span></div>
            <div><b>1</b><span>referente per tutto l&apos;intervento</span></div>
          </div>
        </div>
        <div className="home-more wrap">
          <p>Un unico referente per pratiche edilizie, rilievi 3D e direzione lavori, dalla prima verifica all&apos;agibilità.</p>
          <a className="tl-link" href="#contatti">Richiedi una valutazione</a>
          <Link className="tl-link" href="/lavori">Guarda i progetti</Link>
        </div>
      </section>

      <section className="band" id="servizi" style={{ paddingTop: "clamp(72px,8vw,120px)" }}>
        <div className="wrap">
          <div className="sh">
            <p className="lab">01 / Servizi</p>
            <div>
              <h2>Competenze integrate, <em>un solo referente</em>.</h2>
              <p>Quattro discipline che coprono l&apos;intero processo edilizio, dalla prima verifica all&apos;agibilità. Puoi affidarci tutto il percorso o una singola prestazione; le progettazioni specialistiche le coordiniamo noi con professionisti qualificati.</p>
            </div>
          </div>
          <Discipline />
          <div className="more"><Link className="tl-link" href="/servizi">Tutti i servizi, nel dettaglio</Link></div>
        </div>
      </section>

      <section className="band" id="lavori" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sh">
            <p className="lab">02 / Progetti</p>
            <div>
              <h2>Dal disegno <em>al progetto reale</em>.</h2>
              <p>Nuove costruzioni, ville, recuperi e ristrutturazioni. Per ogni progetto: l&apos;esigenza di partenza, il ruolo dello Studio e le immagini di progetto.</p>
            </div>
          </div>
          <ProgettiHome />
          <div className="more"><Link className="tl-link" href="/lavori">Tutti i progetti</Link></div>
        </div>
      </section>

      <Metodo />

      <section className="band dark" id="rilievi">
        <div className="wrap">
          <div className="sh">
            <p className="lab">04 / Rilievi 3D</p>
            <div><h2>Misuriamo l&apos;esistente <em>prima di cambiarlo</em>.</h2></div>
          </div>
          <div className="rl">
            <div>
              <p>Con lo scanner laser palmare CHCNAV RS7 acquisiamo interi edifici camminando e li inquadriamo con il GNSS RTK. Dalla nuvola di punti ricaviamo piante, sezioni e prospetti con il livello di dettaglio concordato per l&apos;incarico. Lavoriamo anche per altri studi tecnici, progettisti e imprese.</p>
              <ul className="dl">
                <li><b>Nuvola di punti</b>formati .LAS e .E57</li>
                <li><b>Restituzione CAD</b>piante, sezioni, prospetti in DWG</li>
                <li><b>Topografia GNSS RTK</b>piani quotati, confini, picchettamenti</li>
                <li><b>Catasto</b>tipi mappali e frazionamenti PREGEO</li>
              </ul>
              <div className="cta">
                <a className="btn gold" href="#contatti" data-need="rilievo">Parliamo del tuo rilievo</a>
                <Link className="btn ghost" href="/rilievi-laser-scanner">Come lavoriamo</Link>
                <Link className="tl-link" href="/rilievi-laser-scanner#esplora" prefetch={false}>Esplora una sezione</Link>
              </div>
            </div>
            <ScanViewer compatto />
          </div>
        </div>
      </section>

      <section className="band" id="studio">
        <div className="wrap">
          <div className="sh">
            <p className="lab">05 / Lo Studio</p>
            <div><h2>Persone reali, <em>responsabilità chiare</em>.</h2></div>
          </div>
          <div className="sd">
            <figure className="rv">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...resp("/img/marco.webp", "(max-width: 900px) min(420px, calc(100vw - 40px)), 30vw")} alt="Geom. Marco Lombardo" width={800} height={1000} loading="lazy" />
              <figcaption><b>Geom. Marco Lombardo</b>Titolare · Albo dei Geometri di Como n. 2793</figcaption>
            </figure>
            <div className="rv">
              <p className="quote">«Ogni immobile porta con sé vincoli, opportunità e decisioni. Il nostro lavoro è renderle chiare, una alla volta.»</p>
              <p>Marco Lombardo è abilitato dal 2008 e nel 2014 fonda lo Studio a Locate Varesino, in provincia di Como. Lo Studio segue privati, imprese e investitori: le pratiche e le analisi documentali si gestiscono anche a distanza, sopralluoghi e rilievi si programmano sul posto.</p>
              <ul className="team2">
                <li><b>Geom. Marco Lombardo</b><span>Titolare · progettazione, direzione lavori, sicurezza CSP/CSE, due diligence, rilievi</span></li>
                <li><b>Geom. Jessica Lombardo</b><span>Dal 2017 · pratiche edilizie, catasto DOCFA e PREGEO, successioni, computi</span></li>
                <li><b>Collaboratori interni ed esterni</b><span>Ciascuno per la propria specifica materia: strutture, impianti, energia</span></li>
              </ul>
              <Link className="tl-link" href="/studio">Storia, persone e metodo dello Studio</Link>
            </div>
          </div>
        </div>
      </section>

      <ContactBand title="Raccontaci il tuo immobile." />
    </>
  );
}
