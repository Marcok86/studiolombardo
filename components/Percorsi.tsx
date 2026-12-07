"use client";
import { useState, type KeyboardEvent } from "react";
import Link from "next/link";

const IC: Record<string, string> = {
  casa: '<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>',
  chiave: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
  lente: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6M7 10h6"/>',
  doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  gru: '<path d="M5 21V4h1l13 4H6M5 21h4M12 8v6M10 14h4"/>',
  scan: '<path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4"/><path d="M7 12h10"/>'
};
type P = { id: string; slug: string; ic: string; t: string; h: string; l: string; s: [string, string][]; d: string[] };
const PERCORSI: P[] = [
  { id: "compravendita", slug: "verifica-conformita-immobile", ic: "chiave", t: "Sto comprando o vendendo", h: "Scopri cosa c'è da sapere prima del rogito.", l: "Una difformità scoperta dopo il preliminare costa tempo e soldi. Confrontiamo stato di fatto, titoli edilizi e catasto e ti diciamo se l'immobile è regolare, cosa serve per sistemarlo e quanto costerebbe.", s: [["Raccolta documenti", "visure, planimetrie, atti e annuncio"], ["Accesso agli atti in Comune", "ricostruzione dei titoli edilizi"], ["Verifica in sopralluogo", "misure e confronto con gli elaborati"], ["Relazione e stima", "criticità, soluzioni, costi da mettere in trattativa"]], d: ["Indirizzo o annuncio", "Visura e planimetria", "Bozza di preliminare, se c'è"] },
  { id: "sanatoria", slug: "sanatoria-edilizia", ic: "lente", t: "Ho una difformità da sanare", h: "Prima capiamo cosa è legittimo, poi la strada.", l: "Alcune difformità rientrano nelle tolleranze, altre si regolarizzano con una pratica, altre vanno rimosse. Ricostruiamo lo stato legittimo e ti proponiamo la procedura percorribile, anche alla luce delle novità del Salva Casa.", s: [["Ricostruzione dello stato legittimo", "titoli, atti e planimetrie storiche"], ["Classificazione delle difformità", "tolleranze, opere sanabili, opere da rimuovere"], ["Pratica di regolarizzazione", "procedura, elaborati, calcolo di sanzioni e oneri"], ["Allineamento del catasto", "DOCFA e planimetrie aggiornate"]], d: ["Atto di provenienza", "Titoli edilizi noti", "Planimetria catastale", "Foto degli ambienti"] },
  { id: "ristrutturare", slug: "ristrutturare-casa", ic: "casa", t: "Devo ristrutturare o costruire", h: "Dal progetto alle chiavi, con un solo referente.", l: "Prima di disegnare verifichiamo cosa è legittimo e cosa permette il piano del tuo Comune. Poi scegliamo il titolo edilizio giusto: CILA per le opere interne, SCIA o permesso di costruire quando cambiano strutture, prospetti o volumi.", s: [["Sopralluogo e stato legittimo", "accesso agli atti, confronto tra titoli, catasto e realtà"], ["Progetto e titolo edilizio", "tavole, relazioni, deposito al Comune"], ["Direzione lavori e sicurezza", "controlli in cantiere, contabilità, CSP e CSE"], ["Chiusura", "fine lavori, aggiornamento catastale, agibilità"]], d: ["Atto di provenienza", "Planimetria catastale", "Titoli edilizi precedenti, se li hai", "Foto dello stato attuale"] },
  { id: "successione", slug: "successione-immobili", ic: "doc", t: "Ho ereditato un immobile", h: "Successione e catasto, anche a distanza.", l: "La dichiarazione di successione va presentata entro 12 mesi dall'apertura della successione. La gestiamo per via telematica, curiamo le volture e verifichiamo che gli immobili ereditati siano in regola con il catasto.", s: [["Raccolta dei documenti degli eredi", "anche via email o videochiamata"], ["Dichiarazione di successione", "invio telematico all'Agenzia delle Entrate"], ["Volture catastali", "intestazione agli eredi"], ["Verifica di conformità catastale", "ed eventuale aggiornamento delle planimetrie"]], d: ["Certificato di morte", "Documenti degli eredi", "Visure degli immobili", "Testamento, se presente"] },
  { id: "impresa", slug: "due-diligence-immobiliare", ic: "gru", t: "Sono un'impresa o un investitore", h: "Numeri chiari prima di decidere, controllo durante il cantiere.", l: "Due diligence tecnica, computi metrici estimativi, contabilità lavori e coordinamento della sicurezza. Ti diamo i costi reali dell'operazione e un cantiere in regola.", s: [["Due diligence tecnico-urbanistica", "fattibilità, vincoli, rischi"], ["Computo metrico e quadro economico", "budget realistico, confronto offerte"], ["Coordinamento sicurezza", "PSC, verifiche POS, verbali CSE"], ["Contabilità e SAL", "avanzamento, varianti, chiusura"]], d: ["Documenti dell'immobile o del lotto", "Obiettivo dell'operazione", "Eventuali progetti esistenti"] },
  { id: "rilievo", slug: "rilievi-laser-scanner", ic: "scan", t: "Mi serve un rilievo", h: "Una base metrica affidabile su cui progettare.", l: "Rileviamo edifici esistenti con scanner laser SLAM e terreni con GNSS RTK. Consegniamo nuvola di punti ed elaborati CAD al livello di dettaglio concordato, anche per altri studi tecnici e imprese.", s: [["Sopralluogo e pianificazione", "sistema di riferimento e punti di controllo"], ["Acquisizione SLAM e GNSS", "scansione in movimento, inquadramento RTK"], ["Controllo ed elaborazione", "pulizia, registrazione, verifica"], ["Restituzione", "nuvola .LAS o .E57, piante, sezioni, prospetti DWG"]], d: ["Indirizzo e accessibilità", "Scopo del rilievo", "Elaborati richiesti"] }
];

export default function Percorsi() {
  const [sel, setSel] = useState(0);
  const p = PERCORSI[sel];
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    let n = sel;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (sel + 1) % PERCORSI.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (sel + PERCORSI.length - 1) % PERCORSI.length;
    if (n !== sel) { e.preventDefault(); setSel(n); (e.currentTarget.children[n] as HTMLElement).focus(); }
  };
  return (
    <section className="band" id="percorsi" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="ph">
          <div><p className="eyebrow">Percorsi</p><h2>Di cosa <em>hai bisogno</em>?</h2></div>
          <p>Scegli la tua situazione: ti mostriamo il percorso tecnico che seguiremmo, i documenti utili per partire e cosa ottieni alla fine. Poi verifichiamo tutto sul tuo immobile.</p>
        </div>
        <div className="tool">
          <div className="tabs" role="tablist" aria-label="Situazioni" onKeyDown={key}>
            {PERCORSI.map((x, i) => (
              <button key={x.id} role="tab" aria-selected={i === sel} aria-controls="panel" tabIndex={i === sel ? 0 : -1} onClick={() => setSel(i)}>
                <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: IC[x.ic] }} />
                {x.t}
              </button>
            ))}
          </div>
          <div className="panel" role="tabpanel" id="panel" aria-live="polite" key={p.id}>
            <h3>{p.h}</h3>
            <p className="lead">{p.l}</p>
            <ol className="route">
              {p.s.map((s, k) => (
                <li key={s[0]} style={{ animationDelay: `${k * 80}ms` }}><b>{s[0]}</b><span>{s[1]}</span></li>
              ))}
            </ol>
            <div className="docs"><strong>Per partire:</strong>{p.d.map((d) => <span key={d}>{d}</span>)}</div>
            <div className="cta">
              <a className="btn" href="#contatti" data-need={p.id}>Parti da qui →</a>
              <Link className="btn ghost" href={`/${p.slug}`}>Approfondisci</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
