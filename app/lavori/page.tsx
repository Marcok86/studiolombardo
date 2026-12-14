import type { Metadata } from "next";
import Link from "next/link";
import Galleria from "@/components/Galleria";
import ContactBand from "@/components/ContactBand";
import { PROGETTI } from "@/lib/progetti";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Progetti e interventi",
  description: "Nuove costruzioni, ville, recuperi di sottotetti e ristrutturazioni dello Studio Tecnico Lombardo: esigenza, ruolo dello Studio e render di progetto.",
  alternates: { canonical: "/lavori" }
};

export default function Lavori() {
  return (
    <>
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Progetti", "/lavori"]])} />
      <section className="subhero lv-hero">
        <div className="wrap" style={{ display: "block" }}>
          <h1>Progetti <em>e interventi</em></h1>
          <p className="lead" style={{ maxWidth: "48em" }}>Esplora i render e il lavoro dello Studio per ogni intervento tra Como e Varese.</p>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <Galleria progetti={PROGETTI} />
          <p className="case-note">Le immagini sono render di progetto elaborati dallo Studio. Indirizzi e committenti non sono pubblicati per riservatezza.</p>
          <div className="cta" style={{ marginTop: 28 }}>
            <a className="btn gold" href="#contatti">Descrivici il tuo intervento</a>
            <Link className="btn ghost" href="/servizi">I servizi</Link>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
