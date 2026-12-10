import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Informativa privacy e cookie",
  description: "Come lo Studio Tecnico Lombardo tratta i dati del modulo di contatto e gestisce i cookie e le statistiche del sito.",
  alternates: { canonical: "/privacy" }
};

const UPDATED = "10 dicembre 2026";

export default function Privacy() {
  return (
    <>
      <section className="subhero" style={{ paddingBottom: 56 }}>
        <div className="wrap" style={{ display: "block" }}><h1>Informativa privacy e cookie</h1></div>
      </section>
      <section className="band">
        <div className="wrap legal-text">
          <p>Questa informativa è resa ai sensi degli artt. 13 e 14 del Regolamento (UE) 2016/679 (&quot;GDPR&quot;) e del D.Lgs. 196/2003, come modificato dal D.Lgs. 101/2018. Riguarda i dati trattati attraverso il sito {SITE.url.replace("https://", "")} e, in particolare, quelli inviati con il modulo di contatto.</p>

          <h2>1. Titolare del trattamento</h2>
          <p>{SITE.owner}, titolare dello {SITE.name}, {SITE.street}, {SITE.postalCode} {SITE.city} ({SITE.province}), P.IVA {SITE.piva}.<br />Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · Telefono: <a href={`tel:${SITE.phoneHref}`}>{SITE.phone}</a></p>
          <p>Lo Studio non ha nominato un Responsabile della protezione dei dati (DPO), non essendo obbligato ai sensi dell&apos;art. 37 GDPR.</p>

          <h2>2. Quali dati trattiamo</h2>
          <p><b>Dati che ci fornisci con il modulo di contatto:</b> il servizio di interesse, il comune e il tipo di immobile, la descrizione della tua richiesta, nome, numero di telefono e/o indirizzo email, l&apos;eventuale preferenza per una videochiamata.</p>
          <p><b>Dati raccolti automaticamente con l&apos;invio del modulo:</b> la pagina del sito da cui è partita la richiesta, il sito di provenienza (referrer), gli eventuali parametri di campagna presenti nell&apos;indirizzo (utm), il tipo di browser e la data e l&apos;ora di invio. Ci servono a capire come le persone arrivano allo Studio, non a profilarti.</p>
          <p><b>Dati di navigazione:</b> come ogni sito web, l&apos;infrastruttura che lo ospita registra in modo automatico dati tecnici (indirizzo IP, data e ora, pagina richiesta, esito della richiesta) necessari al funzionamento e alla sicurezza. L&apos;indirizzo IP è usato anche, solo per pochi minuti, per limitare gli invii ripetuti del modulo da parte di sistemi automatici.</p>
          <p>Se acconsenti alle statistiche, Google Analytics raccoglie le pagine visitate, la provenienza delle visite, informazioni sul browser e sul dispositivo, identificatori dei cookie e gli eventi relativi ai clic sul telefono e agli invii riusciti. I dati che scrivi nel modulo restano separati dalle statistiche.</p>
          <p>Ti chiediamo di non inserire nella descrizione dati particolari (ad esempio dati sulla salute) che non siano strettamente necessari alla richiesta.</p>

          <h2>3. Perché li trattiamo e su quale base</h2>
          <ul>
            <li><b>Rispondere alla tua richiesta</b>, ricontattarti, preparare un preventivo e, se ci affidi l&apos;incarico, svolgerlo. Base giuridica: esecuzione di misure precontrattuali e del contratto richiesti da te (art. 6.1.b GDPR).</li>
            <li><b>Adempiere agli obblighi di legge</b> collegati all&apos;incarico, ad esempio fiscali, contabili e deontologici. Base giuridica: obbligo legale (art. 6.1.c GDPR).</li>
            <li><b>Proteggere il sito</b> da abusi e invii automatici e tutelare i diritti dello Studio. Base giuridica: legittimo interesse del titolare (art. 6.1.f GDPR).</li>
            <li><b>Misurare l&apos;uso del sito</b> e capire quali pagine portano a richieste di contatto. La base giuridica è il tuo consenso (art. 6.1.a GDPR), che puoi revocare in ogni momento.</li>
          </ul>
          <p>Non usiamo i tuoi dati per newsletter, marketing o comunicazioni commerciali e non li sottoponiamo a decisioni automatizzate o profilazione.</p>

          <h2>4. Il conferimento è obbligatorio?</h2>
          <p>Nome, comune e almeno un recapito (telefono o email) sono necessari per poterti ricontattare: senza, non possiamo dare seguito alla richiesta. Gli altri campi sono facoltativi.</p>

          <h2>5. Per quanto tempo li conserviamo</h2>
          <ul>
            <li>Richieste che non diventano un incarico: fino a 24 mesi dall&apos;ultimo contatto, poi vengono cancellate.</li>
            <li>Richieste che diventano un incarico: per la durata dell&apos;incarico e, successivamente, per 10 anni, come previsto dagli obblighi civilistici e fiscali di conservazione.</li>
            <li>Dati tecnici di navigazione: per il periodo previsto dal fornitore dell&apos;infrastruttura, di norma pochi giorni.</li>
            <li>Google Analytics conserva i dati dettagliati di utenti ed eventi per due mesi. I report aggregati possono restare disponibili più a lungo.</li>
          </ul>

          <h2>6. Chi può vederli</h2>
          <p>I dati sono trattati dal titolare e dai collaboratori dello Studio autorizzati e istruiti. Sono inoltre trattati, per conto dello Studio e in qualità di responsabili del trattamento (art. 28 GDPR), dai fornitori dei servizi tecnici:</p>
          <ul>
            <li><b>Vercel Inc.</b>, che ospita il sito ed elabora le richieste;</li>
            <li><b>Supabase Inc.</b>, che fornisce l&apos;archivio in cui vengono salvate le richieste, su server situati nell&apos;Unione Europea (Francoforte, Germania);</li>
            <li><b>Google</b>, per il servizio di posta elettronica, se ci scrivi via email o se ti rispondiamo via email, e <b>Google Ireland Limited</b> per Google Analytics, se acconsenti alle statistiche.</li>
          </ul>
          <p>Se la tua pratica lo richiede, e solo nella misura necessaria, i dati possono essere comunicati a professionisti che collaborano con lo Studio (ad esempio strutturisti o termotecnici), a enti pubblici (Comuni, Agenzia delle Entrate - Territorio) e a soggetti a cui la comunicazione è dovuta per legge. I dati non sono venduti né ceduti a terzi per finalità commerciali e non sono diffusi.</p>

          <h2>7. Trasferimenti fuori dall&apos;Unione Europea</h2>
          <p>Alcuni fornitori indicati sopra hanno sede negli Stati Uniti e possono accedere ai dati o trattarli fuori dall&apos;Unione Europea. In questi casi il trasferimento avviene sulla base delle garanzie previste dagli artt. 45 e 46 GDPR: la decisione di adeguatezza della Commissione europea per le società aderenti all&apos;EU-U.S. Data Privacy Framework, oppure le clausole contrattuali standard approvate dalla Commissione.</p>

          <h2>8. I tuoi diritti</h2>
          <p>In qualsiasi momento puoi chiedere l&apos;accesso ai tuoi dati, la loro rettifica o cancellazione, la limitazione del trattamento, la portabilità e opporti al trattamento basato sul legittimo interesse (artt. 15-22 GDPR). Per farlo scrivi a <a href={`mailto:${SITE.email}`}>{SITE.email}</a>: ti rispondiamo entro un mese.</p>
          <p>Se ritieni che il trattamento violi la normativa, puoi proporre reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">www.garanteprivacy.it</a>).</p>

          <h2 id="cookie">9. Cookie e strumenti simili</h2>
          <p><b>Strumenti tecnici.</b> La memoria di sessione del browser (sessionStorage) ricorda se hai già visto l&apos;animazione di apertura fino alla chiusura della scheda. La memoria locale (localStorage) conserva la scelta sulle statistiche nel tuo browser fino a quando la cambi o cancelli i dati del sito.</p>
          <p><b>Cookie statistici facoltativi.</b> Con il tuo consenso Google Analytics usa i cookie <code>_ga</code> e <code>_ga_*</code> per distinguere browser e sessioni. I cookie durano fino a 180 giorni. Lo Studio usa le statistiche per analizzare la navigazione e le richieste di contatto. <a href="https://policies.google.com/technologies/partner-sites?hl=it">Come Google tratta i dati quando usi un sito che utilizza i suoi servizi</a>.</p>
          <p>Puoi rivedere la tua scelta in qualsiasi momento da <b>Preferenze cookie</b> in fondo a ogni pagina. Se selezioni <b>Solo necessari</b>, il sito interrompe la raccolta per Google Analytics e rimuove i relativi cookie dal browser.</p>

          <h2>10. Modifiche</h2>
          <p>Questa informativa può essere aggiornata. La versione in vigore è sempre quella pubblicata in questa pagina.</p>
          <p><small>Ultimo aggiornamento: {UPDATED}</small></p>
        </div>
      </section>
    </>
  );
}
