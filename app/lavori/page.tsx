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
          <p className="eyebrow">Progetti e interventi</p>
          <h1>Dal disegno <em>al progetto reale</em>.</h1>
          <p className="lead" style={{ maxWidth: "40em" }}>Sei interventi tra nuove costruzioni, ville, recuperi e ristrutturazioni. Per ognuno: l&apos;esigenza di partenza, il ruolo dello Studio e le immagini di progetto. Passa sulle miniature, oppure apri la galleria.</p>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <Galleria progetti={PROGETTI} />
          <p className="case-note">Le immagini sono render di progetto elaborati dallo Studio, non fotografie dell&apos;opera finita. Indirizzi e committenti non sono pubblicati per riservatezza.</p>
          <div className="cta" style={{ marginTop: 28 }}>
            <a className="btn green" href="#contatti">Descrivici il tuo intervento</a>
            <Link className="btn ghost" href="/servizi">I servizi</Link>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
