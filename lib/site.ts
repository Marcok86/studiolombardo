// Dati ufficiali dello Studio: unica fonte per header, footer, contatti e dati strutturati.
export const SITE = {
  name: "Studio Tecnico Lombardo",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.studiotecnicolombardo.com").replace(/\/$/, ""),
  owner: "Geom. Marco Lombardo",
  albo: "Albo Geometri della Provincia di Como n. 2793",
  piva: "03090650130",
  founded: 2014,
  licensed: 2008,
  phone: "0331 363564",
  phoneHref: "+390331363564",
  email: "info.studiotecnicolombardo@gmail.com",
  street: "Via S. Antonio 5",
  postalCode: "22070",
  city: "Locate Varesino",
  province: "CO",
  area: "Lombardia in presenza, tutta Italia per i servizi a distanza",
  description:
    "Geometri a Locate Varesino (CO) dal 2014: progettazione, pratiche e sanatorie, direzione lavori e sicurezza, catasto, rilievi laser SLAM e GNSS."
};

// Title per i motori di ricerca: il nome dello Studio si aggiunge solo se il totale resta entro 60 caratteri
// (Google mostra comunque il nome del sito sopra il risultato).
export const pageTitle = (t: string) => (t.length + SITE.name.length + 3 <= 60 ? `${t} · ${SITE.name}` : t);

// Dati strutturati del percorso di navigazione (BreadcrumbList), da [nome, percorso].
export const breadcrumbLd = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + path }))
});

export const NEEDS = [
  { id: "compravendita", label: "Comprare o vendere" },
  { id: "sanatoria", label: "Sanare una difformità" },
  { id: "ristrutturare", label: "Ristrutturare o costruire" },
  { id: "rilievo", label: "Rilievo 3D o topografico" },
  { id: "catasto", label: "Catasto e confini" },
  { id: "successione", label: "Successione" },
  { id: "perizia", label: "Perizia o stima" },
  { id: "impresa", label: "Impresa o investimento" },
  { id: "nonso", label: "Non so, aiutatemi a capire" }
] as const;

export type NeedId = (typeof NEEDS)[number]["id"];

// Versione dell'informativa privacy mostrata accanto al modulo: aggiornarla quando cambia il testo di /privacy.
export const PRIVACY_VERSION = "2026-12-10";

// Campi specifici per servizio, mostrati nel secondo passo del modulo e salvati in leads.dettagli.
export type DetailField = { key: string; label: string; options?: string[]; placeholder?: string };
export const TERRENO = "Terreno o lotto";
export const FATTIBILITA = "Studio di fattibilità del lotto";
export const NUOVA_COSTRUZIONE = "Nuova costruzione";
export const DETAIL_FIELDS: Partial<Record<NeedId, DetailField[]>> = {
  compravendita: [
    { key: "Ruolo", label: "Stai comprando o vendendo?", options: ["Compro", "Vendo", "Altro (agenzia, notaio, banca)"] },
    { key: "Scadenza", label: "Scadenza di preliminare o rogito, se c'è", placeholder: "Es. rogito a fine marzo" }
  ],
  sanatoria: [
    { key: "Difformità", label: "Che tipo di difformità, se la conosci", placeholder: "Es. veranda chiusa, sottotetto abitato" },
    { key: "Scadenza", label: "C'è una scadenza?", placeholder: "Es. vendita, richiesta del Comune" }
  ],
  ristrutturare: [
    { key: "Intervento", label: "Che cosa ti serve", options: ["Studio distributivo degli spazi", "Stima dei costi", "Progetto e pratiche", "Direzione lavori", FATTIBILITA, NUOVA_COSTRUZIONE, "Non so ancora"] },
    { key: "Superficie", label: "Superficie indicativa", placeholder: "Es. 85 mq" },
    { key: "Planimetria", label: "Hai una planimetria?", options: ["Sì", "No", "Non so"] }
  ],
  rilievo: [
    { key: "Oggetto", label: "Che cosa va rilevato", options: ["Interni di un appartamento o edificio", "Facciate o coperture", "Terreno o lotto", "Edificio intero", "Altro"] },
    { key: "Superficie", label: "Superficie o estensione indicativa", placeholder: "Es. 3 piani da 200 mq, lotto 2.000 mq" },
    { key: "Elaborati", label: "Che cosa ti serve ricevere", options: ["Piante e sezioni DWG/PDF", "Piano quotato o rilievo planoaltimetrico", "Nuvola di punti", "Tracciamento in cantiere", "Non so, consigliatemi"] }
  ],
  catasto: [
    { key: "Pratica", label: "Di che cosa si tratta", options: ["Frazionamento o tipo mappale", "Accatastamento o variazione (DOCFA)", "Confini da verificare", "Visure o planimetrie", "Non so"] }
  ],
  perizia: [
    { key: "Finalità", label: "A cosa serve la perizia", options: ["Valore di mercato dell'immobile", "Difetti, infiltrazioni o danni", "Causa o accordo tra le parti", "Banca o finanziamento", "Altro"] },
    { key: "Scadenza", label: "Entro quando ti serve", placeholder: "Es. udienza a febbraio" }
  ]
};
