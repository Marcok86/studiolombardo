// Le 14 schede servizio raggruppate in 6 aree, come indicato nel brief strategico (sez. 07):
// per bisogni e momenti del progetto, non come catalogo indifferenziato.
export type Area = { id: string; icon: string; title: string; text: string; slugs: string[] };

export const AREE: Area[] = [
  {
    id: "progettazione",
    icon: "pianta",
    title: "Progettazione e ristrutturazioni",
    text: "Dalla fattibilità al progetto: ristrutturazioni, nuove costruzioni, ampliamenti e nuova distribuzione degli spazi.",
    slugs: ["ristrutturare-casa", "costruire-casa", "progetto-distribuzione-appartamento"]
  },
  {
    id: "pratiche",
    icon: "doc",
    title: "Pratiche, conformità e sanatorie",
    text: "Stato legittimo, verifiche prima del rogito, regolarizzazione delle difformità e titoli edilizi.",
    slugs: ["verifica-conformita-immobile", "sanatoria-edilizia"]
  },
  {
    id: "cantiere",
    icon: "casco",
    title: "Cantiere, sicurezza e costi",
    text: "Direzione lavori, coordinamento della sicurezza CSP/CSE, computi, quadri economici e contabilità.",
    slugs: ["direzione-lavori-sicurezza-cantieri", "computo-metrico-contabilita-lavori", "stima-costi-ristrutturazione"]
  },
  {
    id: "rilievi",
    icon: "cubo",
    title: "Rilievi 3D e topografia",
    text: "Laser scanner SLAM e GNSS RTK: nuvole di punti, piante, sezioni, piani quotati e confini.",
    slugs: ["rilievi-laser-scanner", "rilievo-topografico-gnss"]
  },
  {
    id: "catasto",
    icon: "pin",
    title: "Catasto e successioni",
    text: "Accatastamenti DOCFA, frazionamenti e tipi mappali PREGEO, successioni e volture, anche a distanza.",
    slugs: ["catasto-frazionamenti-accatastamenti", "successione-immobili"]
  },
  {
    id: "consulenza",
    icon: "lente",
    title: "Consulenza immobiliare e stime",
    text: "Due diligence prima dell'acquisto, fattibilità per investitori, perizie e stime immobiliari.",
    slugs: ["due-diligence-immobiliare", "perizie-stime-immobiliari"]
  }
];
