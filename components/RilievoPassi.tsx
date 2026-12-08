import type { Passo } from "@/lib/rilievo";

// Il percorso del rilievo dalla misura in campo all'elaborato consegnato.
export default function RilievoPassi({ passi }: { passi: { validato: boolean; passi: Passo[] } }) {
  return (
    <section className="band alt" id="passaggi">
      <div className="wrap">
        {!passi.validato && <p className="bozza">Bozza da validare · visibile solo in anteprima</p>}
        <div className="sh">
          <p className="lab">Il rilievo in cinque passaggi</p>
          <div>
            <h2>Dalla misura in campo <em>all&apos;elaborato</em>.</h2>
            <p>Ogni passaggio produce qualcosa che puoi controllare: i dati grezzi, la nuvola di punti, le sezioni, i disegni CAD e l&apos;elaborato finale.</p>
          </div>
        </div>
        <ol className="passi">
          {passi.passi.map((p, i) => (
            <li key={p.t} className="rv">
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              <dl>
                <dt>Ottieni</dt><dd>{p.ottieni}</dd>
                <dt>Con</dt><dd>{p.strumento}</dd>
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
