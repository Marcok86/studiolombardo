import { FOTO_RILIEVO_SLAM } from "./immagini-editoriali";

// Cosa comprende l'incarico, servizio per servizio.
// Ricavato dai preventivi di incarico dello Studio (C:\STUDIO GESTIONALE\Parcelle 2026): stesse fasi, stesse esclusioni,
// riscritte per chi non è del mestiere. Nessun dato di clienti o importi.
export type Fase = { t: string; d: string; p?: string[] };
export type Incarico = { fasi: Fase[]; aParte: string[]; foto?: { src: string; alt: string; didascalia?: string } };

const RICERCHE: Fase = {
  t: "Ricerche documentali e accesso agli atti",
  d: "Ricostruiamo la storia amministrativa dell'immobile prima di qualsiasi scelta.",
  p: [
    "Accesso agli atti in Comune: titoli edilizi, progetti, varianti e documenti depositati",
    "Visure attuali e storiche, estratti di mappa, elaborati planimetrici e planimetrie al Catasto",
    "Confronto tra i documenti per individuare subito incongruenze da approfondire",
    "Se l'agenzia o il venditore ha già estratto gli atti, li verifichiamo senza rifare la ricerca"
  ]
};
const RILIEVO_SLAM: Fase = {
  t: "Rilievo con laser scanner SLAM",
  d: "Misuriamo l'immobile com'è davvero, in 3D, con lo scanner palmare CHCNAV RS7 e misure dirette di verifica.",
  p: [
    "Nuvola di punti ad alta densità di tutti i locali e delle pertinenze accessibili",
    "Misure dirette integrative su spessori murari, quote e dettagli costruttivi",
    "Inquadramento con GNSS RTK sulla rete regionale quando servono riferimenti esterni"
  ]
};
const RESTITUZIONE: Fase = {
  t: "Elaborazione dei dati e restituzione grafica",
  d: "Dalla nuvola di punti ai disegni: registrazione e pulizia delle scansioni, poi restituzione in CAD.",
  p: [
    "Piante di tutti i livelli, sezioni e prospetti quotati, con superfici e riferimenti altimetrici",
    "Tavole di raffronto tra stato di fatto, progetti autorizzati e planimetria catastale"
  ]
};
const STATO_LEGITTIMO: Fase = {
  t: "Verifica dello stato legittimo",
  d: "Confrontiamo ciò che esiste con ciò che è stato autorizzato e accatastato (art. 9-bis D.P.R. 380/2001).",
  p: [
    "Confronto di volumi, superfici, destinazioni d'uso, distribuzione interna e aperture",
    "Classificazione delle eventuali difformità e delle possibili strade per regolarizzarle",
    "Verifica della corrispondenza catastale: planimetrie, identificativi, consistenze, categorie"
  ]
};
const PROGETTO: Fase = {
  t: "Progetto architettonico",
  d: "Dalla soluzione di massima condivisa al progetto definitivo, quotato e verificato sulle regole.",
  p: [
    "Piante di stato di fatto, progetto e comparativa, sezioni e abaco dei serramenti",
    "Verifica con PGT e Regolamento Edilizio, requisiti igienico-sanitari (altezze, superfici, aeroilluminazione)",
    "Barriere architettoniche, contenimento energetico e requisiti acustici, per quanto applicabili",
    "Una revisione della soluzione compresa; le varianti sostanziali successive si concordano"
  ]
};
const RENDER: Fase = {
  t: "Modello 3D e render fotorealistici",
  d: "Vedi il progetto prima di costruirlo: ambienti, materiali e luce, per scegliere con sicurezza.",
  p: ["Modello tridimensionale costruito sul rilievo e sul progetto", "Render degli ambienti principali in alta risoluzione, numero di viste concordato"]
};
const COSTI: Fase = {
  t: "Quadro economico, capitolato e contratto d'appalto",
  d: "Sai quanto costa prima di affidare i lavori, e le offerte delle imprese diventano confrontabili.",
  p: [
    "Computo metrico estimativo sui prezzari della Camera di Commercio, voce per voce",
    "Capitolato descrittivo di finiture e materiali",
    "Indicazioni tecniche per le offerte degli impiantisti e quadro comparativo delle offerte",
    "Schema di contratto d'appalto: oggetto, prezzi, tempi, penali, pagamenti a stati di avanzamento, garanzie"
  ]
};
const TITOLO = (tipo: string): Fase => ({
  t: "Titolo abilitativo",
  d: `Predisponiamo e depositiamo noi la pratica (${tipo}) sullo sportello telematico del Comune, come tecnico asseverante.`,
  p: [
    "Modulistica unificata, relazione tecnica asseverata e dichiarazione dello stato legittimo",
    "Elaborati grafici, documentazione fotografica e allegati, compresa l'eventuale delibera condominiale",
    "Gestione delle richieste di integrazione dell'Ufficio Tecnico fino alla chiusura del procedimento"
  ]
});
const DL: Fase = {
  t: "Direzione lavori",
  d: "Controlliamo per tuo conto che il cantiere segua progetto, capitolato e contratto.",
  p: [
    "Cronoprogramma condiviso con impresa e impiantisti, monitoraggio dell'avanzamento",
    "Sopralluoghi periodici, tracciamenti, verifica di materiali e lavorazioni",
    "Coordinamento tra impresa edile e impiantisti, verifica degli stati di avanzamento da pagare",
    "Raccolta a fine lavori delle dichiarazioni di conformità degli impianti"
  ]
};
const CSE: Fase = {
  t: "Coordinamento della sicurezza (CSP e CSE)",
  d: "Quando in cantiere operano più imprese, anche in tempi diversi, assumiamo il ruolo di coordinatore (D.Lgs. 81/2008).",
  p: [
    "Piano di Sicurezza e Coordinamento, stima dei costi della sicurezza e fascicolo dell'opera",
    "Notifica preliminare agli organi di vigilanza, quando prevista",
    "Verifica dei Piani Operativi delle imprese, sopralluoghi con verbale, aggiornamento del PSC",
    "Nei lavori privati sotto i 100.000 € senza permesso di costruire, le funzioni di CSP le svolge il CSE"
  ]
};
const VARIANTI: Fase = {
  t: "Varianti in corso d'opera",
  d: "Se in cantiere cambia qualcosa, aggiorniamo progetto e pratica perché carte e realtà restino allineate.",
  p: ["Valutazione della modifica e della procedura corretta", "Elaborati di variante (autorizzato, variante, comparativa) e aggiornamento del computo"]
};
const ACCATASTAMENTO: Fase = {
  t: "Accatastamento finale",
  d: "A fine lavori aggiorniamo la planimetria catastale con procedura DOCFA, da allegare alla fine lavori.",
  p: ["Nuova planimetria, consistenza, categoria e rendita proposte", "Invio telematico all'Agenzia delle Entrate e visura aggiornata"]
};
const APE: Fase = {
  t: "Attestato di prestazione energetica (APE)",
  d: "Redatto da un certificatore accreditato e indipendente, come richiedono le regole regionali, e registrato nel catasto energetico CENED.",
  p: ["Sopralluogo a lavori finiti, calcolo della classe energetica", "Registrazione nel Catasto Energetico Edifici Regionale"]
};
const FINE_LAVORI: Fase = {
  t: "Fine lavori e verifica finale di conformità",
  d: "Chiudiamo il cantiere anche sulla carta: certificato di ultimazione e verifica della conformità delle opere al progetto.",
  p: ["Certificato di ultimazione in contraddittorio con l'impresa", "Raccolta di conformità impianti, certificazioni dei materiali e ricevuta catastale"]
};
const AGIBILITA: Fase = {
  t: "Segnalazione certificata di agibilità",
  d: "Quando è dovuta, depositiamo la SCA (art. 24 D.P.R. 380/2001) con tutti gli allegati: l'immobile è utilizzabile e in regola.",
  p: ["Dichiarazioni di conformità degli impianti, ricevuta catastale, APE e fine lavori", "Asseverazione su sicurezza, igiene, salubrità e risparmio energetico"]
};

export const INCARICHI: Record<string, Incarico> = {
  "ristrutturare-casa": {
    fasi: [RICERCHE, RILIEVO_SLAM, RESTITUZIONE, STATO_LEGITTIMO, PROGETTO, RENDER, COSTI, TITOLO("CILA o SCIA, secondo le opere"), DL, CSE, VARIANTI, ACCATASTAMENTO, APE, FINE_LAVORI, AGIBILITA],
    aParte: [
      "Pratiche di sanatoria per difformità già presenti, se emergono dalla verifica",
      "Calcoli strutturali e progetti esecutivi degli impianti, affidati a professionisti abilitati",
      "Indagini distruttive e saggi su strutture e impianti",
      "Distacco dal riscaldamento centralizzato condominiale: verifiche, diagnosi energetica e relazione Legge 10 dedicate"
    ],
    foto: { src: "/img/ctx/cantiere-appartamento.webp", alt: "Direttore dei lavori che verifica le nuove tramezzature in un appartamento in ristrutturazione" }
  },
  "costruire-casa": {
    fasi: [
      { t: "Rilievo del lotto", d: "Rilievo plano-altimetrico celerimetrico o GNSS RTK dell'area, confini e quote.", p: ["Restituzione del piano quotato come base del progetto"] },
      { t: "Progetto preliminare e piano economico", d: "Prime soluzioni, verifica urbanistica del lotto e prima idea dei costi.", p: ["Bozze di progetto e relazioni", "Calcolo sommario della spesa e piano economico di massima"] },
      { ...PROGETTO, t: "Progetto definitivo" },
      {
        t: "Relazioni specialistiche coordinate",
        d: "Le coordiniamo noi con professionisti qualificati, così il progetto arriva completo al Comune.",
        p: ["Relazione energetica (Legge 10)", "Prevenzione del gas radon", "Relazione geologica e geotecnica", "Invarianza idraulica", "Calcoli strutturali e denuncia sismica"]
      },
      COSTI,
      RENDER,
      TITOLO("permesso di costruire o SCIA alternativa"),
      DL,
      { t: "Assistenza tecnica di cantiere", d: "Presenza su richiesta nelle fasi critiche: soluzioni esecutive, interfaccia tra committente, imprese e fornitori." },
      CSE,
      VARIANTI,
      { t: "Strutture ultimate e collaudo statico", d: "Relazione a strutture ultimate e coordinamento del collaudo con il collaudatore incaricato." },
      { t: "Allacciamenti e scarichi", d: "Richieste agli enti gestori per allacci provvisori e definitivi, autorizzazione allo scarico in fognatura." },
      { t: "Prevenzione incendi", d: "SCIA antincendio ai Vigili del Fuoco quando l'autorimessa la richiede." },
      ACCATASTAMENTO,
      APE,
      FINE_LAVORI,
      AGIBILITA
    ],
    aParte: ["Onorari dei professionisti specialisti, quantificati e approvati da te prima dell'incarico", "Diritti, oneri e contributi dovuti agli enti", "Indagini geognostiche e prove sui materiali"],
    foto: { src: "/img/ctx/gnss-lotto.webp", alt: "Rilievo GNSS RTK di un lotto edificabile" }
  },
  "verifica-conformita-immobile": {
    fasi: [
      RICERCHE,
      { ...RILIEVO_SLAM, t: "Rilievo dello stato di fatto", d: "Laser scanner SLAM per l'edificio, GNSS RTK per lotto e confini quando servono." },
      RESTITUZIONE,
      STATO_LEGITTIMO,
      { t: "Relazione tecnica di conformità", d: "Un documento chiaro per notaio, banca e controparte.", p: ["Quadro comparativo tra rilievo, titoli edilizi e catasto", "Conclusioni sulle criticità residue e sulle condizioni per il trasferimento"] },
      { t: "Aggiornamento catastale", d: "Se la planimetria non corrisponde, la correggiamo con DOCFA prima del rogito." },
      { ...APE, d: "Per ogni unità da trasferire, tramite certificatore accreditato e indipendente." }
    ],
    aParte: ["Pratiche di sanatoria, se le difformità non rientrano nelle tolleranze", "Diritti per l'accesso agli atti e oneri catastali"],
    foto: FOTO_RILIEVO_SLAM
  },
  "due-diligence-immobiliare": {
    fasi: [
      RICERCHE,
      { ...RILIEVO_SLAM, t: "Rilievo 3D del compendio", d: "Laser scanner SLAM per fabbricati e locali, GNSS RTK collegato alla rete regionale per aree esterne e capisaldi." },
      RESTITUZIONE,
      STATO_LEGITTIMO,
      { t: "Regolarizzazione catastale", d: "Frazionamenti, fusioni e migliori rappresentazioni grafiche con DOCFA, dove servono." },
      { t: "Relazione tecnica asseverata di conformità", d: "Quadro urbanistico-edilizio e catastale, criticità e condizioni per l'operazione." },
      { t: "Fattibilità e costi dell'intervento", d: "Su richiesta, per chi investe: cosa si può fare sull'immobile, quanto costa e in quali tempi." }
    ],
    aParte: ["Sanatorie e titoli edilizi conseguenti alla verifica", "APE delle singole unità, se richiesti"],
    foto: FOTO_RILIEVO_SLAM
  },
  "sanatoria-edilizia": {
    fasi: [
      { t: "Accesso agli atti", d: "Richiesta telematica al Comune, estrazione dei titoli e dei progetti depositati." },
      { t: "Rilievo e verifica delle opere", d: "Rilievo di dettaglio, anche celerimetrico o laser scanner, delle opere da regolarizzare." },
      STATO_LEGITTIMO,
      { t: "Progetto di regolarizzazione", d: "Elaborati grafici e verifica della sanabilità: doppia conformità o percorso del Salva Casa." },
      { t: "Compatibilità paesaggistica", d: "Se l'area è vincolata, relazione paesaggistica per l'accertamento di compatibilità (art. 167 D.Lgs. 42/2004)." },
      TITOLO("permesso o SCIA in sanatoria"),
      { ...ACCATASTAMENTO, t: "Aggiornamento catastale" }
    ],
    aParte: ["Sanzioni e oblazioni stabilite dal Comune", "Eventuali opere di adeguamento o rimozione"],
    foto: { src: "/img/ctx/documenti.webp", alt: "Pratiche edilizie e planimetrie per la verifica delle difformità" }
  },
  "rilievi-laser-scanner": {
    fasi: [
      { t: "Sopralluogo e pianificazione", d: "Percorsi di acquisizione, sistema di riferimento e livello di dettaglio concordati." },
      RILIEVO_SLAM,
      {
        t: "Post-processing",
        d: "Ottimizzazione delle traiettorie, registrazione e allineamento delle scansioni, verifica geometrica, filtraggio dei punti anomali.",
        p: ["Nuvola di punti in formato .LAS o .E57"]
      },
      RESTITUZIONE
    ],
    aParte: ["Rilievo di elementi nascosti da rivestimenti o controsoffitti", "Sopralluoghi aggiuntivi per locali non accessibili al primo accesso"],
    foto: { src: "/img/ctx/nuvola-cad.webp", alt: "Nuvola di punti del rilievo e restituzione CAD sulla postazione di lavoro" }
  },
  "rilievo-topografico-gnss": {
    fasi: [
      { t: "Inquadramento", d: "Ricerca dei punti fiduciali e dei capisaldi, scelta del sistema di riferimento." },
      { t: "Rilievo GNSS RTK", d: "Ricevitore CHCNAV i89 con correzioni in tempo reale dalla rete regionale SPIN3; stazione totale dove il cielo è coperto." },
      { t: "Restituzione", d: "Piano quotato, curve di livello, confini e posizionamento dei fabbricati in DWG." },
      { t: "Relazione di qualità", d: "Precisione dei punti e metriche di controllo documentate per ogni rilievo." },
      { t: "Picchettamenti", d: "Tracciamento in sito di confini, sagome e quote di progetto." }
    ],
    aParte: ["Pratiche catastali PREGEO conseguenti al rilievo", "Diritti per estratti di mappa e monografie dei punti fiduciali"]
  },
  "catasto-frazionamenti-accatastamenti": {
    fasi: [
      RICERCHE,
      { t: "Rilievo", d: "GNSS RTK per terreni e aree esterne, laser scanner per i fabbricati." },
      { t: "Tipo mappale e frazionamento (PREGEO)", d: "Per nuovi fabbricati, ampliamenti e divisioni di terreni o aree pertinenziali tra proprietà." },
      { t: "Accatastamento e variazioni (DOCFA)", d: "Nuove unità, frazionamenti e fusioni, diversa distribuzione, migliore rappresentazione grafica." },
      { t: "Invio e verifica degli esiti", d: "Presentazione telematica, gestione delle richieste dell'Agenzia, visure aggiornate." }
    ],
    aParte: ["Diritti e tributi catastali", "Atti notarili di trasferimento delle aree frazionate"],
    foto: { src: "/img/ctx/gnss-lotto.webp", alt: "Rilievo GNSS RTK per frazionamento catastale" }
  },
  "direzione-lavori": {
    fasi: [DL, VARIANTI, FINE_LAVORI, { t: "Supporto alla chiusura delle pratiche", d: "Documentazione di competenza per accatastamento, APE e agibilità." }],
    aParte: ["Presenza continuativa in cantiere: la direzione lavori procede per sopralluoghi periodici", "Coordinamento della sicurezza, se non affidato insieme", "Prolungamenti significativi del cantiere non imputabili allo Studio, quantificati prima"],
    foto: { src: "/img/ctx/consegna.webp", alt: "Appartamento ristrutturato al momento della consegna, con chiavi e documentazione" }
  },
  "coordinamento-sicurezza-cantieri": {
    fasi: [
      { t: "Verifica dei presupposti", d: "Imprese previste, durata, entità del cantiere: quali obblighi ricadono sul committente e quando." },
      { ...CSE, t: "Coordinamento in progettazione e in esecuzione" },
      { t: "Prescrizioni e sospensioni", d: "In caso di pericolo grave e imminente il coordinatore può sospendere le singole lavorazioni fino all'adeguamento." },
      { t: "Chiusura", d: "Fascicolo dell'opera aggiornato e consegnato al committente per la manutenzione futura." }
    ],
    aParte: ["Piani Operativi di Sicurezza, che restano a carico di ciascuna impresa", "Direzione lavori, se non affidata insieme"],
    foto: { src: "/img/ctx/cantiere-appartamento.webp", alt: "Sopralluogo in un cantiere di ristrutturazione" }
  },
  "progettazione-architettonica": {
    fasi: [
      RILIEVO_SLAM,
      STATO_LEGITTIMO,
      { t: "Studio di fattibilità e soluzione di massima", d: "Alternative distributive e volumetriche, verifica urbanistica, prima stima dei costi." },
      PROGETTO,
      { t: "Progettazioni specialistiche coordinate", d: "Strutture, impianti, energia, acustica: professionisti abilitati della nostra rete, coordinati dallo Studio." },
      RENDER,
      VARIANTI
    ],
    aParte: ["Onorari dei professionisti specialisti, quantificati e approvati da te prima", "Pratica edilizia e direzione lavori, se non comprese nell'incarico"],
    foto: { src: "/img/ctx/nuvola-cad.webp", alt: "Dalla nuvola di punti del rilievo al disegno CAD di progetto" }
  },
  "modellazione-3d-rendering": {
    fasi: [
      { t: "Base geometrica", d: "Modello costruito sul rilievo laser scanner o sulle tavole quotate di progetto." },
      { t: "Materiali, arredi e luce", d: "Finiture, colori, arredi fissi, illuminazione naturale e artificiale concordati con te." },
      { ...RENDER, t: "Render fotorealistici" },
      { t: "Revisioni", d: "Le revisioni comprese sono indicate nell'incarico; varianti di progetto successive si quotano a parte." }
    ],
    aParte: ["Animazioni e video", "Arredi su catalogo specifico da modellare da zero"],
    foto: { src: "/img/ctx/nuvola-cad.webp", alt: "Modello tridimensionale e tavole di progetto sulla postazione di lavoro" }
  },
  "pratiche-edilizie-catastali": {
    fasi: [STATO_LEGITTIMO, TITOLO("CILA, SCIA o permesso di costruire"), VARIANTI, ACCATASTAMENTO, APE, FINE_LAVORI, AGIBILITA],
    aParte: ["Diritti di segreteria, oneri di urbanizzazione e contributi dovuti al Comune", "Tributi catastali", "Pratiche di sanatoria, se emergono difformità"],
    foto: { src: "/img/ctx/documenti.webp", alt: "Pratiche edilizie d'archivio e planimetrie sul tavolo dello Studio" }
  },
  "efficienza-energetica-ape": {
    fasi: [
      { t: "Raccolta della documentazione", d: "Dati catastali, libretti e dichiarazioni degli impianti, progetto e stato dei lavori." },
      { t: "Incarico al professionista indipendente", d: "Certificatore accreditato o termotecnico qualificato, scelto e coordinato dallo Studio." },
      APE,
      { t: "Relazione Legge 10 e diagnosi", d: "Quando il progetto lo richiede: verifiche di contenimento energetico, diagnosi e scenari di miglioramento." }
    ],
    aParte: ["Onorari del certificatore e del termotecnico, quantificati e approvati prima", "Verifiche termo-idrauliche e progetti di distacco dal centralizzato"],
    foto: { src: "/img/ctx/consegna.webp", alt: "Appartamento ristrutturato pronto alla consegna" }
  },
  "computo-metrico-contabilita-lavori": {
    fasi: [COSTI, { t: "Contabilità e stati di avanzamento", d: "Verifica delle opere eseguite prima di ogni pagamento all'impresa, effetto delle varianti sul totale, consuntivo finale." }],
    aParte: ["Consulenza legale sul contratto d'appalto", "Computo analitico degli impianti (punti luce, tubazioni): forniamo le specifiche per le offerte"],
    foto: { src: "/img/ctx/nuvola-cad.webp", alt: "Postazione di lavoro con nuvola di punti e disegno CAD" }
  },
  "stima-costi-ristrutturazione": {
    fasi: [RICERCHE, { t: "Sopralluogo e rilievo", d: "Misure affidabili: il costo dipende dalle quantità reali." }, COSTI],
    aParte: ["Progetto e pratiche, se decidi di procedere"],
    foto: { src: "/img/ctx/nuvola-cad.webp", alt: "Disegni e computo sul tavolo di lavoro" }
  },
  "progetto-distribuzione-appartamento": {
    fasi: [RILIEVO_SLAM, RESTITUZIONE, { t: "Soluzioni distributive", d: "Due o tre alternative di layout, verificate su requisiti igienico-sanitari e impianti; tavola arredata e quotata della soluzione scelta." }],
    aParte: ["Modello 3D e render degli ambienti", "Pratica edilizia e direzione lavori, se procedi con la ristrutturazione"],
    foto: { src: "/img/ctx/nuvola-cad.webp", alt: "Dalla nuvola di punti al progetto distributivo" }
  },
  "successione-immobili": {
    fasi: [
      { t: "Ricerche ipocatastali", d: "Visure, atti di provenienza e verifica degli immobili da dichiarare." },
      { t: "Dichiarazione di successione", d: "Compilazione e invio telematico all'Agenzia delle Entrate." },
      { t: "Volture catastali", d: "Intestazione degli immobili agli eredi." },
      { t: "Verifica di conformità", d: "Consigliata se gli eredi pensano di vendere: si scopre subito se servono regolarizzazioni." }
    ],
    aParte: ["Imposte ipotecarie, catastali e di successione", "Pratiche di regolarizzazione, se emergono difformità"],
    foto: { src: "/img/ctx/documenti.webp", alt: "Documenti per la dichiarazione di successione" }
  },
  "perizie-stime-immobiliari": {
    fasi: [
      RICERCHE,
      { t: "Sopralluogo e rilievo", d: "Consistenze misurate, stato di manutenzione, conformità." },
      { t: "Analisi di mercato", d: "Comparabili e metodo di stima dichiarato." },
      { t: "Relazione di stima", d: "Valore motivato, eventualmente asseverata o giurata in tribunale." }
    ],
    aParte: ["Asseverazione o giuramento in tribunale, quando richiesti"],
    foto: { src: "/img/ctx/documenti.webp", alt: "Documentazione per la perizia di stima" }
  },
  "autorizzazione-paesaggistica": {
    fasi: [
      { t: "Analisi dei vincoli", d: "Vincoli paesaggistici e territoriali sull'immobile: pianificazione comunale e sovracomunale, piani dei parchi." },
      { t: "Relazione paesaggistica", d: "Descrizione del contesto e delle opere, materiali, colori e finiture, valutazione della compatibilità." },
      { t: "Elaborati e simulazioni", d: "Estratti cartografici, fotografie con punti di ripresa, simulazioni dell'intervento." },
      { t: "Istanza e iter", d: "Procedimento semplificato (D.P.R. 31/2017) o ordinario, invio all'ente e gestione delle integrazioni fino alla conclusione." },
      { t: "Accertamento di compatibilità", d: "Per opere già realizzate in area vincolata (art. 167 D.Lgs. 42/2004), insieme alla pratica in sanatoria." }
    ],
    aParte: ["Pareri di altri enti non previsti in origine", "Sanzioni paesaggistiche, quando dovute"],
    foto: { src: "/img/ctx/copertura.webp", alt: "Rifacimento della copertura di una casa in area tutelata" }
  },
  "sviluppo-immobiliare-imprese": {
    fasi: [
      { t: "Fattibilità e piano economico", d: "Rilievo del lotto, verifica urbanistica, prima soluzione e piano economico di massima." },
      { t: "Progetto completo", d: "Progetto definitivo con relazioni specialistiche coordinate e titolo edilizio." },
      COSTI,
      { ...RENDER, d: "Immagini per vendere sulla carta: esterni e interni dell'intervento." },
      { t: "Cantiere", d: "Direzione lavori, coordinamento della sicurezza, assistenza tecnica nelle fasi critiche." },
      { t: "Assistenza alla vendita", d: "Capitolato di vendita, supporto tecnico a proposte e preliminari, gestione delle personalizzazioni degli acquirenti." },
      { t: "Chiusura", d: "Strutture ultimate, accatastamento delle unità, APE, agibilità: unità pronte al rogito." }
    ],
    aParte: ["Onorari degli specialisti e degli enti", "Intermediazione immobiliare"],
    foto: { src: "/img/ctx/sicurezza-cantiere.webp", alt: "Cantiere di un edificio residenziale con ponteggi" }
  },
  "urbanistica-pgt": {
    fasi: [
      { t: "Analisi urbanistica", d: "Classificazione dell'area nel PGT, indici, vincoli e coerenza con lo stato dei luoghi." },
      { t: "Fattibilità della richiesta", d: "Valutiamo se e come chiedere una diversa destinazione o un indice diverso." },
      { t: "Osservazione o istanza", d: "Relazione urbanistica, elaborati e deposito nei termini della variante." },
      { t: "Interlocuzione con l'Ufficio Tecnico", d: "Incontri e chiarimenti fino alla definizione della pratica." }
    ],
    aParte: ["L'esito dipende dalle scelte dell'Amministrazione comunale"],
    foto: { src: "/img/ctx/gnss-lotto.webp", alt: "Rilievo di un lotto per la verifica urbanistica" }
  }
};
