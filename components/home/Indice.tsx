import Link from "next/link";
import { AREE } from "@/lib/aree";
import { findService } from "@/lib/pages";

// I servizi come indice editoriale: sei ambiti numerati, una riga ciascuno, con le schede di dettaglio.
export default function Indice({ full = false }: { full?: boolean }) {
  return (
    <ol className="idx">
      {AREE.map((a, i) => (
        <li key={a.id} id={full ? a.id : undefined} className="rv">
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          {full ? <h2 className="it">{a.title}</h2> : <h3 className="it"><Link href={`/servizi#${a.id}`}>{a.title}</Link></h3>}
          <p>{a.text}</p>
          <ul>
            {a.slugs.map((sl) => {
              const s = findService(sl)!;
              return (
                <li key={sl}>
                  <Link href={`/${sl}`}>{s.label}</Link>
                  {full && <small>{s.promise}</small>}
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ol>
  );
}
