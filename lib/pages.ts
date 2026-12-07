import type { NeedId } from "./site";

export type Faq = { q: string; a: string };
export type ServicePage = {
  slug: string;
  need: NeedId;
  label: string; // nome breve per menu e card
  promise: string; // risultato per il cliente, usato in card e sottotitoli
  title: string; // H1
  metaTitle: string;
  metaDescription: string;
  lead: string;
  image: string;
  imageAlt: string;
  area: string;
  problem: string[];
  steps: [string, string][];
  docs: string[];
  outcome: string[];
  faqs: Faq[];
  related: string[];
};

export const SERVICES: ServicePage[] = [
  {
    slug: "verifica-conformita-immobile",
    need: "compravendita",
    label: "Verifica di conformità",
    promise: "Compra e vendi casa senza sorprese",
    title: "Verifica di conformità prima di comprare o vendere casa",
    metaTitle: "Verifica conformità urbanistica e catastale prima del rogito",
    metaDescription:
      "Controlliamo titoli edilizi, planimetria catastale e stato reale dell'immobile prima del rogito. Como, Varese, Milano e analisi documentali in tutta Italia.",
    lead:
      "Una difformità scoperta dopo il preliminare costa tempo, soldi e a volte la vendita. Confrontiamo titoli edilizi, catasto e stato reale e ti diciamo, per iscritto, cosa è in regola e cosa no.",
    image: "/img/bifamiliare.webp",
    imageAlt: "Render di progetto di una villa bifamiliare a Locate Varesino",
    area: "Province di Como, Varese e Milano; analisi documentale in tutta Italia",
    problem: [
      "Conformità catastale e conformità urbanistica non sono la stessa cosa. La prima riguarda la planimetria depositata al Catasto, la seconda i titoli edilizi rilasciati dal Comune. Un immobile può avere una planimetria aggiornata e, allo stesso tempo, opere mai autorizzate.",
      "Il notaio verifica i dati catastali e riporta in atto le dichiarazioni del venditore, ma non entra in casa a misurare. Per questo la verifica tecnica va fatta prima di firmare il preliminare, non a ridosso del rogito."
    ],
    steps: [
      ["Raccolta dei documenti", "visure, planimetria catastale, atto di provenienza e, se c'è, l'annuncio o la bozza di preliminare"],
      ["Accesso agli atti in Comune", "ricerca di tutti i titoli edilizi dell'immobile e ricostruzione dello stato legittimo"],
      ["Sopralluogo e misure", "confronto tra lo stato reale, gli elaborati autorizzati e la planimetria catastale"],
      ["Relazione scritta", "cosa è conforme, cosa non lo è, come si regolarizza, con tempi e costi indicativi da usare in trattativa"]
    ],
    docs: ["Indirizzo dell'immobile o link all'annuncio", "Visura e planimetria catastale, se le hai", "Atto di provenienza", "Bozza di preliminare, se esiste"],
    outcome: [
      "Una relazione tecnica chiara, utilizzabile con notaio, agenzia e banca",
      "L'elenco delle difformità con la procedura per sanarle o il motivo per cui rientrano nelle tolleranze",
      "Una stima dei costi di regolarizzazione da mettere sul tavolo della trattativa"
    ],
    faqs: [
      { q: "Quando conviene fare la verifica?", a: "Prima di firmare il preliminare o la proposta d'acquisto vincolante. Dopo, ogni sorpresa diventa una rinegoziazione o un contenzioso." },
      { q: "La fa il venditore o l'acquirente?", a: "Può incaricarci chi vende, per presentarsi al rogito con le carte in ordine, oppure chi compra, per sapere cosa sta acquistando. In entrambi i casi la relazione è intestata a chi ci incarica." },
      { q: "Quanto tempo serve?", a: "Dipende soprattutto dai tempi del Comune per l'accesso agli atti. Al primo contatto ti diamo una stima per il Comune in cui si trova l'immobile." },
      { q: "Lavorate anche fuori dalla Lombardia?", a: "La parte documentale sì, in tutta Italia. Il sopralluogo lo programmiamo in Lombardia; altrove valutiamo caso per caso." }
    ],
    related: ["sanatoria-edilizia", "guide/vendere-casa-con-abuso-edilizio", "guide/conformita-catastale-urbanistica"]
  },
  {
    slug: "sanatoria-edilizia",
    need: "sanatoria",
    label: "Sanatorie e difformità",
    promise: "Risolvi le irregolarità del tuo immobile",
    title: "Sanatoria edilizia e regolarizzazione delle difformità",
    metaTitle: "Sanatoria edilizia e difformità: geometra a Como e Varese",
    metaDescription:
      "Ricostruiamo lo stato legittimo, classifichiamo le difformità e scegliamo la procedura percorribile: tolleranze, accertamento di conformità, aggiornamento catastale.",
    lead:
      "Non tutte le difformità sono uguali. Alcune rientrano nelle tolleranze, altre si regolarizzano con una pratica, altre vanno rimosse. Prima di tutto capiamo con precisione in quale caso sei.",
    image: "/img/complesso.webp",
    imageAlt: "Render di progetto di un complesso residenziale a Tradate",
    area: "Province di Como, Varese e Milano",
    problem: [
      "Un tramezzo spostato, una finestra allargata, un sottotetto reso abitabile, una veranda chiusa: sono situazioni frequenti, spesso ereditate da lavori fatti anni fa. Il problema emerge quando si vende, si chiede un mutuo o si avviano nuovi lavori.",
      "Il Decreto Salva Casa ha ampliato le tolleranze e introdotto procedure più semplici per alcune difformità, ma ogni caso va verificato sui titoli reali dell'immobile e sulle regole del Comune."
    ],
    steps: [
      ["Ricostruzione dello stato legittimo", "titoli edilizi, atti, planimetrie storiche e accesso agli atti"],
      ["Classificazione delle difformità", "tolleranze costruttive ed esecutive, opere sanabili, opere da rimuovere"],
      ["Pratica di regolarizzazione", "scelta della procedura, elaborati, calcolo di sanzioni e oneri"],
      ["Allineamento del catasto", "aggiornamento DOCFA e planimetrie coerenti con lo stato legittimo"]
    ],
    docs: ["Atto di provenienza", "Titoli edilizi che conosci", "Planimetria catastale", "Foto degli ambienti interessati"],
    outcome: [
      "Un quadro scritto delle difformità e delle soluzioni possibili",
      "La pratica presentata e seguita fino alla conclusione",
      "Un immobile con stato legittimo e catasto allineati, pronto per vendita o lavori"
    ],
    faqs: [
      { q: "Si può sempre sanare?", a: "No. Dipende dal tipo di opera, dalle norme vigenti e da quelle dell'epoca. Per questo il primo passo è sempre l'analisi dei titoli, prima di promettere un risultato." },
      { q: "Quanto costa una sanatoria?", a: "Si sommano il nostro compenso, le sanzioni previste dalla legge e i diritti del Comune. Dopo l'analisi documentale ti diamo una stima di ciascuna voce." },
      { q: "Basta aggiornare la planimetria catastale?", a: "Solo se l'opera è legittima dal punto di vista edilizio. Aggiornare il catasto non sana un abuso: prima si verifica la conformità urbanistica." }
    ],
    related: ["verifica-conformita-immobile", "guide/salva-casa-tolleranze", "guide/vendere-casa-con-abuso-edilizio"]
  },
  {
    slug: "ristrutturare-casa",
    need: "ristrutturare",
    label: "Ristrutturare casa",
    promise: "Ristruttura con un solo referente, dal progetto alle chiavi",
    title: "Ristrutturare casa: progetto, pratiche e direzione lavori",
    metaTitle: "Ristrutturazione casa: progetto, CILA, SCIA e direzione lavori",
    metaDescription:
      "Un solo referente per ristrutturare: verifica dello stato legittimo, progetto, titolo edilizio (CILA, SCIA, permesso), direzione lavori, sicurezza e chiusura pratiche.",
    lead:
      "Prima di disegnare verifichiamo cosa è legittimo e cosa permette il piano del tuo Comune. Poi scegliamo il titolo edilizio giusto e seguiamo il cantiere fino al catasto aggiornato.",
    image: "/img/gallarate.webp",
    imageAlt: "Render di progetto di un appartamento ristrutturato a Gallarate",
    area: "Province di Como, Varese e Milano",
    problem: [
      "Una ristrutturazione mette insieme progetto, burocrazia, imprese e budget. Quando ognuno di questi pezzi ha un referente diverso, le responsabilità si perdono e i tempi si allungano.",
      "Il titolo edilizio dipende da cosa cambia: le opere interne senza modifiche strutturali richiedono di norma una CILA; interventi su strutture, prospetti o volumi richiedono SCIA o permesso di costruire. Lo verifichiamo sul tuo immobile e sul regolamento del tuo Comune."
    ],
    steps: [
      ["Sopralluogo e stato legittimo", "rilievo, accesso agli atti, confronto tra titoli, catasto e realtà"],
      ["Progetto e titolo edilizio", "tavole, relazioni, computo dei lavori e deposito della pratica"],
      ["Direzione lavori e sicurezza", "controlli in cantiere, contabilità, coordinamento CSP e CSE"],
      ["Chiusura", "fine lavori, aggiornamento catastale e segnalazione certificata di agibilità"]
    ],
    docs: ["Atto di provenienza", "Planimetria catastale", "Titoli edilizi precedenti, se li hai", "Foto dello stato attuale e idee per il progetto"],
    outcome: [
      "Un progetto realizzabile, con costi stimati prima di scegliere l'impresa",
      "Pratiche depositate e seguite dallo Studio",
      "A fine lavori: immobile in regola e documentazione completa"
    ],
    faqs: [
      { q: "Mi serve una CILA o una SCIA?", a: "Dipende da cosa cambia. Opere interne senza toccare le strutture: di solito CILA. Strutture, prospetti, volumi o destinazione d'uso: SCIA o permesso di costruire. La risposta definitiva arriva dopo aver visto immobile e titoli." },
      { q: "Seguite anche i lavori?", a: "Sì: direzione lavori, contabilità, coordinamento della sicurezza in progettazione ed esecuzione, fino alla chiusura delle pratiche." },
      { q: "Mi aiutate a scegliere l'impresa?", a: "Prepariamo un computo dei lavori che rende confrontabili i preventivi e ti aiutiamo a leggerli voce per voce." }
    ],
    related: ["costruire-casa", "sanatoria-edilizia", "rilievi-laser-scanner"]
  },
  {
    slug: "costruire-casa",
    need: "ristrutturare",
    label: "Costruire casa",
    promise: "Conosci i costi prima di iniziare a costruire",
    title: "Costruire una casa o una villa, dal lotto alle chiavi",
    metaTitle: "Costruire casa o villa: progetto, permessi, costi e cantiere",
    metaDescription:
      "Verifica del lotto, progetto, permesso di costruire, stima dei costi da computi reali, direzione lavori e sicurezza. Studio Tecnico Lombardo, Como e Varese.",
    lead:
      "Prima di comprare il terreno o firmare con un'impresa, capiamo cosa si può costruire e quanto costa davvero. Poi progettiamo, otteniamo i permessi e seguiamo il cantiere.",
    image: "/img/hero.webp",
    imageAlt: "Render di progetto di una villa singola a Tradate",
    area: "Province di Como, Varese e Milano",
    problem: [
      "Su un lotto edificabile pesano indici del piano del Comune, distanze, vincoli e oneri. Una stima dei costi fatta con forchette generiche al metro quadro può sbagliare di decine di migliaia di euro.",
      "Lo Studio lavora con modelli di costo costruiti su computi metrici di cantieri reali della zona, e segue l'intervento dalla verifica del lotto alla consegna."
    ],
    steps: [
      ["Verifica del lotto", "indici, distanze, vincoli, oneri e rilievo topografico GNSS"],
      ["Progetto e stima dei costi", "progetto architettonico e quadro economico da computi reali"],
      ["Permesso di costruire", "pratica, rapporti con il Comune, strutturista e termotecnico"],
      ["Cantiere e consegna", "direzione lavori, sicurezza, contabilità, accatastamento e agibilità"]
    ],
    docs: ["Estratto di mappa o indirizzo del lotto", "Atto o compromesso del terreno", "Idea di casa: superfici, piani, esigenze"],
    outcome: [
      "Sai cosa puoi costruire prima di comprare il lotto",
      "Un budget realistico, voce per voce",
      "Un unico referente tecnico dall'inizio alla fine"
    ],
    faqs: [
      { q: "Quanto costa costruire una casa?", a: "Dipende da superfici, tipologia, finiture e impianti. Le medie nazionali al metro quadro sono forchette larghe: noi partiamo da computi di cantieri reali della zona e ti diamo un quadro economico voce per voce." },
      { q: "Fate anche i calcoli strutturali?", a: "Le strutture le progetta un ingegnere strutturista della nostra rete; lo Studio coordina tutti i professionisti e resta il tuo unico referente." }
    ],
    related: ["ristrutturare-casa", "rilievi-laser-scanner", "due-diligence-immobiliare"]
  },
  {
    slug: "rilievi-laser-scanner",
    need: "rilievo",
    label: "Rilievi laser scanner",
    promise: "Il tuo edificio misurato in 3D, pronto per il progetto",
    title: "Rilievi laser scanner SLAM e topografia GNSS RTK",
    metaTitle: "Rilievo laser scanner SLAM e nuvola di punti in Lombardia",
    metaDescription:
      "Rilievi di edifici con scanner laser palmare SLAM e topografia GNSS RTK: nuvola di punti, piante, sezioni, prospetti DWG. Anche per studi tecnici e imprese.",
    lead:
      "Acquisiamo interi edifici camminando con uno scanner laser palmare e li inquadriamo con il GNSS RTK. Consegniamo nuvola di punti ed elaborati CAD al livello di dettaglio concordato.",
    image: "/img/azzate.webp",
    imageAlt: "Render di progetto di un sottotetto recuperato ad Azzate",
    area: "Lombardia; altre regioni su richiesta",
    problem: [
      "Un progetto su un edificio esistente vale quanto il rilievo da cui parte. Misure incomplete significano varianti, ritardi e sorprese in cantiere.",
      "Con lo scanner laser palmare CHCNAV RS7 acquisiamo ambienti, facciate e coperture in movimento; con i ricevitori GNSS RTK inquadriamo il rilievo e verifichiamo i punti di controllo."
    ],
    steps: [
      ["Sopralluogo e pianificazione", "obiettivo del rilievo, sistema di riferimento, punti di controllo"],
      ["Acquisizione SLAM e GNSS", "scansione in movimento e inquadramento RTK"],
      ["Controllo ed elaborazione", "registrazione, pulizia della nuvola, verifiche"],
      ["Restituzione", "nuvola .LAS o .E57, piante, sezioni e prospetti in DWG"]
    ],
    docs: ["Indirizzo e accessibilità dell'immobile", "Scopo del rilievo", "Elaborati e formato richiesti"],
    outcome: [
      "Una base metrica affidabile per progetto, verifiche e pratiche",
      "La nuvola di punti da consultare quando serve",
      "Elaborati CAD con i layer e lo stile che ci indichi"
    ],
    faqs: [
      { q: "Che differenza c'è tra SLAM e laser statico?", a: "Lo scanner SLAM acquisisce mentre l'operatore si muove, senza riposizionare lo strumento a ogni stazione: è molto più rapido negli edifici con tanti ambienti. Dove serve, integriamo con punti di controllo topografici." },
      { q: "Lavorate per altri studi tecnici?", a: "Sì. Forniamo rilievi e restituzioni a progettisti, imprese e studi tecnici, nel formato e con il livello di dettaglio concordati." },
      { q: "Che precisione ottenete?", a: "Dipende da strumento, ambiente e controllo topografico. La concordiamo per iscritto in base allo scopo del rilievo, invece di promettere un numero valido per tutti i casi." }
    ],
    related: ["rilievo-topografico-gnss", "ristrutturare-casa", "costruire-casa"]
  },
  {
    slug: "successione-immobili",
    need: "successione",
    label: "Successioni",
    promise: "Eredita un immobile in regola, senza spostarti",
    title: "Successione con immobili: dichiarazione, volture e catasto",
    metaTitle: "Successione con immobili e volture catastali, anche a distanza",
    metaDescription:
      "Dichiarazione di successione, volture catastali e verifica della conformità degli immobili ereditati. Gestita anche a distanza in tutta Italia.",
    lead:
      "La dichiarazione di successione va presentata entro dodici mesi dall'apertura della successione. La prepariamo, curiamo le volture e controlliamo che gli immobili ereditati siano in regola.",
    image: "/img/interni-tradate.webp",
    imageAlt: "Render di progetto degli interni di una villa a Tradate",
    area: "Tutta Italia, a distanza",
    problem: [
      "Oggi l'Agenzia delle Entrate permette di compilare la dichiarazione anche da soli. Le difficoltà arrivano con gli immobili: intestazioni da sistemare, planimetrie che non corrispondono, immobili mai accatastati.",
      "Lo Studio unisce la pratica di successione alla verifica catastale degli immobili, così chi eredita sa subito se potrà vendere, affittare o ristrutturare senza problemi."
    ],
    steps: [
      ["Raccolta dei documenti", "anche via email o videochiamata, con l'elenco preciso di cosa serve"],
      ["Dichiarazione di successione", "preparazione e invio telematico all'Agenzia delle Entrate"],
      ["Volture catastali", "intestazione degli immobili agli eredi"],
      ["Verifica degli immobili", "conformità catastale ed eventuale aggiornamento delle planimetrie"]
    ],
    docs: ["Certificato di morte", "Documenti e codici fiscali degli eredi", "Visure degli immobili", "Testamento, se presente"],
    outcome: [
      "Dichiarazione presentata nei termini",
      "Immobili intestati correttamente agli eredi",
      "Un quadro chiaro sulla regolarità catastale di ciascun immobile"
    ],
    faqs: [
      { q: "Entro quando va presentata?", a: "Entro dodici mesi dalla data di apertura della successione, che coincide di norma con la data del decesso." },
      { q: "Posso seguirla da un'altra regione?", a: "Sì. Documenti e firme si gestiscono a distanza; per gli immobili lontani verifichiamo il catasto per via telematica e valutiamo se serve un sopralluogo." }
    ],
    related: ["verifica-conformita-immobile", "sanatoria-edilizia", "guide/conformita-catastale-urbanistica"]
  },
  {
    slug: "due-diligence-immobiliare",
    need: "impresa",
    label: "Due diligence immobiliare",
    promise: "Mantieni il controllo del tuo investimento",
    title: "Due diligence immobiliare, computi e controllo dei cantieri",
    metaTitle: "Due diligence immobiliare e computi metrici per investitori e imprese",
    metaDescription:
      "Verifiche tecnico-urbanistiche prima dell'acquisto, computi metrici estimativi, quadri economici, contabilità lavori e coordinamento sicurezza per imprese e investitori.",
    lead:
      "Per imprese, società immobiliari e investitori: numeri chiari prima di decidere e controllo durante il cantiere. Ti diciamo quanto costa davvero l'operazione e dove sono i rischi.",
    image: "/img/complesso.webp",
    imageAlt: "Render di progetto di un complesso residenziale a Tradate",
    area: "Tutta Italia per la parte documentale; Lombardia per sopralluoghi e cantieri",
    problem: [
      "In un'operazione immobiliare il margine si difende prima del rogito: difformità non emerse, oneri sottovalutati, tempi autorizzativi lunghi e stime dei lavori troppo ottimistiche possono assorbire l'intero utile.",
      "Lo Studio analizza titoli, vincoli e stato di fatto, costruisce computi e quadri economici e, a operazione avviata, segue contabilità e sicurezza del cantiere."
    ],
    steps: [
      ["Due diligence tecnico-urbanistica", "titoli, conformità, vincoli, fattibilità e rischi"],
      ["Computo metrico e quadro economico", "budget realistico e confronto delle offerte"],
      ["Coordinamento della sicurezza", "PSC, verifica dei POS, verbali di sopralluogo CSE"],
      ["Contabilità e avanzamento", "SAL, varianti, chiusura lavori"]
    ],
    docs: ["Documenti dell'immobile o del lotto", "Obiettivo dell'operazione", "Progetti o preventivi esistenti"],
    outcome: [
      "Una relazione per decidere se procedere, rinegoziare o rinunciare",
      "Un quadro economico voce per voce",
      "Un cantiere documentato e in regola"
    ],
    faqs: [
      { q: "Lavorate da remoto?", a: "La due diligence documentale e i computi sì, in tutta Italia. Sopralluoghi, rilievi e cantieri li seguiamo in Lombardia." },
      { q: "Fate anche il coordinamento della sicurezza?", a: "Sì, come CSP e CSE ai sensi del D.Lgs. 81/2008, con verbali di sopralluogo e prescrizioni documentate." }
    ],
    related: ["verifica-conformita-immobile", "costruire-casa", "rilievi-laser-scanner"]
  },
  {
    slug: "rilievo-topografico-gnss",
    need: "rilievo",
    label: "Rilievo topografico GNSS",
    promise: "Il terreno misurato e inquadrato, pronto per progetto e pratiche",
    title: "Rilievo topografico del terreno con GNSS RTK",
    metaTitle: "Rilievo topografico e piano quotato con GNSS RTK – Como e Varese",
    metaDescription:
      "Rilievi planoaltimetrici di lotti e terreni con ricevitori GNSS RTK collegati alla rete SPIN3: piano quotato in DWG, coordinate e report di qualità punto per punto.",
    lead:
      "Misuriamo lotti, terreni e aree esterne con ricevitori GNSS RTK collegati alla rete di stazioni permanenti. Consegniamo il piano quotato in DWG e, per ogni punto, la precisione ottenuta.",
    image: "/img/complesso.webp",
    imageAlt: "Render di progetto di un complesso residenziale a Tradate",
    area: "Province di Como, Varese e Milano",
    problem: [
      "Un progetto di nuova costruzione, un piano attuativo o una verifica delle distanze partono dalle quote reali del terreno. Usare la sola mappa catastale o un rilievo vecchio porta a errori su volumi, distanze e scavi.",
      "Lo Studio rileva con ricevitori GNSS CHCNAV i89 collegati in tempo reale alla rete di stazioni permanenti SPIN3. Ogni punto viene registrato con le sue precisioni, così il rilievo resta verificabile anche a distanza di anni."
    ],
    steps: [
      ["Obiettivo e sistema di riferimento", "scopo del rilievo, area, punti fissi, sistema di coordinate richiesto"],
      ["Rilievo in campagna", "acquisizione GNSS RTK dei punti e, dove il segnale non arriva, integrazione con altri strumenti"],
      ["Controllo qualità", "verifica delle precisioni di ogni punto e dei punti ripetuti"],
      ["Restituzione", "piano quotato DWG, elenco coordinate, report di qualità e relazione tecnica"]
    ],
    docs: ["Indirizzo o estratto di mappa del lotto", "Scopo del rilievo (progetto, piano attuativo, verifica)", "Eventuali rilievi o progetti precedenti"],
    outcome: [
      "Un piano quotato affidabile su cui progettare",
      "Coordinate inquadrate nel sistema di riferimento richiesto",
      "Un report che documenta la precisione di ogni punto"
    ],
    faqs: [
      { q: "Che precisione ha un rilievo GNSS RTK?", a: "Dipende da copertura del cielo, collegamento alla rete e ostacoli vicini. Per questo non promettiamo un numero valido per tutti: ogni punto consegnato riporta la precisione effettivamente misurata." },
      { q: "Il rilievo serve anche per il catasto?", a: "Il rilievo è la base, ma frazionamenti e tipi mappali richiedono una procedura specifica verso l'Agenzia delle Entrate. Se serve la gestiamo noi: vedi frazionamenti e accatastamenti." },
      { q: "Fate anche tracciamenti in cantiere?", a: "Sì: riportiamo sul terreno i punti di progetto, come fili fissi e quote, prima e durante gli scavi." }
    ],
    related: ["catasto-frazionamenti-accatastamenti", "costruire-casa", "rilievi-laser-scanner"]
  },
  {
    slug: "catasto-frazionamenti-accatastamenti",
    need: "catasto",
    label: "Frazionamenti e accatastamenti",
    promise: "Catasto aggiornato, senza intoppi con l'Agenzia",
    title: "Frazionamenti, tipi mappali e accatastamenti",
    metaTitle: "Frazionamento, tipo mappale e accatastamento DOCFA",
    metaDescription:
      "Pratiche catastali con PREGEO e DOCFA: frazionamenti di terreni, tipi mappali, nuovi accatastamenti e variazioni delle planimetrie. Province di Como, Varese e Milano.",
    lead:
      "Dividiamo terreni, inseriamo in mappa i nuovi fabbricati e aggiorniamo planimetrie e rendite. Prima controlliamo che la situazione edilizia permetta di farlo.",
    image: "/img/bifamiliare.webp",
    imageAlt: "Render di progetto di una villa bifamiliare a Locate Varesino",
    area: "Province di Como, Varese e Milano",
    problem: [
      "Il Catasto ha due archivi: Terreni e Fabbricati. Per dividere un terreno o inserire in mappa un nuovo edificio si presenta un atto di aggiornamento con la procedura PREGEO; per accatastare o modificare un'unità immobiliare si usa la procedura DOCFA.",
      "Aggiornare il catasto non rende legittima un'opera. Per questo verifichiamo prima i titoli edilizi: una planimetria nuova su opere non autorizzate crea problemi alla prossima vendita."
    ],
    steps: [
      ["Verifica preliminare", "visure, mappe, planimetrie e titoli edilizi dell'immobile"],
      ["Rilievo", "rilievo topografico GNSS per terreni e fabbricati, rilievo metrico per gli interni"],
      ["Pratica catastale", "atto PREGEO per il Catasto Terreni, dichiarazione DOCFA per il Catasto Fabbricati"],
      ["Esito", "approvazione dell'Agenzia delle Entrate e consegna di visure e planimetrie aggiornate"]
    ],
    docs: ["Visura e planimetria catastale attuali", "Atto di provenienza", "Titoli edilizi, se disponibili", "Scopo della pratica (vendita, divisione, fine lavori)"],
    outcome: [
      "Mappa e planimetrie coerenti con lo stato reale e autorizzato",
      "Pratica seguita fino all'approvazione",
      "Visure aggiornate pronte per notaio o banca"
    ],
    faqs: [
      { q: "Che differenza c'è tra frazionamento e tipo mappale?", a: "Il frazionamento divide una particella di terreno in più parti. Il tipo mappale inserisce in mappa un fabbricato nuovo o ampliato ed è il passaggio che precede l'accatastamento con DOCFA." },
      { q: "Quando serve una variazione DOCFA?", a: "Quando cambiano la distribuzione interna, la consistenza o la destinazione d'uso di un'unità immobiliare, oppure quando la planimetria depositata non corrisponde allo stato reale e autorizzato." },
      { q: "Basta aggiornare il catasto per sistemare una difformità?", a: "No. Il catasto ha fini fiscali e descrittivi; la legittimità dipende dai titoli edilizi. Se c'è una difformità si valuta prima la sanatoria." }
    ],
    related: ["rilievo-topografico-gnss", "sanatoria-edilizia", "successione-immobili"]
  },
  {
    slug: "perizie-stime-immobiliari",
    need: "perizia",
    label: "Perizie e stime",
    promise: "Un parere tecnico chiaro, da usare quando conta",
    title: "Perizie tecniche e stime del valore degli immobili",
    metaTitle: "Perizia di stima immobiliare e perizie tecniche – Como e Varese",
    metaDescription:
      "Stime del valore di mercato, perizie su difetti, infiltrazioni e danni, consulenze tecniche di parte. Relazione motivata con metodo, fonti e limiti dichiarati.",
    lead:
      "Ti diamo una relazione motivata: cosa abbiamo verificato, con quale metodo, che cosa ne risulta e quali sono i limiti. Prima di iniziare chiariamo a cosa servirà il documento.",
    image: "/img/interni-tradate.webp",
    imageAlt: "Render di progetto degli interni di una villa a Tradate",
    area: "Province di Como, Varese e Milano",
    problem: [
      "Una stima per vendere, dividere un'eredità o trattare con la banca e una perizia su un'infiltrazione richiedono metodi diversi. La prima confronta l'immobile con compravendite simili della zona; la seconda ricostruisce cause e responsabilità dai rilievi in sopralluogo.",
      "Il valore della perizia dipende dall'uso che ne farai: un parere informale, una relazione da allegare a un accordo, una consulenza di parte in un procedimento o una perizia asseverata hanno forma e responsabilità diverse."
    ],
    steps: [
      ["Oggetto e finalità", "a cosa serve il documento, per chi, entro quando"],
      ["Documenti e sopralluogo", "titoli, catasto, misure, fotografie, eventuali prove"],
      ["Analisi", "comparabili di mercato per le stime, cause e soluzioni per i difetti"],
      ["Relazione", "esito motivato, metodo, fonti, allegati e limiti dichiarati"]
    ],
    docs: ["Indirizzo e dati catastali", "Scopo della perizia e scadenze", "Documenti già disponibili: atti, contratti, foto, corrispondenza"],
    outcome: [
      "Un documento leggibile da chi deve decidere",
      "Metodo e fonti dichiarati, verificabili",
      "Indicazioni sui passi successivi"
    ],
    faqs: [
      { q: "Che differenza c'è tra stima e perizia asseverata?", a: "La stima è una relazione tecnica firmata. La perizia asseverata è confermata con giuramento davanti a un ufficio giudiziario o a un notaio: serve quando lo richiede chi la riceve." },
      { q: "Fate consulenze tecniche di parte?", a: "Sì, nell'ambito delle competenze del geometra, affiancando il tuo avvocato con rilievi, analisi e osservazioni tecniche." },
      { q: "Quanto vale il mio immobile?", a: "Lo diciamo dopo aver visto immobile, documenti e compravendite comparabili. Una cifra data senza questi elementi non sarebbe una stima." }
    ],
    related: ["verifica-conformita-immobile", "successione-immobili", "due-diligence-immobiliare"]
  },
  {
    slug: "progetto-distribuzione-appartamento",
    need: "ristrutturare",
    label: "Studio distributivo",
    promise: "Scopri come trasformare i tuoi spazi prima di ristrutturare",
    title: "Studio distributivo dell'appartamento",
    metaTitle: "Studio distributivo appartamento: nuova disposizione degli spazi",
    metaDescription:
      "Hai appena acquistato casa o vuoi ripensare gli spazi? Studio preliminare con una o più alternative di distribuzione, vincoli da verificare e passi successivi.",
    lead:
      "Ti proponiamo una o più alternative di distribuzione degli spazi, con i criteri che le guidano e i vincoli da verificare. È il punto di partenza per decidere, prima di impegnarti nella ristrutturazione.",
    image: "/img/gallarate-linee.webp",
    imageAlt: "Disegno al tratto del progetto di un appartamento a Gallarate",
    area: "Province di Como, Varese e Milano; a distanza con planimetria e misure affidabili",
    problem: [
      "Spostare una cucina, ricavare una camera o un secondo bagno sembra semplice in pianta. Poi entrano in gioco scarichi, pareti portanti, aperture, rapporti di aerazione e illuminazione e regole del regolamento edilizio del Comune.",
      "Lo studio distributivo mette a confronto le alternative con questi vincoli in mente. Non è ancora un progetto esecutivo né una pratica: serve a scegliere la direzione giusta."
    ],
    steps: [
      ["Esigenze e stato attuale", "chi abita la casa, cosa manca, planimetria e misure"],
      ["Verifica dei vincoli", "strutture, impianti, aperture, requisiti del regolamento locale"],
      ["Alternative", "una o più proposte di distribuzione, con pro e contro"],
      ["Passi successivi", "titolo edilizio necessario, rilievo, stima dei costi"]
    ],
    docs: ["Planimetria, anche catastale", "Superficie e piano", "Le tue esigenze: stanze, bagni, cucina, luce"],
    outcome: [
      "Alternative concrete da confrontare",
      "I vincoli noti e quelli da verificare",
      "Una base per stimare costi e pratiche"
    ],
    faqs: [
      { q: "Lo studio distributivo è un progetto?", a: "È una fase preliminare. Per realizzare i lavori servono rilievo, progetto e titolo edilizio; lo studio ti aiuta a capire quale soluzione sviluppare." },
      { q: "Si può fare senza sopralluogo?", a: "Sì, partendo da una planimetria affidabile e dalle misure principali. Prima di passare al progetto verifichiamo lo stato reale con un rilievo." }
    ],
    related: ["stima-costi-ristrutturazione", "ristrutturare-casa", "rilievi-laser-scanner"]
  },
  {
    slug: "stima-costi-ristrutturazione",
    need: "ristrutturare",
    label: "Stima dei costi",
    promise: "Conosci il budget della ristrutturazione prima di chiedere preventivi",
    title: "Stima dei costi di ristrutturazione",
    metaTitle: "Stima costi ristrutturazione casa: quadro per categorie di lavori",
    metaDescription:
      "Quadro preliminare dei costi di ristrutturazione per categorie di lavori, con ipotesi dichiarate e intervallo realistico. Basato su computi di cantieri reali della zona.",
    lead:
      "Prima di chiedere preventivi alle imprese, ti diamo un quadro dei costi per categorie di lavori, con le ipotesi su cui si basa e un intervallo realistico.",
    image: "/img/azzate-linee.webp",
    imageAlt: "Disegno al tratto del progetto di un sottotetto ad Azzate",
    area: "Province di Como, Varese e Milano",
    problem: [
      "Le cifre al metro quadro che si trovano online sono medie larghe: non dicono cosa comprendono né per quale zona valgono. Il rischio è scoprire a cantiere aperto che il budget non basta.",
      "Lo Studio usa modelli di costo costruiti su computi metrici di cantieri reali della zona. La stima separa le opere da spese tecniche, oneri, IVA e imprevisti, così sai cosa stai confrontando."
    ],
    steps: [
      ["Ambito dei lavori", "superficie, stato attuale, impianti, finiture desiderate"],
      ["Quadro per categorie", "demolizioni, murature, impianti, finiture, serramenti e altre voci"],
      ["Voci a parte", "spese tecniche, oneri e diritti, IVA, imprevisti"],
      ["Passo successivo", "computo metrico estimativo per confrontare i preventivi delle imprese"]
    ],
    docs: ["Planimetria e superficie", "Foto dello stato attuale", "Elenco dei lavori che hai in mente"],
    outcome: [
      "Un intervallo di costo con ipotesi dichiarate",
      "Il peso di ogni categoria di lavori",
      "Una base per decidere priorità e finiture"
    ],
    faqs: [
      { q: "Che differenza c'è con un computo metrico?", a: "La stima preliminare lavora per categorie e intervalli. Il computo metrico estimativo misura ogni lavorazione e applica prezzi unitari: serve per gare tra imprese e controllo del cantiere." },
      { q: "La stima comprende i bonus fiscali?", a: "Indichiamo a parte IVA e possibili detrazioni, che dipendono dal tipo di intervento e dalla normativa in vigore al momento dei lavori." }
    ],
    related: ["progetto-distribuzione-appartamento", "ristrutturare-casa", "due-diligence-immobiliare"]
  },
  {
    slug: "direzione-lavori-sicurezza-cantieri",
    need: "impresa",
    label: "Direzione lavori e sicurezza",
    promise: "Un cantiere controllato, in regola e documentato",
    title: "Direzione lavori e coordinamento della sicurezza CSP/CSE",
    metaTitle: "Direzione lavori e coordinatore sicurezza CSP/CSE a Como e Varese",
    metaDescription:
      "Direzione lavori e coordinamento della sicurezza in progettazione ed esecuzione (D.Lgs. 81/2008) per privati, imprese e società immobiliari. Incarichi congiunti o separati.",
    lead:
      "Seguiamo il cantiere con due incarichi distinti, affidabili insieme o separatamente: la direzione lavori, che controlla che le opere siano eseguite come da progetto, e il coordinamento della sicurezza, che organizza il lavoro di più imprese nello stesso cantiere.",
    image: "/img/lavori/tcr-25.webp",
    imageAlt: "Render di progetto di un complesso residenziale a Tradate",
    area: "Province di Como, Varese e Milano",
    problem: [
      "Direzione lavori e sicurezza non sono la stessa prestazione. Il direttore dei lavori verifica che le opere corrispondano al progetto, ai titoli edilizi e al contratto; il coordinatore per la sicurezza organizza e controlla le condizioni di lavoro quando nel cantiere operano più imprese, anche non contemporaneamente.",
      "Il D.Lgs. 81/2008 pone obblighi precisi in capo al committente: nominare i coordinatori quando ne ricorrono i presupposti e verificare l'idoneità delle imprese. Un incarico scritto chiaro, con ruoli e responsabilità definiti, è il primo strumento di tutela."
    ],
    steps: [
      ["Inquadramento dell'intervento", "titolo edilizio, imprese previste, durata e fasi, per capire quali incarichi servono"],
      ["Coordinamento in progettazione (CSP)", "piano di sicurezza e coordinamento e fascicolo dell'opera, nei casi previsti"],
      ["Avvio del cantiere", "verifica dei piani operativi delle imprese, riunione di coordinamento, programma dei sopralluoghi"],
      ["Esecuzione (DL e CSE)", "sopralluoghi documentati, verbali, gestione delle varianti, stati di avanzamento se affidati"],
      ["Fine lavori", "documentazione finale di competenza, supporto ad accatastamento e agibilità"]
    ],
    docs: ["Progetto o descrizione dei lavori", "Titolo edilizio, se già rilasciato", "Imprese coinvolte o da selezionare", "Tempi previsti per l'avvio e la durata"],
    outcome: [
      "Un incarico scritto con prestazioni, responsabilità e calendario dei sopralluoghi",
      "Verbali di sopralluogo e di coordinamento sempre disponibili per committente e imprese",
      "Un unico riferimento tecnico in cantiere, anche se il progetto è di un altro professionista"
    ],
    faqs: [
      { q: "Quando serve il coordinatore per la sicurezza?", a: "In generale quando nel cantiere è prevista la presenza, anche non contemporanea, di più imprese esecutrici. Verifichiamo il tuo caso prima dell'avvio dei lavori, perché la nomina va fatta per tempo." },
      { q: "Potete seguire solo la sicurezza, o solo la direzione lavori?", a: "Sì. I due incarichi possono essere affidati insieme o separatamente, anche quando il progetto è di un altro professionista." },
      { q: "Lavorate anche per le imprese?", a: "Sì: affianchiamo imprese e società immobiliari con incarichi, responsabilità e fasi definiti per iscritto, comprese contabilità lavori e stati di avanzamento." },
      { q: "Ogni quanto venite in cantiere?", a: "La frequenza dei sopralluoghi si concorda nell'incarico in base alle fasi più delicate del lavoro. Ogni sopralluogo è documentato con un verbale." }
    ],
    related: ["computo-metrico-contabilita-lavori", "costruire-casa", "ristrutturare-casa"]
  },
  {
    slug: "computo-metrico-contabilita-lavori",
    need: "impresa",
    label: "Computi e gestione economica",
    promise: "Sai quanto costa, quanto hai speso e quanto manca",
    title: "Computo metrico, quadro economico e contabilità lavori",
    metaTitle: "Computo metrico estimativo, contabilità lavori e business plan immobiliare",
    metaDescription:
      "Computi metrici estimativi, confronto dei preventivi, quadro economico, business plan immobiliari e controllo dei costi in cantiere. Anche a distanza, in tutta Italia.",
    lead:
      "Prima di affidare i lavori ti aiutiamo a capire quanto spendere e a confrontare le offerte. A cantiere aperto verifichiamo quanto è stato speso, quanto resta da pagare e quanto costerà finire.",
    image: "/img/lavori/tvs-12.webp",
    imageAlt: "Render di progetto di una villa singola a Tradate, vista dall'alto",
    area: "Tutta Italia, partendo dagli elaborati di progetto",
    problem: [
      "Due preventivi con lo stesso totale possono comprendere lavori diversi: uno include demolizioni, smaltimenti e assistenze murarie, l'altro no. Senza un computo che misuri le quantità e descriva ogni voce, il confronto tra imprese è solo apparente.",
      "Durante il cantiere varianti e lavorazioni impreviste spostano il totale. Tenere distinti gli importi già spesi, gli impegni presi e i lavori ancora da affidare è l'unico modo per sapere in tempo se il budget regge."
    ],
    steps: [
      ["Analisi preliminare", "immobile, documenti disponibili e decisione da prendere"],
      ["Computo metrico estimativo", "quantità misurate sulle tavole e prezzi da prezzario o da analisi specifica"],
      ["Quadro economico", "opere, spese tecniche, oneri, IVA e riserva per imprevisti, con importi certi distinti dalle stime"],
      ["Confronto delle offerte", "quantità, prezzi e voci escluse nei preventivi delle imprese, voce per voce"],
      ["Controllo in cantiere", "SAL confrontati con il computo, effetto delle varianti, consuntivo finale"]
    ],
    docs: ["Planimetrie quotate o elaborati di progetto", "Capitolato o descrizione delle finiture", "Preventivi già ricevuti", "Contratti e ultimi SAL, se il cantiere è avviato"],
    outcome: [
      "Un computo leggibile da usare per chiedere offerte confrontabili",
      "Un quadro economico che separa costi certi, stime e imprevisti",
      "Per gli investitori, un business plan con scenari prudente, intermedio e favorevole"
    ],
    faqs: [
      { q: "Mi serve un computo o un business plan?", a: "Il computo stima il costo delle lavorazioni e serve a chiedere offerte alle imprese. Il business plan valuta l'intera operazione, dal prezzo di acquisto ai ricavi attesi, tenendo conto di tempi e capitale necessario." },
      { q: "Posso chiedere un computo per un immobile in un'altra regione?", a: "Sì. Nel primo messaggio indica il comune, i lavori previsti e gli elaborati disponibili: ti diciamo quali file condividere e se servono misure sul posto." },
      { q: "Potete intervenire a cantiere già avviato?", a: "Sì, se possiamo ricostruire le opere eseguite e gli impegni già assunti. Partiamo da contratti, preventivi approvati e ultimi SAL per stimare quanto resta da spendere." },
      { q: "Affiancate anche le imprese che preparano un'offerta?", a: "Sì: verifichiamo le quantità e analizziamo i prezzi in base a materiali, manodopera e mezzi. Acquisita la commessa, le stesse voci servono a seguirne i costi e valutare le varianti." }
    ],
    related: ["stima-costi-ristrutturazione", "direzione-lavori-sicurezza-cantieri", "due-diligence-immobiliare"]
  }
];

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  reviewed: boolean; // false = bozza: noindex e avviso visibile finché Marco non la rivede
  updated: string; // data ISO dell'ultima revisione
  sections: { h: string; p: string[] }[];
  faqs: Faq[];
  cta: string; // slug della pagina servizio collegata
};

export const GUIDES: Guide[] = [
  {
    slug: "vendere-casa-con-abuso-edilizio",
    title: "Si può vendere o comprare casa con un abuso edilizio?",
    metaTitle: "Vendere o comprare casa con un abuso edilizio: cosa sapere",
    metaDescription:
      "Quando l'atto è valido, cosa rischiano venditore e acquirente, perché verificare prima del preliminare e come si regolarizza. Guida di un geometra.",
    lead:
      "In molti casi l'atto di vendita resta valido anche con una difformità. Ma valido non significa senza rischi: per chi vende, per chi compra e per chi chiede un mutuo.",
    reviewed: false,
    updated: "2026-12-07",
    sections: [
      {
        h: "Validità dell'atto e regolarità dell'immobile sono due cose diverse",
        p: [
          "La legge richiede che nell'atto siano indicati gli estremi del titolo edilizio con cui l'immobile è stato costruito o modificato. Secondo l'orientamento delle Sezioni Unite della Cassazione (sentenza n. 8230 del 2019), l'atto è valido se il titolo indicato esiste davvero e si riferisce a quell'immobile, anche se l'immobile presenta difformità.",
          "La validità dell'atto, però, non sana nulla: la difformità resta sull'immobile e passa a chi compra, con le eventuali sanzioni e gli obblighi di regolarizzazione."
        ]
      },
      {
        h: "Cosa rischia chi vende e cosa rischia chi compra",
        p: [
          "Chi vende senza informare l'acquirente di difformità che conosce si espone a contestazioni e richieste di risarcimento. Chi compra eredita il problema: può non riuscire a ristrutturare, a ottenere un mutuo o a rivendere senza prima regolarizzare.",
          "Le banche, prima di concedere un mutuo, fanno valutare l'immobile da un perito: difformità rilevanti possono ridurre il valore riconosciuto o bloccare la pratica."
        ]
      },
      {
        h: "Perché la verifica va fatta prima del preliminare",
        p: [
          "Il preliminare vincola le parti. Scoprire una difformità dopo significa rinegoziare il prezzo, rinviare il rogito o affrontare un contenzioso. Una verifica tecnica fatta prima permette di decidere con i dati in mano: regolarizzare, scontare il costo dal prezzo o rinunciare.",
          "La verifica confronta tre cose: i titoli edilizi depositati in Comune, la planimetria catastale e lo stato reale misurato in sopralluogo."
        ]
      },
      {
        h: "Come si regolarizza",
        p: [
          "Dipende dal tipo di difformità. Alcune rientrano nelle tolleranze costruttive ed esecutive; altre si regolarizzano con una pratica in sanatoria e il pagamento di una sanzione; altre ancora non sono sanabili e vanno rimosse. Dopo la regolarizzazione edilizia si allinea il catasto.",
          "Non esiste una risposta valida per tutti: serve leggere i titoli dell'immobile e le regole del Comune."
        ]
      }
    ],
    faqs: [
      { q: "Il notaio controlla se ci sono abusi?", a: "Il notaio verifica i dati catastali e riporta in atto le dichiarazioni del venditore sui titoli edilizi, ma non esegue un sopralluogo tecnico. Per sapere se l'immobile corrisponde ai titoli serve un tecnico." },
      { q: "Basta che la planimetria catastale sia giusta?", a: "No. La conformità catastale non garantisce quella urbanistica: un'opera mai autorizzata può comparire in una planimetria aggiornata." }
    ],
    cta: "verifica-conformita-immobile"
  },
  {
    slug: "conformita-catastale-urbanistica",
    title: "Conformità catastale e conformità urbanistica: le differenze",
    metaTitle: "Conformità catastale e urbanistica: differenze e verifiche",
    metaDescription:
      "Cosa sono la conformità catastale e quella urbanistica, perché non coincidono, cosa serve per il rogito e in che ordine si sistemano.",
    lead:
      "Sono due verifiche diverse, fatte su archivi diversi, con conseguenze diverse. Confonderle è la causa più comune delle sorprese al rogito.",
    reviewed: false,
    updated: "2026-12-07",
    sections: [
      {
        h: "La conformità catastale",
        p: [
          "Riguarda la corrispondenza tra lo stato reale dell'immobile, la planimetria depositata al Catasto e i dati catastali. Dal 1° luglio 2010 negli atti di trasferimento dei fabbricati il venditore deve dichiarare questa conformità, che può essere sostituita dall'attestazione di un tecnico abilitato.",
          "Il Catasto ha funzione soprattutto fiscale e di identificazione: una planimetria aggiornata non dimostra che le opere siano state autorizzate."
        ]
      },
      {
        h: "La conformità urbanistica ed edilizia",
        p: [
          "Riguarda la corrispondenza tra l'immobile e i titoli edilizi rilasciati o depositati in Comune: licenze, concessioni, permessi, DIA, SCIA, CILA. È ciò che stabilisce lo stato legittimo dell'immobile.",
          "Per verificarla serve l'accesso agli atti in Comune e il confronto con lo stato reale."
        ]
      },
      {
        h: "In che ordine si sistemano",
        p: [
          "Prima si verifica la situazione edilizia, poi si aggiorna il catasto. Aggiornare la planimetria catastale di un'opera non autorizzata non la rende regolare e può creare un'incoerenza documentale.",
          "Se le difformità sono sanabili, si presenta la pratica in Comune e, a conclusione, si aggiorna il catasto."
        ]
      }
    ],
    faqs: [
      { q: "Per il rogito basta la conformità catastale?", a: "È obbligatoria, ma non sufficiente a garantire che l'immobile sia regolare dal punto di vista edilizio. Per questo è prudente verificare entrambe prima del preliminare." }
    ],
    cta: "verifica-conformita-immobile"
  },
  {
    slug: "salva-casa-tolleranze",
    title: "Salva Casa e tolleranze costruttive: cosa è cambiato",
    metaTitle: "Salva Casa e tolleranze costruttive: guida pratica",
    metaDescription:
      "Le tolleranze costruttive ed esecutive dopo il Decreto Salva Casa, a quali interventi si applicano e cosa resta da sanare con una pratica.",
    lead:
      "Il Decreto Salva Casa (D.L. 69/2024, convertito dalla L. 105/2024) non è un condono generale. Ha ampliato le tolleranze per le piccole difformità e semplificato alcune procedure.",
    reviewed: false,
    updated: "2026-12-07",
    sections: [
      {
        h: "Cosa sono le tolleranze costruttive",
        p: [
          "Sono piccoli scostamenti tra quanto autorizzato e quanto realizzato, entro percentuali stabilite dalla legge, che non costituiscono violazione edilizia. Riguardano misure come altezze, distacchi, cubatura e superfici.",
          "Per gli interventi realizzati entro il 24 maggio 2024 il Salva Casa ha introdotto soglie più ampie, crescenti al diminuire della superficie dell'unità immobiliare."
        ]
      },
      {
        h: "Cosa non rientra nelle tolleranze",
        p: [
          "Opere mai autorizzate, aumenti di volume o di superficie oltre le soglie, cambi d'uso non consentiti. In questi casi serve una pratica di regolarizzazione, quando l'opera è sanabile.",
          "Le sentenze dei tribunali amministrativi stanno precisando i limiti di applicazione: ogni caso va letto sui titoli reali."
        ]
      },
      {
        h: "Cosa fare se pensi di avere una difformità",
        p: [
          "Raccogli i titoli edilizi e la planimetria catastale, e fai misurare l'immobile. Solo dal confronto si capisce se lo scostamento rientra nelle tolleranze, se serve una pratica o se l'opera va rimossa."
        ]
      }
    ],
    faqs: [
      { q: "Il Salva Casa è un condono?", a: "No. Non sana gli abusi in generale: amplia le tolleranze e semplifica alcune procedure di regolarizzazione per le difformità minori." }
    ],
    cta: "sanatoria-edilizia"
  }
];

export const findService = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const findGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const linkLabel = (path: string) => {
  if (path.startsWith("guide/")) return findGuide(path.slice(6))?.title ?? path;
  return findService(path)?.label ?? path;
};
