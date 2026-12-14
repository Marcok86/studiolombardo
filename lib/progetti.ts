// Progetti dello Studio, dal materiale in C:\CLAUDE.AI\SITO 2026 (render di progetto, non fotografie a opera finita).
// Niente indirizzi civici: solo comune e provincia.
export type Progetto = {
  id: string;
  titolo: string;
  luogo: string;
  tipo: string;
  gruppo: "nuovo" | "recupero";
  esigenza: string;
  ruolo: string[];
  img: string[];
  servizi: string[]; // schede servizio collegate, dal ruolo dello Studio
  // Campi del masterplan (Fase 4) da compilare con i dati di Marco: finché mancano non compaiono.
  anno?: string;
  stato?: "In progetto" | "In corso" | "Realizzato";
  criticita?: string[];
  risultati?: string[];
};

export const PROGETTI: Progetto[] = [
  {
    id: "complesso-tradate",
    gruppo: "nuovo",
    titolo: "Nuovo complesso residenziale",
    luogo: "Tradate (VA)",
    tipo: "Nuova costruzione plurifamiliare",
    esigenza: "Un edificio di più unità con giardini privati, logge e spazi comuni curati, da presentare e vendere già in fase di progetto.",
    ruolo: ["Progetto architettonico", "Titolo edilizio", "Direzione lavori", "Render di esterni e interni"],
    img: ["tcr-24", "tcr-25", "tcr-26", "tcr-01", "tcr-05", "tcr-15", "tcr-21", "tcr-08"],
    servizi: ["progettazione-architettonica", "pratiche-edilizie-catastali", "direzione-lavori", "modellazione-3d-rendering"]
  },
  {
    id: "villa-tradate",
    gruppo: "nuovo",
    titolo: "Nuova villa singola",
    luogo: "Tradate (VA)",
    tipo: "Nuova costruzione unifamiliare",
    esigenza: "Una casa su un piano con pietra, legno e grandi aperture sul giardino, con zona giorno a doppia altezza.",
    ruolo: ["Progetto architettonico e d'interni", "Pratiche edilizie", "Render di progetto"],
    img: ["tvs-01", "tvs-02", "tvs-11", "tvs-12", "tvs-03", "tvs-15", "tvs-16", "tvs-20"],
    servizi: ["progettazione-architettonica", "pratiche-edilizie-catastali", "modellazione-3d-rendering"]
  },
  {
    id: "bifamiliare-locate",
    gruppo: "nuovo",
    titolo: "Villa bifamiliare",
    luogo: "Locate Varesino (CO)",
    tipo: "Progettazione e realizzazione",
    esigenza: "Due abitazioni affiancate con portici, verde verticale e accessi indipendenti, seguite dal progetto alla realizzazione.",
    ruolo: ["Progetto", "Titolo edilizio", "Gestione dell'intervento", "Render di progetto"],
    img: ["bp-01", "bp-03", "bp-06", "bp-02", "bp-07"],
    servizi: ["progettazione-architettonica", "pratiche-edilizie-catastali", "direzione-lavori", "modellazione-3d-rendering"]
  },
  {
    id: "bifamiliare-vendita",
    gruppo: "nuovo",
    titolo: "Bifamiliare con piscina",
    luogo: "Locate Varesino (CO)",
    tipo: "Realizzazione e vendita",
    esigenza: "Un intervento pensato per la vendita: le immagini di progetto mostrano agli acquirenti la casa prima che sia finita.",
    ruolo: ["Progetto", "Supporto alla realizzazione", "Render per la commercializzazione"],
    img: ["bv-01", "bv-02", "bv-03", "bv-04"],
    servizi: ["progettazione-architettonica", "sviluppo-immobiliare-imprese", "modellazione-3d-rendering"]
  },
  {
    id: "sottotetto-azzate",
    gruppo: "recupero",
    titolo: "Recupero del sottotetto",
    luogo: "Azzate (VA)",
    tipo: "Recupero ai fini abitativi",
    esigenza: "Trasformare un sottotetto in un appartamento luminoso, sfruttando lucernari, altezze e arredi su misura.",
    ruolo: ["Progetto di recupero", "Pratica edilizia", "Progetto e render d'interni"],
    img: ["azz-04", "azz-05", "azz-02", "azz-06", "azz-13", "azz-07"],
    servizi: ["progetto-distribuzione-appartamento", "pratiche-edilizie-catastali", "modellazione-3d-rendering"]
  },
  {
    id: "appartamento-gallarate",
    gruppo: "recupero",
    titolo: "Appartamento ripensato per una famiglia",
    luogo: "Gallarate (VA)",
    tipo: "Ristrutturazione interna",
    esigenza: "Riorganizzare gli spazi per una famiglia con figli: zona giorno aperta, camere su misura, bagni nuovi.",
    ruolo: ["Progetto d'interni", "CILA", "Render di progetto"],
    img: ["gal-01", "gal-02", "gal-06", "gal-10", "gal-08", "gal-11"],
    servizi: ["ristrutturare-casa", "progetto-distribuzione-appartamento", "pratiche-edilizie-catastali", "modellazione-3d-rendering"]
  }
];
