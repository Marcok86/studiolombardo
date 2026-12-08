"use client";
import Link from "next/link";
import { useState } from "react";
import { METODO } from "@/lib/metodo";
import { resp } from "@/lib/immagini";
import { didascaliaImmagine } from "@/lib/immagini-editoriali";

// Il metodo in otto passaggi: passando su un passaggio cambia l'immagine e si apre la descrizione breve.
export default function Metodo() {
  const [a, setA] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]); // carichiamo solo le immagini dei passaggi già toccati
  const show = (k: number) => { setA(k); setSeen((v) => (v.includes(k) ? v : [...v, k])); };
  return (
    <section className="band" id="metodo" aria-label="Il metodo">
      <div className="wrap">
        <div className="sh">
          <p className="lab">03 / Metodo</p>
          <div>
            <h2>Otto passaggi, <em>nessuna sorpresa</em>.</h2>
            <p>Gli stessi dei nostri preventivi d&apos;incarico. Puoi affidarci l&apos;intero percorso o solo le fasi che ti servono: ognuna ha un risultato preciso.</p>
          </div>
        </div>
        <div className="mx">
          <figure className="mx-fig">
            {METODO.map((p, k) => seen.includes(k) && (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.id} {...resp(p.img.replace(".webp", "-m.webp"), "(max-width: 900px) calc(100vw - 40px), 48vw")} alt={p.alt} className={k === a ? "on" : ""} loading="lazy" aria-hidden={k !== a} />
            ))}
            <figcaption>{String(a + 1).padStart(2, "0")} · {METODO[a].t}</figcaption>
            <figcaption className="hint">{didascaliaImmagine(METODO[a].img)}</figcaption>
          </figure>
          <ol>
            {METODO.map((p, k) => (
              <li key={p.id} className={k === a ? "on" : ""}>
                <Link href={`/metodo#${p.id}`} onMouseEnter={() => show(k)} onFocus={() => show(k)}>
                  <b>{String(k + 1).padStart(2, "0")}</b>
                  <h3>{p.t}</h3>
                  <span>{p.short.split(",")[0].replace(/\.$/, "")}</span>
                  <p>{p.short}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div className="more"><Link className="tl-link" href="/metodo">Il metodo nel dettaglio</Link></div>
      </div>
    </section>
  );
}
