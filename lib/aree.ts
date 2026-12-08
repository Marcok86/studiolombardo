// I servizi raggruppati in quattro discipline (schema concordato con Marco, dicembre 2026).
// `slugs` = tutte le schede della disciplina; `menu` = le voci mostrate nel menu a tendina.
export type Area = { id: string; title: string; motto: string; text: string; slugs: string[]; menu: string[]; img: string; alt: string };

export const AREE: Area[] = [
  {
    id: "progettazione",
    img: "/img/lavori/tvs-02-m.webp",
    alt: "Render di progetto di una villa in pietra a Tradate",
    title: "Progettazione e sviluppo",
    motto: "Dall'idea al progetto realizzabile.",
    text: "Ristrutturazioni, nuove costruzioni e ampliamenti: progetto architettonico verificato sulle norme, spazi interni, modelli 3D e render, operazioni per imprese.",
    slugs: ["progettazione-architettonica", "ristrutturare-casa", "costruire-casa", "modellazione-3d-rendering", "progetto-distribuzione-appartamento", "sviluppo-immobiliare-imprese"],
    menu: ["progettazione-architettonica", "ristrutturare-casa", "costruire-casa", "modellazione-3d-rendering", "sviluppo-immobiliare-imprese"]
  },
  {
    id: "rilievi",
    img: "/img/ctx/rilievo-slam-m.webp",
    alt: "Rilievo con laser scanner SLAM palmare",
    title: "Rilievi e tecnologie digitali",
    motto: "Misure affidabili, prima di ogni scelta.",
    text: "Laser scanner 3D SLAM, GNSS RTK e stazione totale: nuvole di punti, restituzioni CAD, piani quotati, tracciamenti, frazionamenti e confini.",
    slugs: ["rilievi-laser-scanner", "rilievo-topografico-gnss", "catasto-frazionamenti-accatastamenti"],
    menu: ["rilievi-laser-scanner", "rilievo-topografico-gnss", "catasto-frazionamenti-accatastamenti"]
  },
  {
    id: "immobili",
    img: "/img/ctx/documenti-m.webp",
    alt: "Pratiche edilizie d'archivio e planimetrie",
    title: "Immobili e conformità",
    motto: "Conoscere un immobile prima di comprarlo, venderlo o trasformarlo.",
    text: "Stato legittimo, sanatorie, pratiche edilizie e catastali, vincoli paesaggistici e PGT, due diligence, perizie e successioni.",
    slugs: ["verifica-conformita-immobile", "sanatoria-edilizia", "pratiche-edilizie-catastali", "autorizzazione-paesaggistica", "urbanistica-pgt", "due-diligence-immobiliare", "perizie-stime-immobiliari", "successione-immobili"],
    menu: ["verifica-conformita-immobile", "sanatoria-edilizia", "pratiche-edilizie-catastali", "due-diligence-immobiliare", "perizie-stime-immobiliari"]
  },
  {
    id: "cantiere",
    img: "/img/ctx/sicurezza-cantiere-m.webp",
    alt: "Cantiere residenziale con ponteggi",
    title: "Gestione degli interventi",
    motto: "Tempi, costi e qualità sotto controllo.",
    text: "Direzione lavori, coordinamento della sicurezza, computi, capitolati e appalti, controllo dei costi, energia e certificazioni.",
    slugs: ["direzione-lavori", "coordinamento-sicurezza-cantieri", "computo-metrico-contabilita-lavori", "stima-costi-ristrutturazione", "efficienza-energetica-ape"],
    menu: ["direzione-lavori", "coordinamento-sicurezza-cantieri", "computo-metrico-contabilita-lavori", "efficienza-energetica-ape"]
  }
];
