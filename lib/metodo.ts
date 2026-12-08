import { FOTO_RILIEVO_SLAM } from "./immagini-editoriali";

// Il metodo dello Studio in otto passaggi. Ricavato dalle quindici prestazioni del preventivo d'incarico
// per una ristrutturazione completa, raggruppate per momento del progetto.
export type Passo = {
  id: string;
  t: string;
  short: string; // riga breve per la home
  d: string;
  fasi: string[]; // prestazioni del preventivo comprese in questo passaggio
  ricevi: string[];
  img: string;
  alt: string;
  servizi: string[];
};

export const METODO: Passo[] = [
  {
    id: "analisi",
    t: "Analisi e conoscenza",
    short: "Ricerche documentali, accesso agli atti, visure e prima verifica.",
    d: "Prima di proporre qualsiasi soluzione ricostruiamo la storia amministrativa dell'immobile: titoli edilizi, progetti depositati, planimetrie e passaggi catastali. È il passaggio che evita le sorprese più costose.",
    fasi: ["Accesso agli atti in Comune", "Visure attuali e storiche, estratti di mappa, planimetrie", "Analisi comparativa dei documenti"],
    ricevi: ["Il fascicolo documentale dell'immobile", "Le prime criticità da approfondire"],
    img: "/img/ctx/documenti.webp",
    alt: "Pratiche edilizie d'archivio e planimetrie catastali sul tavolo dello Studio",
    servizi: ["verifica-conformita-immobile", "due-diligence-immobiliare"]
  },
  {
    id: "rilievo",
    t: "Rilievo digitale",
    short: "Laser scanner SLAM, GNSS RTK, nuvola di punti e restituzione CAD.",
    d: "Misuriamo l'immobile com'è davvero, con strumentazione di proprietà dello Studio: scanner laser palmare CHCNAV RS7 per gli edifici, ricevitore GNSS CHCNAV i89 per lotti e aree esterne. Dalla nuvola di punti ricaviamo i disegni su cui si lavora.",
    fasi: ["Rilievo laser scanner SLAM e misure dirette", "Inquadramento GNSS RTK sulla rete SPIN3", "Elaborazione della nuvola e restituzione in CAD"],
    ricevi: ["Piante, sezioni e prospetti quotati", "La nuvola di punti in formato aperto"],
    img: FOTO_RILIEVO_SLAM.src,
    alt: FOTO_RILIEVO_SLAM.alt,
    servizi: ["rilievi-laser-scanner", "rilievo-topografico-gnss"]
  },
  {
    id: "verifiche",
    t: "Verifiche tecniche",
    short: "Stato legittimo, conformità urbanistica e catastale, fattibilità.",
    d: "Mettiamo a confronto ciò che esiste con ciò che è stato autorizzato e accatastato. Ogni differenza viene classificata: tolleranza, difformità da regolarizzare, opera da rimuovere. E capiamo cosa permettono il piano del Comune e i vincoli.",
    fasi: ["Verifica dello stato legittimo (art. 9-bis D.P.R. 380/2001)", "Verifica della conformità catastale", "Tavole di raffronto tra stato di fatto, progetti e catasto"],
    ricevi: ["Un quadro scritto delle difformità e delle soluzioni", "Le regole che il progetto dovrà rispettare"],
    img: "/img/ctx/pgt.webp",
    alt: "Tavola urbanistica e strumenti di disegno sul tavolo di lavoro",
    servizi: ["sanatoria-edilizia", "urbanistica-pgt", "autorizzazione-paesaggistica"]
  },
  {
    id: "progetto",
    t: "Progetto",
    short: "Progetto architettonico, verifiche normative, modello 3D e render.",
    d: "Disegniamo con te la soluzione e la verifichiamo su regolamento edilizio, requisiti igienico-sanitari, barriere architettoniche, energia e acustica. Il modello 3D e i render ti fanno vedere il risultato prima di decidere.",
    fasi: ["Progetto architettonico definitivo, con una revisione compresa", "Coordinamento di strutturisti, termotecnici e impiantisti", "Modello 3D e render fotorealistici"],
    ricevi: ["Tavole quotate di stato di fatto, progetto e raffronto", "Render degli ambienti principali"],
    img: "/img/lavori/tcr-24.webp",
    alt: "Render di progetto di un complesso residenziale a Tradate",
    servizi: ["progettazione-architettonica", "modellazione-3d-rendering"]
  },
  {
    id: "costi",
    t: "Costi e appalti",
    short: "Quadro economico, computo, capitolato, offerte e contratto.",
    d: "Sai quanto costa prima di affidare i lavori. Il computo misura ogni lavorazione sui prezzari della Camera di Commercio, il capitolato descrive materiali e finiture, e le offerte delle imprese diventano finalmente confrontabili.",
    fasi: ["Quadro economico e computo metrico estimativo", "Capitolato descrittivo e indicazioni per gli impiantisti", "Confronto delle offerte e schema di contratto d'appalto"],
    ricevi: ["Un budget voce per voce", "Un contratto con prezzi, tempi, penali e pagamenti a stati di avanzamento"],
    img: "/img/ctx/nuvola-cad.webp",
    alt: "Postazione di lavoro con nuvola di punti e disegni di progetto",
    servizi: ["computo-metrico-contabilita-lavori", "stima-costi-ristrutturazione"]
  },
  {
    id: "autorizzazioni",
    t: "Autorizzazioni",
    short: "Titolo abilitativo, paesaggistica, deposito e integrazioni.",
    d: "Scegliamo il titolo corretto (CILA, SCIA, permesso di costruire) e lo depositiamo noi come tecnici asseveranti, insieme alle eventuali autorizzazioni paesaggistiche. Seguiamo le richieste del Comune fino alla chiusura del procedimento.",
    fasi: ["Pratica edilizia sullo sportello telematico del Comune", "Relazione asseverata e dichiarazione dello stato legittimo", "Gestione delle integrazioni con l'Ufficio Tecnico"],
    ricevi: ["Il titolo edilizio efficace", "Le autorizzazioni necessarie per iniziare i lavori"],
    img: "/img/ctx/paesaggio.webp",
    alt: "Casa rurale ai margini di un parco fluviale",
    servizi: ["pratiche-edilizie-catastali", "autorizzazione-paesaggistica"]
  },
  {
    id: "cantiere",
    t: "Cantiere",
    short: "Direzione lavori, sicurezza, avanzamento e varianti.",
    d: "Seguiamo l'esecuzione per tuo conto: cronoprogramma, sopralluoghi documentati, controllo di materiali e lavorazioni, stati di avanzamento verificati prima di ogni pagamento. Quando servono, assumiamo anche il coordinamento della sicurezza.",
    fasi: ["Direzione lavori e coordinamento di imprese e impiantisti", "Coordinamento della sicurezza in progettazione ed esecuzione", "Varianti in corso d'opera"],
    ricevi: ["Verbali di sopralluogo e di coordinamento", "SAL verificati, varianti documentate"],
    img: "/img/ctx/cantiere-appartamento.webp",
    alt: "Direttore dei lavori in un appartamento in ristrutturazione",
    servizi: ["direzione-lavori", "coordinamento-sicurezza-cantieri"]
  },
  {
    id: "chiusura",
    t: "Chiusura",
    short: "Catasto, APE, fine lavori, conformità e agibilità.",
    d: "Un cantiere è finito quando anche le carte lo sono. Aggiorniamo il catasto, facciamo redigere l'APE da un certificatore indipendente, raccogliamo le conformità degli impianti, chiudiamo la pratica e depositiamo l'agibilità quando è dovuta.",
    fasi: ["Accatastamento DOCFA", "APE tramite certificatore indipendente", "Fine lavori, verifica di conformità e segnalazione certificata di agibilità"],
    ricevi: ["Un immobile in regola, pronto da abitare, affittare o vendere", "Tutta la documentazione finale in un unico fascicolo"],
    img: "/img/ctx/consegna.webp",
    alt: "Appartamento ristrutturato al momento della consegna, con chiavi e documentazione",
    servizi: ["pratiche-edilizie-catastali", "efficienza-energetica-ape"]
  }
];

// Le regole dell'incarico, come compaiono nei preventivi dello Studio (senza importi).
export const REGOLE: [string, string][] = [
  ["Incarico scritto, voce per voce", "Ogni prestazione è descritta nel preventivo d'incarico: cosa facciamo, cosa consegniamo e cosa resta escluso."],
  ["Compenso per fasi", "Il compenso è definito a corpo e suddiviso per fasi. I pagamenti seguono l'avanzamento reale del lavoro, non le date."],
  ["Spese dichiarate prima", "Diritti, oneri, contributi e onorari degli specialisti sono stimati in anticipo e tenuti distinti dal nostro compenso."],
  ["Revisioni chiare", "Nel progetto è compresa una revisione della soluzione condivisa. Le modifiche sostanziali successive si concordano prima."],
  ["Specialisti coordinati", "Strutturisti, geologi, termotecnici e certificatori indipendenti: li scegliamo e coordiniamo noi, con onorari approvati da te."],
  ["Responsabilità assicurata", "Lo Studio opera con polizza di responsabilità civile professionale, come previsto per i professionisti iscritti all'Albo."]
];
