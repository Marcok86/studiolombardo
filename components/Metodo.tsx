const PH = [
  ["Ascolto e rilievo", "Partiamo dall'immobile com'è davvero: sopralluogo, documenti, accesso agli atti e, quando serve, rilievo laser SLAM e GNSS."],
  ["Progetto", "Disegniamo la soluzione dentro le regole: piano del Comune, vincoli, strutture, costi. Ti diciamo prima cosa è possibile e cosa no."],
  ["Pratiche", "Scegliamo il titolo edilizio giusto e lo depositiamo noi. Con Comune, Catasto ed enti dialoghiamo direttamente."],
  ["Cantiere e consegna", "Direzione lavori, sicurezza, contabilità. Poi fine lavori, catasto aggiornato e agibilità: un immobile in regola, documentato."]
];

export default function Metodo() {
  return (
    <section className="band alt" id="metodo" aria-label="Il metodo">
      <div className="wrap">
        <div className="sh">
          <p className="lab">03 — Metodo</p>
          <div>
            <h2>Quattro passaggi, <em>un solo referente</em>.</h2>
            <p>Dal primo sopralluogo alla consegna seguiamo ogni fase noi, così niente si perde tra un professionista e l&apos;altro.</p>
          </div>
        </div>
        <div className="mt">
          {PH.map((p, j) => (
            <div className="rv" key={p[0]} style={{ transitionDelay: `${j * 90}ms` }}>
              <span className="n">0{j + 1}</span>
              <h3>{p[0]}</h3>
              <p>{p[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
