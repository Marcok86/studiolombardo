import Link from "next/link";
import { METODO } from "@/lib/metodo";

// Il metodo in otto passaggi, versione breve per la home. Il dettaglio è su /metodo.
export default function Metodo() {
  return (
    <section className="band alt" id="metodo" aria-label="Il metodo">
      <div className="wrap">
        <div className="sh">
          <p className="lab">03 — Metodo</p>
          <div>
            <h2>Un unico partner, <em>dall&apos;analisi alla consegna</em>.</h2>
            <p>Otto passaggi, gli stessi dei nostri preventivi d&apos;incarico. Puoi affidarci l&apos;intero percorso o solo le fasi che ti servono: ognuna ha un risultato preciso.</p>
          </div>
        </div>
        <ol className="mt">
          {METODO.map((p, j) => (
            <li className="rv" key={p.id} style={{ transitionDelay: `${(j % 4) * 80}ms` }}>
              <span className="n">{String(j + 1).padStart(2, "0")}</span>
              <h3><Link href={`/metodo#${p.id}`}>{p.t}</Link></h3>
              <p>{p.short}</p>
            </li>
          ))}
        </ol>
        <div className="more"><Link className="tl-link" href="/metodo">Il metodo nel dettaglio</Link></div>
      </div>
    </section>
  );
}
