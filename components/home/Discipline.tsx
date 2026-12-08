import Link from "next/link";
import { AREE } from "@/lib/aree";
import { findService } from "@/lib/pages";
import { resp } from "@/lib/immagini";

// Le quattro discipline come schede: immagine, numero, titolo, frase e le voci principali.
export default function Discipline() {
  return (
    <div className="dsc">
      {AREE.map((a, i) => (
        <div key={a.id} className="rv" style={{ transitionDelay: `${i * 80}ms` }}>
          <figure className="im">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...resp(a.img, "(max-width: 600px) calc(100vw - 40px), (max-width: 1080px) 50vw, 25vw")} alt={a.alt} loading="lazy" width={1100} height={740} />
            {/* didascalia onesta (DESIGN.md): le immagini generate sono illustrative, i render sono dei progetti dello Studio */}
            <figcaption>{a.img.startsWith("/img/ctx/") ? "Immagine illustrativa" : "Render di progetto"}</figcaption>
          </figure>
          <div className="bd">
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <h3><Link href={`/servizi#${a.id}`}>{a.title}</Link></h3>
            <p>{a.motto}</p>
            <ul>
              {a.menu.map((sl) => <li key={sl}><Link href={`/${sl}`}>{findService(sl)!.label}</Link></li>)}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
