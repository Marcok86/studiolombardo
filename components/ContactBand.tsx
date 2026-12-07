import ContactForm from "./ContactForm";
import { SITE, type NeedId } from "@/lib/site";

export default function ContactBand({ need, title = "Raccontaci il tuo immobile." }: { need?: NeedId; title?: string }) {
  return (
    <section className="band" id="contatti">
      <div className="wrap">
        <div className="cbox">
          <div className="info">
            <p className="eyebrow" style={{ color: "#9FD8C4" }}>Contatti</p>
            <h2>{title}</h2>
            <p>Tre passaggi, un minuto. Ti ricontattiamo con i passi da fare, i documenti utili e una proposta di incarico chiara.</p>
            <dl>
              <dt>Telefono</dt><dd><a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a></dd>
              <dt>Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email.split("@")[0]}<wbr />@{SITE.email.split("@")[1]}</a></dd>
              <dt>Sede</dt><dd>{SITE.street}, {SITE.postalCode} {SITE.city} ({SITE.province})</dd>
              <dt>Operatività</dt><dd>{SITE.area}</dd>
            </dl>
          </div>
          <div className="side">
            <ContactForm defaultNeed={need} />
          </div>
        </div>
      </div>
    </section>
  );
}
