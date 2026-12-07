import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy e cookie", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <>
      <section className="subhero" style={{ paddingBottom: 56 }}>
        <div className="wrap" style={{ display: "block" }}><h1>Informativa privacy e cookie</h1></div>
      </section>
      <section className="band">
        <div className="wrap legal-text">
          <p><b>Bozza da completare e verificare prima della pubblicazione.</b></p>
          <h2>Titolare del trattamento</h2>
          <p>{SITE.owner}, {SITE.name}, {SITE.street}, {SITE.postalCode} {SITE.city} ({SITE.province}), P.IVA {SITE.piva}. Email: {SITE.email}.</p>
          <h2>Dati raccolti con il modulo di contatto</h2>
          <p>Nome, recapiti, comune e tipo di immobile, descrizione della richiesta, pagina del sito da cui è partita. Sono usati solo per rispondere alla richiesta e, se nasce un incarico, per gestirlo. Base giuridica: misure precontrattuali richieste dall&apos;interessato (art. 6.1.b GDPR).</p>
          <h2>Conservazione e destinatari</h2>
          <p>I dati sono conservati nel sistema gestionale dello Studio su infrastruttura cloud in Unione Europea (Supabase, regione Francoforte) e trattati dal personale dello Studio. Il sito è ospitato da Vercel Inc. Non sono ceduti a terzi per finalità commerciali.</p>
          <h2>Cookie</h2>
          <p>Il sito usa solo strumenti tecnici necessari al funzionamento. Non usa cookie di profilazione né strumenti di tracciamento pubblicitario.</p>
          <h2>Diritti</h2>
          <p>Puoi chiedere accesso, rettifica, cancellazione, limitazione e opposizione scrivendo a {SITE.email}, e proporre reclamo al Garante per la protezione dei dati personali.</p>
        </div>
      </section>
    </>
  );
}
