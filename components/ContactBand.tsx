import Split from "./Split";
import ContactForm from "./ContactForm";
import { SITE, type NeedId } from "@/lib/site";

export default function ContactBand({ need, title = "Raccontaci il tuo immobile." }: { need?: NeedId; title?: string }) {
  return (
    <section className="band dark" id="contatti">
      <div className="wrap ct">
        <div className="info">
          <Split text={title} />
          <p>Tre passaggi, un minuto. Ti ricontattiamo con i passi da fare, i documenti utili e una proposta di incarico chiara.</p>
          <dl>
            <dt>Telefono</dt><dd><a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a></dd>
            <dt>Email</dt><dd><a href={`mailto:${SITE.email}`} style={{ overflowWrap: "anywhere" }}>{SITE.email}</a></dd>
            <dt>Sede</dt><dd>{SITE.street}, {SITE.postalCode} {SITE.city} ({SITE.province})</dd>
            <dt>Operatività</dt><dd>{SITE.area}</dd>
          </dl>
        </div>
        <ContactForm defaultNeed={need} />
      </div>
    </section>
  );
}
