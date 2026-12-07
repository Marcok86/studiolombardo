const SERV = ["Progettazione edilizia", "CILA, SCIA e permessi", "Sanatorie e stato legittimo", "Direzione lavori", "Sicurezza CSP e CSE", "Catasto DOCFA e PREGEO", "Successioni e volture", "Due diligence", "Computi metrici", "Rilievi laser SLAM", "Topografia GNSS RTK", "Perizie e stime"];

export default function Manifesto() {
  return (
    <section className="band" aria-label="Il nostro approccio">
      <div className="wrap">
        <p className="mani rv">Un immobile non è mai solo un progetto. È un <em>rilievo</em> fatto bene, una <em>pratica</em> depositata nel modo giusto, un <em>cantiere</em> in ordine e una firma che se ne assume la responsabilità. Con un solo referente.</p>
        <ul className="chips-row rv" aria-label="Servizi">
          {SERV.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
