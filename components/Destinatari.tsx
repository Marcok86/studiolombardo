import Link from "next/link";
import { Ico } from "./HomeHero";

// "A chi ci rivolgiamo": dal brief strategico e dal piano testi in C:\CLAUDE.AI\SITO 2026.
const D: [string, string, string, string, string][] = [
  ["casa", "Privati e proprietari", "Ristrutturare, costruire, regolarizzare, vendere o ereditare: un unico referente tecnico per tutto l'iter, anche se l'immobile è in un'altra regione.", "Parlaci del tuo immobile", "/#percorsi"],
  ["casco", "Imprese e general contractor", "Coordinamento della sicurezza CSP/CSE, PSC, computi metrici e contabilità lavori, per concentrarti sul costruire.", "Supporto per la tua impresa", "/direzione-lavori-sicurezza-cantieri"],
  ["lente", "Investitori e società immobiliari", "Due diligence urbanistico-catastale, fattibilità e controllo dei costi prima dell'acquisto, ovunque si trovi l'immobile.", "Valuta un'operazione", "/due-diligence-immobiliare"],
  ["cubo", "Studi tecnici e progettisti", "Rilievi laser SLAM e GNSS RTK come base metrica per i tuoi progetti: nuvola di punti, piante, sezioni e prospetti in DWG.", "Parliamo del tuo rilievo", "/rilievi-laser-scanner"]
];

export default function Destinatari() {
  return (
    <section className="band dest" id="per-chi" aria-label="A chi ci rivolgiamo">
      <div className="wrap">
        <div className="ph">
          <div><p className="eyebrow">Per chi lavoriamo</p><h2>Una sola identità, <em>quattro ingressi</em>.</h2></div>
          <p>Ognuno arriva allo Studio con una domanda diversa. Scegli la tua e trovi subito servizi, metodo e prossimo passo.</p>
        </div>
        <div className="dest-grid">
          {D.map(([k, t, d, c, h], i) => (
            <Link className="dest-card rv" key={t} href={h} data-tilt style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="dest-ic"><Ico k={k} /></span>
              <b>{t}</b>
              <span className="dest-d">{d}</span>
              <span className="dest-c">{c} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
