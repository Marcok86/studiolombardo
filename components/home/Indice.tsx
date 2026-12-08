import Link from "next/link";
import { AREE } from "@/lib/aree";
import { findService } from "@/lib/pages";

// I servizi come indice editoriale: quattro discipline numerate con le loro schede.
// In home le voci principali, su /servizi l'elenco completo con la promessa di ciascuna scheda.
export default function Indice({ full = false }: { full?: boolean }) {
  return (
    <ol className="idx">
      {AREE.map((a, i) => (
        <li key={a.id} id={full ? a.id : undefined} className="rv">
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          <div>
            {full ? <h2 className="it">{a.title}</h2> : <h3 className="it"><Link href={`/servizi#${a.id}`}>{a.title}</Link></h3>}
            <em className="motto">{a.motto}</em>
          </div>
          <p>{a.text}</p>
          <ul>
            {(full ? a.slugs : a.menu).map((sl) => {
              const s = findService(sl)!;
              return (
                <li key={sl}>
                  <Link href={`/${sl}`}>{s.label}</Link>
                  {full && <small>{s.promise}</small>}
                </li>
              );
            })}
            {!full && a.slugs.length > a.menu.length && <li><Link className="idx-more" href={`/servizi#${a.id}`}>Tutti i {a.slugs.length} servizi</Link></li>}
          </ul>
        </li>
      ))}
    </ol>
  );
}
