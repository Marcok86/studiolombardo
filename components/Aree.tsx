import Link from "next/link";
import { AREE } from "@/lib/aree";
import { findService } from "@/lib/pages";
import { Ico } from "./Ico";

// Le sei aree di servizio, ciascuna con le sue schede. Usata in home e nella pagina /servizi.
export default function Aree({ full = false }: { full?: boolean }) {
  return (
    <div className={`aree${full ? " full" : ""}`}>
      {AREE.map((a, i) => (
        <article className="sarea rv" id={a.id} key={a.id} data-tilt style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
          <div className="area-h">
            <span className="dest-ic"><Ico k={a.icon} /></span>
            <span className="area-n">{String(i + 1).padStart(2, "0")}</span>
          </div>
          {full ? <h2 className="sarea-t">{a.title}</h2> : <h3 className="sarea-t">{a.title}</h3>}
          <p>{a.text}</p>
          <ul>
            {a.slugs.map((sl) => {
              const s = findService(sl)!;
              return (
                <li key={sl}>
                  <Link href={`/${sl}`}>
                    <span><b>{s.label}</b>{full && <small>{s.promise}</small>}</span>
                    <Ico k="freccia" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </article>
      ))}
    </div>
  );
}
