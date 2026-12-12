import Link from "next/link";
import { PROGETTI } from "@/lib/progetti";
import AnteprimaFoto from "./AnteprimaFoto";

// Sei progetti in una composizione asimmetrica, didascalie sobrie.
const SCELTI: [string, string, string][] = [
  ["villa-tradate", "tvs-02", "p1"],
  ["sottotetto-azzate", "azz-04", "p2"],
  ["appartamento-gallarate", "gal-01", "p3"],
  ["bifamiliare-vendita", "bv-01", "p4"],
  ["complesso-tradate", "tcr-24", "p1"],
  ["bifamiliare-locate", "bp-01", "p2"]
];

export default function ProgettiHome() {
  return (
    <div className="pg">
      {SCELTI.map(([id, img, cls]) => {
        const p = PROGETTI.find((x) => x.id === id)!;
        return (
          <Link key={id} href={`/lavori/${id}`} className={`${cls} rv`}>
            <div className="im">
              <AnteprimaFoto src={`/img/lavori/${img}-m.webp`} sizes="(max-width: 800px) calc(100vw - 40px), 58vw" alt={`Render di progetto: ${p.titolo}, ${p.luogo}`} />
            </div>
            <div className="c"><b>{p.titolo}</b><span>{p.luogo}<br />{p.tipo}</span></div>
          </Link>
        );
      })}
    </div>
  );
}
