import { Ico } from "./Ico";

// Manifesto e i quattro pilastri dello Studio (brief strategico, sez. 06 "Valore").
const PIL: [string, string, string][] = [
  ["pianta", "Progettazione", "Soluzioni che tengono insieme regole, costi ed esecuzione, non solo l'aspetto."],
  ["casco", "Gestione dei lavori", "Direzione lavori, sicurezza e contabilità: un cantiere controllato e documentato."],
  ["doc", "Conformità documentale", "Titoli, catasto e stato reale allineati, prima che diventino un problema."],
  ["cubo", "Rilievo e dato digitale", "Laser SLAM e GNSS RTK: misure affidabili su cui progettare e decidere."]
];

export default function Manifesto() {
  return (
    <section className="band" aria-label="Il nostro approccio">
      <div className="wrap">
        <p className="mani rv">Un immobile non è mai solo un progetto. È un <em>rilievo</em> fatto bene, una <em>pratica</em> depositata nel modo giusto, un <em>cantiere</em> in ordine e una firma che se ne assume la responsabilità.</p>
        <div className="pil">
          {PIL.map(([k, t, d], i) => (
            <div className="pil-i rv" key={t} style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="pil-n">{String(i + 1).padStart(2, "0")}</span>
              <Ico k={k} />
              <b>{t}</b>
              <span>{d}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
