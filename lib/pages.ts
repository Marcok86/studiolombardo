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
  motto?: string; // frase-guida della disciplina, sopra il catalogo delle prestazioni
  offerti?: { h?: string; items: string[] }[]; // catalogo completo delle prestazioni, ricavato dai preventivi d'incarico
};

export const SERVICES: ServicePage[] = [
  {
    slug: "verifica-conformita-immobile",
    need: "compravendita",
    label: "Stato legittimo e conformità",
    promise: "Compra, vendi o trasforma un immobile senza sorprese",
    title: "Stato legittimo e conformità, prima di comprare, vendere o ristrutturare",
    metaTitle: "Verifica dello stato legittimo e della conformità urbanistica e catastale",
    metaDescription:
      "Accesso agli atti, visure storiche, rilievo e confronto tra stato di fatto, titoli edilizi e catasto. Relazione scritta sulle difformità e sulle strade per regolarizzarle.",
    lead:
      "Una difformità scoperta dopo il preliminare costa tempo, soldi e a volte la vendita. Ricostruiamo la storia dell'immobile, lo misuriamo e confrontiamo realtà, titoli edilizi e catasto: ti diciamo per iscritto cosa è in regola e cosa no.",
    image: "/img/ctx/documenti.webp",
    imageAlt: "Pratiche edilizie d'archivio e planimetrie catastali sul tavolo dello Studio",
    motto: "Conoscere un immobile prima di acquistarlo, venderlo o trasformarlo.",
    offerti: [{ items: [
      "Accesso agli atti edilizi comunali",
      "Ricerche documentali e archivistiche",
      "Acquisizione dei titoli abilitativi pregressi",
      "Ricostruzione della storia urbanistico-edilizia",
      "Visure catastali attuali e storiche",
      "Verifica dello stato legittimo (art. 9-bis D.P.R. 380/2001)",
      "Verifica della conformità urbanistico-edilizia",
      "Verifica della corrispondenza catastale",
      "Confronto tra stato di fatto e stato autorizzato",
      "Individuazione delle difformità edilizie e catastali",
      "Valutazione delle procedure di regolarizzazione",
      "Assistenza tecnica alle compravendite"
    ] }],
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
    metaTitle: "Sanatoria edilizia e difformità: come regolarizzare un immobile",
    metaDescription:
      "Ricostruiamo lo stato legittimo, classifichiamo le difformità e scegliamo la procedura percorribile: tolleranze, accertamento di conformità, aggiornamento catastale.",
    lead:
      "Non tutte le difformità sono uguali. Alcune rientrano nelle tolleranze, altre si regolarizzano con una pratica, altre vanno rimosse. Prima di tutto capiamo con precisione in quale caso sei.",
    image: "/img/complesso.webp",
    imageAlt: "Render di progetto di un complesso residenziale a Tradate",
    area: "Province di Como, Varese e Milano",
    motto: "Ogni difformità ha la sua strada: prima si capisce quale.",
    offerti: [{ items: [
      "Ricostruzione dello stato legittimo",
      "Classificazione delle difformità edilizie",
      "Verifica delle tolleranze costruttive ed esecutive",
      "Accertamento di conformità e sanatorie",
      "Procedure semplificate del Decreto Salva Casa",
      "Compatibilità paesaggistica per opere in area vincolata",
      "Calcolo di sanzioni, oblazioni e oneri",
      "Progetto di adeguamento o rimozione delle opere non sanabili",
      "Aggiornamento catastale coerente con lo stato legittimo"
    ] }],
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
    motto: "Un solo referente, dal rilievo alle chiavi.",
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
      "Verifica del lotto, progetto, permesso di costruire, stima dei costi da computi reali, direzione lavori e sicurezza. Un solo referente, dal lotto alle chiavi.",
    lead:
      "Prima di comprare il terreno o firmare con un'impresa, capiamo cosa si può costruire e quanto costa davvero. Poi progettiamo, otteniamo i permessi e seguiamo il cantiere.",
    image: "/img/hero.webp",
    imageAlt: "Render di progetto di una villa singola a Tradate",
    area: "Province di Como, Varese e Milano",
    motto: "Dal lotto alle chiavi, con i costi chiari fin dall'inizio.",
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
      { q: "Fate anche i calcoli strutturali?", a: "Le strutture le progetta un ingegnere strutturista della nostra rete; lo Studio coordina tutti i professionisti e resta il tuo unico referente." },
      { q: "Quali relazioni specialistiche servono?", a: "Di solito relazione energetica (Legge 10), prevenzione del radon, relazione geologica e geotecnica, invarianza idraulica e progetto strutturale con denuncia sismica. Le coordiniamo noi; gli onorari degli specialisti li conosci e li approvi prima." }
    ],
    related: ["progettazione-architettonica", "urbanistica-pgt", "modellazione-3d-rendering"]
  },
  {
    slug: "rilievi-laser-scanner",
    need: "rilievo",
    label: "Laser scanner 3D SLAM",
    promise: "Il tuo edificio misurato in 3D, pronto per il progetto",
    title: "Rilievi laser scanner 3D SLAM, nuvole di punti e restituzione CAD",
    metaTitle: "Rilievo laser scanner SLAM e nuvola di punti",
    metaDescription:
      "Rilievi di edifici con scanner laser palmare SLAM e topografia GNSS RTK: nuvola di punti, piante, sezioni, prospetti DWG. Anche per studi tecnici e imprese.",
    lead:
      "Acquisiamo interi edifici camminando con uno scanner laser palmare e li inquadriamo con il GNSS RTK. Consegniamo nuvola di punti ed elaborati CAD al livello di dettaglio concordato.",
    image: "/img/ctx/rilievo-slam.webp",
    imageAlt: "Rilievo con laser scanner SLAM palmare in un appartamento da ristrutturare",
    area: "Lombardia; altre regioni su richiesta",
    motto: "Digitalizziamo la realtà per progettare su misure affidabili.",
    offerti: [{ items: [
      "Rilievi architettonici e geometrici",
      "Rilievi plano-altimetrici",
      "Rilievi con laser scanner 3D SLAM CHCNAV RS7",
      "Digitalizzazione di edifici e unità immobiliari",
      "Acquisizione di nuvole di punti tridimensionali",
      "Misure dirette integrative",
      "Registrazione e allineamento delle scansioni",
      "Post-processing, filtraggio e ottimizzazione dei dati",
      "Estrazione di sezioni orizzontali e verticali",
      "Restituzione vettoriale in CAD",
      "Piante, prospetti e sezioni dello stato di fatto",
      "Calcolo di superfici e consistenze",
      "Tavole comparative con progetti e catasto",
      "Consegna della nuvola in formato .LAS o .E57"
    ] }],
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
    related: ["rilievo-topografico-gnss", "modellazione-3d-rendering", "verifica-conformita-immobile"]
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
    promise: "Compra, vendi o investi conoscendo davvero l'immobile",
    title: "Due diligence immobiliare per chi compra, vende o investe",
    metaTitle: "Due diligence immobiliare tecnica e vendor due diligence",
    metaDescription:
      "Verifiche ipocatastali, rilievo laser scanner e GNSS, stato legittimo, regolarizzazioni catastali e relazione di conformità per il rogito. Anche vendor due diligence prima della vendita.",
    lead:
      "Per privati, società e investitori: prima di firmare ricostruiamo la situazione tecnica dell'immobile e ti diciamo dove sono i rischi. Per chi vende, prepariamo l'immobile prima di metterlo sul mercato.",
    image: "/img/complesso.webp",
    imageAlt: "Render di progetto di un complesso residenziale a Tradate",
    area: "Tutta Italia per la parte documentale; Lombardia per sopralluoghi e cantieri",
    motto: "Decidere sui fatti, non sulle supposizioni.",
    offerti: [{ items: [
      "Recupero e analisi della documentazione edilizia e catastale",
      "Verifiche ipocatastali",
      "Rilievo laser scanner dei fabbricati e GNSS delle aree esterne",
      "Attestazione dello stato legittimo",
      "Relazione tecnica di conformità per il rogito",
      "Vendor due diligence prima della messa in vendita",
      "Frazionamenti di aree pertinenziali e regolarizzazioni catastali",
      "APE delle unità da trasferire",
      "Fattibilità e costi di trasformazione per investitori"
    ] }],
    problem: [
      "In una compravendita il valore si difende prima del rogito: difformità non emerse, aree pertinenziali mai frazionate, planimetrie non aggiornate o vincoli trascurati possono bloccare l'atto o assorbire il margine di un'operazione.",
      "Lo Studio ricostruisce titoli e passaggi di proprietà, misura l'immobile con laser scanner e GNSS e mette tutto a confronto. Il risultato è una relazione utilizzabile da notaio, banca e controparte, con le regolarizzazioni necessarie già impostate."
    ],
    steps: [
      ["Documenti e verifiche ipocatastali", "titoli edilizi, atti, visure e mappe"],
      ["Rilievo", "laser scanner per i fabbricati, GNSS per le aree esterne"],
      ["Stato legittimo e conformità", "confronto tra realtà, titoli e catasto"],
      ["Relazione e regolarizzazioni", "criticità, condizioni per l'atto, pratiche catastali"]
    ],
    docs: ["Documenti dell'immobile o del lotto", "Obiettivo dell'operazione e scadenze", "Bozze di preliminare o di atto, se esistono"],
    outcome: [
      "Una relazione per decidere se procedere, rinegoziare o rinunciare",
      "Le regolarizzazioni catastali impostate prima del rogito",
      "Per chi vende: un immobile pronto per il mercato, senza sorprese in trattativa"
    ],
    faqs: [
      { q: "Lavorate da remoto?", a: "La parte documentale sì, in tutta Italia. Sopralluoghi e rilievi li seguiamo in Lombardia; altrove valutiamo caso per caso." },
      { q: "Cos'è la vendor due diligence?", a: "È la verifica fatta da chi vende, prima di mettere l'immobile sul mercato. Si scoprono e si risolvono le criticità in anticipo, e al rogito si arriva con una relazione di conformità già pronta." },
      { q: "Valutate anche la convenienza di un investimento?", a: "Sì: oltre alla conformità stimiamo costi e tempi degli interventi necessari, così il prezzo si può confrontare con il valore reale dell'operazione." }
    ],
    related: ["verifica-conformita-immobile", "sviluppo-immobiliare-imprese", "rilievi-laser-scanner"]
  },
  {
    slug: "rilievo-topografico-gnss",
    need: "rilievo",
    label: "Topografia GNSS RTK",
    promise: "Il terreno misurato e inquadrato, pronto per progetto e pratiche",
    title: "Rilievo topografico del terreno con GNSS RTK",
    metaTitle: "Rilievo topografico e piano quotato con GNSS RTK",
    metaDescription:
      "Rilievi planoaltimetrici di lotti e terreni con ricevitori GNSS RTK collegati alla rete SPIN3: piano quotato in DWG, coordinate e report di qualità punto per punto.",
    lead:
      "Misuriamo lotti, terreni e aree esterne con ricevitori GNSS RTK collegati alla rete di stazioni permanenti. Consegniamo il piano quotato in DWG e, per ogni punto, la precisione ottenuta.",
    image: "/img/ctx/gnss-lotto.webp",
    imageAlt: "Rilievo GNSS RTK di un lotto edificabile ai margini di un paese",
    area: "Province di Como, Varese e Milano",
    motto: "Ogni punto misurato, inquadrato e documentato.",
    offerti: [{ items: [
      "Rilievi plano-altimetrici di lotti e terreni",
      "Piani quotati e curve di livello",
      "Rilievo di confini, recinzioni e fabbricati esistenti",
      "Ricerca e verifica dei punti fiduciali",
      "Inquadramento sulla rete di stazioni permanenti SPIN3",
      "Rilievi celerimetrici con stazione totale",
      "Tracciamenti e picchettamenti di progetto",
      "Verifiche di distanze e quote in cantiere",
      "Report di qualità punto per punto",
      "Coordinate nel sistema di riferimento richiesto"
    ] }],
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
    label: "Frazionamenti e tipi mappali",
    promise: "Mappa e catasto aggiornati, senza intoppi con l'Agenzia",
    title: "Frazionamenti, tipi mappali e accatastamenti",
    metaTitle: "Frazionamento, tipo mappale e accatastamento DOCFA",
    metaDescription:
      "Pratiche catastali con PREGEO e DOCFA: frazionamenti di terreni, tipi mappali, nuovi accatastamenti e variazioni delle planimetrie.",
    lead:
      "Dividiamo terreni, inseriamo in mappa i nuovi fabbricati e aggiorniamo planimetrie e rendite. Prima controlliamo che la situazione edilizia permetta di farlo.",
    image: "/img/bifamiliare.webp",
    imageAlt: "Render di progetto di una villa bifamiliare a Locate Varesino",
    area: "Province di Como, Varese e Milano",
    motto: "Mappa, confini e unità immobiliari coerenti con la realtà.",
    offerti: [{ items: [
      "Ricerche catastali, mappe e intestazioni",
      "Frazionamenti di terreni e aree pertinenziali",
      "Tipi mappali per nuovi fabbricati e ampliamenti",
      "Atti di aggiornamento PREGEO",
      "Accatastamento di nuove unità con DOCFA",
      "Frazionamenti e fusioni di unità immobiliari",
      "Variazioni per diversa distribuzione o migliore rappresentazione",
      "Verifica e ricostruzione dei confini"
    ] }],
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
    metaTitle: "Perizia di stima immobiliare e perizie tecniche",
    metaDescription:
      "Stime del valore di mercato, perizie su difetti, infiltrazioni e danni, consulenze tecniche di parte. Relazione motivata con metodo, fonti e limiti dichiarati.",
    lead:
      "Ti diamo una relazione motivata: cosa abbiamo verificato, con quale metodo, che cosa ne risulta e quali sono i limiti. Prima di iniziare chiariamo a cosa servirà il documento.",
    image: "/img/interni-tradate.webp",
    imageAlt: "Render di progetto degli interni di una villa a Tradate",
    area: "Province di Como, Varese e Milano",
    motto: "Un parere tecnico motivato, con metodo e fonti dichiarati.",
    offerti: [{ items: [
      "Stime del valore di mercato",
      "Valutazioni per divisioni ereditarie e tra comproprietari",
      "Valutazioni a supporto di trattative e finanziamenti",
      "Perizie su difetti, infiltrazioni e danni",
      "Consulenze tecniche di parte (CTP)",
      "Perizie asseverate e giurate",
      "Calcolo di superfici e consistenze"
    ] }],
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
    slug: "direzione-lavori",
    need: "ristrutturare",
    label: "Direzione lavori",
    promise: "Un cantiere controllato, come da progetto e da contratto",
    title: "Direzione lavori e gestione tecnica del cantiere",
    metaTitle: "Direzione lavori per ristrutturazioni e nuove costruzioni",
    metaDescription:
      "Cronoprogramma, sopralluoghi documentati, controllo di materiali e lavorazioni, coordinamento di imprese e impiantisti, verifica dei SAL, varianti e chiusura del cantiere.",
    lead:
      "Il direttore dei lavori è il tuo tecnico in cantiere: verifica che le opere corrispondano al progetto, al capitolato e al contratto, coordina imprese e impiantisti e ti dice cosa pagare e quando.",
    image: "/img/ctx/cantiere-appartamento.webp",
    imageAlt: "Direttore dei lavori che verifica le nuove tramezzature in un appartamento in ristrutturazione",
    area: "Province di Como, Varese e Milano",
    motto: "Dal progetto alla sua concreta realizzazione.",
    offerti: [{ items: [
      "Direzione lavori architettonica",
      "Sopralluoghi periodici documentati",
      "Tracciamento delle opere",
      "Controllo qualitativo delle lavorazioni",
      "Verifica dei materiali rispetto al capitolato",
      "Verifica della conformità delle opere al progetto",
      "Coordinamento tecnico di imprese e installatori",
      "Cronoprogramma dei lavori",
      "Monitoraggio dei tempi di realizzazione",
      "Gestione tecnica delle varianti in corso d'opera",
      "Verifica delle lavorazioni prima dei pagamenti a SAL",
      "Accertamento dell'ultimazione delle opere",
      "Raccolta di certificazioni e dichiarazioni di conformità",
      "Verifica conclusiva di conformità delle opere"
    ] }],
    problem: [
      "In cantiere le decisioni si prendono ogni giorno: una quota da fissare, un materiale da sostituire, un impiantista che deve passare prima del cartongessista. Senza una regia tecnica, ogni scelta la fa chi è presente in quel momento, non necessariamente nel tuo interesse.",
      "La direzione lavori mette ordine: un programma condiviso, controlli documentati, pagamenti legati a ciò che è stato davvero eseguito. A fine lavori raccoglie certificazioni e dichiarazioni di conformità, indispensabili per chiudere le pratiche."
    ],
    steps: [
      ["Avvio", "cronoprogramma con impresa e impiantisti, verifica dei documenti di cantiere"],
      ["Controllo delle opere", "sopralluoghi, tracciamenti, verifica di materiali e lavorazioni"],
      ["Contabilità", "stati di avanzamento verificati prima di ogni pagamento, varianti valutate"],
      ["Chiusura", "ultimazione, certificazioni, verifica finale di conformità"]
    ],
    docs: ["Progetto e titolo edilizio", "Contratto e preventivi delle imprese", "Capitolato o descrizione delle finiture", "Tempi desiderati per inizio e fine lavori"],
    outcome: [
      "Un cronoprogramma condiviso con imprese e impiantisti",
      "Verbali di sopralluogo e SAL verificati prima di ogni pagamento",
      "A fine lavori: certificazioni raccolte e pratiche pronte per la chiusura"
    ],
    faqs: [
      { q: "Ogni quanto venite in cantiere?", a: "La frequenza dei sopralluoghi si concorda nell'incarico in base alle fasi più delicate del lavoro. Ogni sopralluogo è documentato con un verbale." },
      { q: "Potete dirigere i lavori di un progetto di un altro tecnico?", a: "Sì, dopo aver esaminato progetto, titolo edilizio e contratti. Assumiamo l'incarico con prestazioni e responsabilità definite per iscritto." },
      { q: "Chi controlla i pagamenti all'impresa?", a: "Prima di ogni pagamento verifichiamo lo stato di avanzamento rispetto al computo e al contratto. Paghi ciò che è stato eseguito, non ciò che è stato promesso." },
      { q: "La direzione lavori comprende la sicurezza?", a: "No, sono due incarichi distinti, che si possono affidare insieme o separatamente. Vedi il coordinamento della sicurezza." }
    ],
    related: ["coordinamento-sicurezza-cantieri", "computo-metrico-contabilita-lavori", "ristrutturare-casa"]
  },
  {
    slug: "coordinamento-sicurezza-cantieri",
    need: "impresa",
    label: "Coordinamento sicurezza",
    promise: "Un cantiere organizzato e in regola con il D.Lgs. 81/2008",
    title: "Coordinamento della sicurezza nei cantieri, in progettazione ed esecuzione",
    metaTitle: "Coordinatore della sicurezza CSP e CSE, PSC e notifica preliminare",
    metaDescription:
      "Coordinamento della sicurezza in progettazione ed esecuzione: PSC, stima dei costi della sicurezza, fascicolo dell'opera, notifica preliminare, verifica dei POS, sopralluoghi e verbali.",
    lead:
      "Quando in cantiere lavorano più imprese, anche in momenti diversi, il committente deve nominare un coordinatore per la sicurezza. Assumiamo il ruolo in progettazione e in esecuzione, con documenti e sopralluoghi tracciati.",
    image: "/img/ctx/sicurezza-cantiere.webp",
    imageAlt: "Coordinatore della sicurezza in un cantiere residenziale con ponteggi e reti di protezione",
    area: "Province di Como, Varese e Milano",
    motto: "La sicurezza come parte del modo di costruire.",
    offerti: [{ items: [
      "Coordinamento in fase di progettazione (CSP)",
      "Coordinamento in fase di esecuzione (CSE)",
      "Piani di Sicurezza e Coordinamento (PSC)",
      "Analisi e valutazione dei rischi di cantiere",
      "Analisi delle interferenze tra le lavorazioni",
      "Stima dei costi della sicurezza",
      "Fascicolo dell'opera",
      "Notifica preliminare agli organi di vigilanza",
      "Verifica di idoneità dei Piani Operativi di Sicurezza",
      "Sopralluoghi e verbali di coordinamento",
      "Aggiornamento della documentazione di sicurezza",
      "Coordinamento di imprese e lavoratori autonomi"
    ] }],
    problem: [
      "Il D.Lgs. 81/2008 attribuisce al committente obblighi precisi: nominare i coordinatori quando ne ricorrono i presupposti, verificare l'idoneità delle imprese, trasmettere la notifica preliminare nei casi previsti. Sono obblighi che restano in capo a chi commissiona i lavori, anche nei cantieri privati.",
      "Il coordinatore organizza le lavorazioni perché le imprese non si mettano in pericolo a vicenda, verifica i loro piani operativi e controlla in cantiere che le misure previste siano applicate. Ogni sopralluogo produce un verbale, con le eventuali prescrizioni."
    ],
    steps: [
      ["Inquadramento", "imprese previste, durata e fasi: quali incarichi e documenti servono"],
      ["Progettazione (CSP)", "piano di sicurezza e coordinamento, costi della sicurezza, fascicolo dell'opera"],
      ["Avvio del cantiere", "notifica preliminare, verifica dei POS, riunione di coordinamento"],
      ["Esecuzione (CSE)", "sopralluoghi con verbale, aggiornamento del PSC, prescrizioni"]
    ],
    docs: ["Progetto o descrizione dei lavori", "Imprese e lavoratori autonomi previsti", "Durata e fasi del cantiere", "Titolo edilizio, se già presentato"],
    outcome: [
      "Un piano di sicurezza su misura del cantiere, non un modello generico",
      "Verbali di sopralluogo e di coordinamento sempre disponibili",
      "Gli obblighi del committente gestiti nei tempi giusti"
    ],
    faqs: [
      { q: "Quando è obbligatorio il coordinatore?", a: "In generale quando è prevista la presenza, anche non contemporanea, di più imprese esecutrici. Va nominato prima dell'affidamento dei lavori: verifichiamo il tuo caso per tempo." },
      { q: "Che differenza c'è tra CSP e CSE?", a: "Il CSP prepara in fase di progetto il piano di sicurezza e coordinamento e il fascicolo dell'opera. Il CSE lo applica e lo aggiorna durante i lavori. Nei lavori privati sotto i 100.000 euro non soggetti a permesso di costruire, le funzioni del CSP le svolge il CSE." },
      { q: "Posso affidarvi solo la sicurezza?", a: "Sì. Il coordinamento è indipendente dalla direzione lavori e può essere affidato anche quando progetto e direzione sono di un altro professionista." },
      { q: "Lavorate anche per le imprese?", a: "Sì: per imprese e società immobiliari assumiamo il ruolo di coordinatore nei loro cantieri, con incarichi e responsabilità definiti per iscritto." }
    ],
    related: ["direzione-lavori", "sviluppo-immobiliare-imprese", "costruire-casa"]
  },
  {
    slug: "computo-metrico-contabilita-lavori",
    need: "impresa",
    label: "Gestione economica e appalti",
    promise: "Sai quanto costa, quanto hai speso e quanto manca",
    title: "Computi metrici, capitolati, appalti e controllo dei costi",
    metaTitle: "Computo metrico estimativo, contabilità lavori e business plan immobiliare",
    metaDescription:
      "Computi metrici estimativi, confronto dei preventivi, quadro economico, business plan immobiliari e controllo dei costi in cantiere. Anche a distanza, in tutta Italia.",
    lead:
      "Prima di affidare i lavori ti aiutiamo a capire quanto spendere e a confrontare le offerte. A cantiere aperto verifichiamo quanto è stato speso, quanto resta da pagare e quanto costerà finire.",
    image: "/img/lavori/tvs-12.webp",
    imageAlt: "Render di progetto di una villa singola a Tradate, vista dall'alto",
    area: "Tutta Italia, partendo dagli elaborati di progetto",
    motto: "Conoscere i costi, confrontare le offerte, governare l'investimento.",
    offerti: [{ items: [
      "Valutazione economica degli interventi",
      "Quadri economici di spesa",
      "Computi metrici estimativi su prezzari CCIAA",
      "Analisi delle quantità e delle lavorazioni",
      "Capitolati tecnici e descrittivi",
      "Definizione delle caratteristiche dei materiali",
      "Documentazione per le richieste di offerta",
      "Confronto tecnico-economico dei preventivi",
      "Assistenza nella scelta delle imprese",
      "Schemi di contratto d'appalto",
      "Modalità di contabilizzazione e pagamento a SAL",
      "Verifica dei costi delle varianti",
      "Verifica degli stati di avanzamento lavori",
      "Monitoraggio economico fino al consuntivo"
    ] }],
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
    related: ["stima-costi-ristrutturazione", "direzione-lavori", "sviluppo-immobiliare-imprese"]
  },
  {
    slug: "progettazione-architettonica",
    need: "ristrutturare",
    label: "Progettazione architettonica",
    promise: "Dall'idea al progetto, dentro le regole e dentro il budget",
    title: "Progettazione architettonica di case, appartamenti ed edifici",
    metaTitle: "Progettazione architettonica: ristrutturazioni, ampliamenti e nuove costruzioni",
    metaDescription:
      "Studi di fattibilità, soluzioni distributive, progetto preliminare e definitivo con verifiche urbanistiche, igienico-sanitarie, energetiche e di accessibilità. Coordinamento degli specialisti.",
    lead:
      "Un progetto vale se si può realizzare: rispetta le regole, sta nel budget e risponde a come vuoi vivere. Partiamo dal rilievo e dallo stato legittimo, disegniamo con te la soluzione e la verifichiamo punto per punto.",
    image: "/img/lavori/tvs-01.webp",
    imageAlt: "Render di progetto di una villa singola a Tradate",
    area: "Province di Como, Varese e Milano",
    motto: "Progettiamo spazi, trasformiamo esigenze in soluzioni concrete.",
    offerti: [{ items: [
      "Analisi delle esigenze della committenza",
      "Studi di fattibilità tecnico-edilizia",
      "Studio delle soluzioni distributive",
      "Progettazione preliminare e definitiva",
      "Progetti di ristrutturazione e ampliamento",
      "Demolizioni e ricostruzioni",
      "Ridistribuzione degli spazi interni",
      "Piante, sezioni, prospetti e particolari",
      "Verifiche igienico-sanitarie e aeroilluminanti",
      "Accessibilità e barriere architettoniche",
      "Coordinamento delle progettazioni specialistiche",
      "Varianti di progetto"
    ] }],
    problem: [
      "Un bel disegno non basta. Altezze minime, rapporti di aerazione e illuminazione, distanze, indici del piano comunale, barriere architettoniche, requisiti energetici e acustici decidono cosa si può davvero costruire. Scoprirlo a pratica depositata significa varianti, ritardi e costi.",
      "Per questo i nostri progetti nascono da un rilievo affidabile e dalla verifica dello stato legittimo, e vengono controllati sulle norme prima di diventare una pratica. Strutture e impianti li progettano professionisti della nostra rete, coordinati dallo Studio."
    ],
    steps: [
      ["Esigenze e fattibilità", "cosa ti serve, cosa permette l'immobile, quanto si può spendere"],
      ["Soluzione di massima", "una o più alternative da discutere insieme"],
      ["Progetto definitivo", "tavole quotate e verifiche normative complete"],
      ["Specialisti e pratica", "strutture, impianti ed energia coordinati, titolo edilizio"]
    ],
    docs: ["Atto di provenienza o dati catastali", "Planimetrie o progetti esistenti", "Le tue esigenze: spazi, stanze, tempi, budget indicativo", "Foto e riferimenti che ti piacciono"],
    outcome: [
      "Un progetto quotato, verificato sulle norme e pronto per la pratica",
      "Soluzioni discusse con te, con una revisione compresa",
      "Un solo referente anche per strutturista, termotecnico e impiantisti"
    ],
    faqs: [
      { q: "Che differenza c'è tra progetto preliminare e definitivo?", a: "Il preliminare fissa la soluzione e ne verifica la fattibilità, con una prima stima dei costi. Il definitivo la sviluppa in tutte le misure e le verifiche necessarie per ottenere il titolo edilizio." },
      { q: "Quante revisioni sono comprese?", a: "Le indichiamo per iscritto nell'incarico, di norma una sulla soluzione condivisa. Modifiche sostanziali successive si concordano prima, così non ci sono sorprese." },
      { q: "Progettate anche strutture e impianti?", a: "Li progettano professionisti abilitati della nostra rete, che coordiniamo noi. Tu hai un solo referente e un progetto coerente in tutte le sue parti." }
    ],
    related: ["ristrutturare-casa", "costruire-casa", "modellazione-3d-rendering"]
  },
  {
    slug: "modellazione-3d-rendering",
    need: "ristrutturare",
    label: "Modellazione 3D e render",
    promise: "Vedi la tua casa prima che esista",
    title: "Modellazione 3D e render fotorealistici",
    metaTitle: "Render fotorealistici e modellazione 3D di progetti edilizi",
    metaDescription:
      "Modelli tridimensionali costruiti su rilievo e progetto, render fotorealistici di interni ed esterni, confronto tra soluzioni, materiali e luce. Per privati, imprese e vendite sulla carta.",
    lead:
      "Una pianta dice dove sono le pareti; un render fa capire come si vivrà la casa. Costruiamo il modello 3D sulle misure del rilievo e sul progetto, così le immagini sono fedeli alla realtà.",
    image: "/img/interni-tradate.webp",
    imageAlt: "Render di progetto degli interni di una villa a Tradate",
    area: "Tutta Italia, partendo dagli elaborati di progetto",
    motto: "Vedere, capire e valutare un progetto prima di costruirlo.",
    offerti: [{ items: [
      "Modellazione tridimensionale architettonica",
      "Modelli ricostruiti da rilievo laser scanner",
      "Visualizzazione tridimensionale degli ambienti",
      "Render fotorealistici di interni ed esterni",
      "Confronto tra soluzioni distributive alternative",
      "Studio di materiali e finiture",
      "Simulazione della luce naturale e artificiale",
      "Arredi fissi e su misura",
      "Immagini ad alta risoluzione per presentazioni e vendita",
      "Supporto visivo alle scelte della committenza"
    ] }],
    problem: [
      "Molte scelte si sbagliano perché non si riescono a immaginare: un soggiorno che sulla carta sembra grande, un colore che con la luce da nord cambia, un'altezza che non convince. Correggerle in cantiere costa molto più che correggerle su un modello.",
      "Il nostro modello nasce dalle misure del rilievo e dalle tavole di progetto, non da un'idea approssimata. Per le imprese diventa anche uno strumento di vendita: immagini credibili per proporre le unità prima che siano costruite."
    ],
    steps: [
      ["Base del modello", "rilievo, tavole di progetto, riferimenti di materiali e arredi"],
      ["Modello 3D", "geometrie fedeli alle misure, viste concordate"],
      ["Materiali e luce", "finiture, colori, illuminazione naturale e artificiale"],
      ["Render", "immagini ad alta risoluzione, con le revisioni concordate"]
    ],
    docs: ["Progetto o rilievo, se esistono", "Riferimenti di materiali, colori e arredi", "Gli ambienti o le viste che ti interessano"],
    outcome: [
      "Render ad alta risoluzione degli ambienti concordati",
      "Alternative di materiali e finiture messe a confronto",
      "Immagini da usare per decidere, presentare o vendere"
    ],
    faqs: [
      { q: "Quante viste sono comprese?", a: "Il numero di viste si concorda nell'incarico in base agli ambienti e allo scopo. Per una ristrutturazione completa lavoriamo di solito sugli ambienti principali." },
      { q: "Potete fare i render del progetto di un altro tecnico?", a: "Sì, partendo dalle tavole in DWG o in PDF quotato. Se mancano misure affidabili, proponiamo prima un rilievo." },
      { q: "I render servono anche per vendere?", a: "Sì. Per imprese e sviluppatori prepariamo immagini di esterni e interni da usare in brochure e annunci, coerenti con il capitolato di vendita." }
    ],
    related: ["progettazione-architettonica", "rilievi-laser-scanner", "sviluppo-immobiliare-imprese"]
  },
  {
    slug: "pratiche-edilizie-catastali",
    need: "ristrutturare",
    label: "Pratiche edilizie e catastali",
    promise: "Il titolo giusto, depositato e seguito fino alla fine",
    title: "Pratiche edilizie e catastali, dall'avvio dei lavori all'agibilità",
    metaTitle: "Pratiche edilizie CILA, SCIA, permesso di costruire, DOCFA e agibilità",
    metaDescription:
      "Individuiamo il titolo abilitativo corretto, prepariamo e depositiamo CILA, SCIA e permessi di costruire, gestiamo integrazioni, varianti, fine lavori, DOCFA e segnalazione certificata di agibilità.",
    lead:
      "Ogni intervento ha il suo titolo edilizio, e sbagliarlo costa caro. Lo scegliamo sull'immobile e sul regolamento del tuo Comune, lo depositiamo noi come tecnici asseveranti e chiudiamo l'iter con catasto e agibilità.",
    image: "/img/lavori/bv-01.webp",
    imageAlt: "Render di progetto di una villa bifamiliare",
    area: "Province di Como, Varese e Milano; pratiche catastali in tutta Italia",
    motto: "Gestiamo la parte amministrativa dell'intervento, dall'inizio alla fine.",
    offerti: [
      { h: "Pratiche edilizie", items: [
        "Individuazione del titolo abilitativo",
        "Comunicazioni di inizio lavori asseverate (CILA)",
        "Segnalazioni certificate di inizio attività (SCIA)",
        "Permessi di costruire",
        "Relazioni tecniche asseverate",
        "Elaborati grafici autorizzativi",
        "Presentazione telematica allo sportello del Comune",
        "Gestione delle integrazioni documentali",
        "Varianti in corso d'opera",
        "Comunicazioni di fine lavori",
        "Segnalazioni certificate di agibilità (SCA)"
      ] },
      { h: "Pratiche catastali", items: [
        "Ricerche e consultazioni catastali",
        "Planimetrie ed elaborati planimetrici",
        "Aggiornamento delle planimetrie",
        "Denunce di variazione con DOCFA",
        "Consistenze, classamento e proposta di rendita",
        "Tipi mappali e frazionamenti con PREGEO",
        "Presentazione telematica degli atti di aggiornamento"
      ] }
    ],
    problem: [
      "CILA, SCIA, SCIA alternativa al permesso, permesso di costruire: la scelta dipende dal tipo di opere, da cosa cambia nell'edificio e dalle regole locali. Una pratica sbagliata può essere dichiarata inefficace, con lavori da sospendere e sanzioni.",
      "Anche la chiusura conta: fine lavori, aggiornamento catastale, dichiarazioni di conformità degli impianti, APE e agibilità. Se manca un pezzo, il problema riemerge alla prima vendita o alla prima richiesta di mutuo."
    ],
    steps: [
      ["Inquadramento", "opere previste, stato legittimo, regolamento comunale e vincoli"],
      ["Pratica edilizia", "modulistica, relazione asseverata, elaborati e deposito telematico"],
      ["Iter", "integrazioni, varianti, rapporti con l'Ufficio Tecnico"],
      ["Chiusura", "fine lavori, DOCFA, APE e agibilità"]
    ],
    docs: ["Indirizzo e dati catastali dell'immobile", "Descrizione dei lavori previsti o già eseguiti", "Titoli edilizi precedenti, se li hai", "Eventuale delibera condominiale"],
    outcome: [
      "Il titolo edilizio corretto per il tuo intervento",
      "Una pratica depositata e seguita fino alla conclusione",
      "Catasto, fine lavori e agibilità chiusi in modo coerente"
    ],
    faqs: [
      { q: "CILA, SCIA o permesso di costruire?", a: "Dipende da cosa cambia. Opere interne senza toccare le strutture: di norma CILA. Strutture, prospetti, volumi o destinazione d'uso: SCIA o permesso di costruire. La risposta definitiva arriva dopo aver visto immobile, titoli e regolamento comunale." },
      { q: "Quando serve la segnalazione di agibilità?", a: "Per le nuove costruzioni e per gli interventi che incidono su sicurezza, igiene, salubrità o risparmio energetico. Lo verifichiamo già in fase di progetto, così i documenti necessari si raccolgono durante i lavori." },
      { q: "Gestite anche immobili lontani?", a: "Gli adempimenti catastali sì, per via telematica in tutta Italia. Le pratiche edilizie richiedono di norma un sopralluogo: valutiamo caso per caso." }
    ],
    related: ["sanatoria-edilizia", "catasto-frazionamenti-accatastamenti", "efficienza-energetica-ape"]
  },
  {
    slug: "efficienza-energetica-ape",
    need: "ristrutturare",
    label: "Energia e certificazioni",
    promise: "Classe energetica e documenti in regola, con certificatori indipendenti",
    title: "Efficienza energetica, APE e relazioni Legge 10",
    metaTitle: "APE, relazione Legge 10 e riqualificazione energetica degli edifici",
    metaDescription:
      "Attestati di prestazione energetica tramite certificatori accreditati e indipendenti, relazioni Legge 10, diagnosi energetiche e distacco dal riscaldamento centralizzato, coordinati dallo Studio.",
    lead:
      "Classe energetica, relazione Legge 10, diagnosi: documenti obbligatori in molti interventi e decisivi per scegliere dove investire. Li coordiniamo con certificatori e termotecnici qualificati, nel rispetto dei requisiti di indipendenza.",
    image: "/img/ctx/copertura.webp",
    imageAlt: "Rifacimento di una copertura con nuovo isolamento termico",
    area: "Lombardia",
    motto: "Conoscere e migliorare le prestazioni energetiche degli edifici.",
    offerti: [{ items: [
      "Valutazione delle prestazioni energetiche",
      "Attestati di prestazione energetica (APE)",
      "Determinazione della classe energetica",
      "Raccolta e analisi della documentazione degli impianti",
      "Registrazione nel catasto energetico regionale CENED",
      "Relazioni tecniche Legge 10",
      "Diagnosi energetiche",
      "Verifiche termo-idrauliche",
      "Fattibilità del distacco dal riscaldamento centralizzato",
      "Coordinamento dei termotecnici e dei certificatori"
    ] }],
    problem: [
      "L'Attestato di Prestazione Energetica serve per vendere, affittare e chiudere molti interventi edilizi. In Lombardia va registrato nel catasto energetico regionale CENED e, nei casi previsti dalle regole regionali, deve essere redatto da un certificatore indipendente da chi ha progettato o diretto i lavori.",
      "Per questo lo Studio non si autocertifica: incarica e coordina certificatori accreditati e termotecnici, raccoglie la documentazione degli impianti e inserisce l'APE nella chiusura della pratica. Tu hai un solo referente, e i requisiti di legge restano rispettati."
    ],
    steps: [
      ["Documenti", "dati catastali, impianti, progetto e lavori previsti"],
      ["Professionista indipendente", "incarico al certificatore o al termotecnico qualificato"],
      ["Sopralluogo e calcolo", "classe energetica o relazione tecnica"],
      ["Registrazione", "inserimento nel catasto energetico e allegato alla pratica"]
    ],
    docs: ["Dati catastali dell'immobile", "Libretto e documentazione degli impianti", "Progetto o descrizione dei lavori, se previsti"],
    outcome: [
      "APE registrato nel catasto energetico regionale",
      "Relazioni energetiche coerenti con il progetto",
      "Un quadro chiaro degli interventi che migliorano la classe"
    ],
    faqs: [
      { q: "Perché l'APE non lo firma direttamente lo Studio?", a: "Quando lo Studio ha progettato o diretto i lavori, le regole regionali chiedono un certificatore indipendente. Lo incarichiamo e coordiniamo noi: il documento è valido e tu non devi cercare nessuno." },
      { q: "Serve l'APE per vendere o affittare?", a: "Sì: va consegnato e allegato agli atti di vendita e ai contratti di locazione, salvo i casi esclusi dalla legge. La classe energetica va indicata anche negli annunci." },
      { q: "Posso staccarmi dal riscaldamento centralizzato?", a: "In alcuni casi sì, ma servono verifiche tecniche e una relazione che dimostri che il distacco non crea squilibri all'impianto condominiale. È una prestazione specialistica che valutiamo a parte." }
    ],
    related: ["pratiche-edilizie-catastali", "ristrutturare-casa", "verifica-conformita-immobile"]
  },
  {
    slug: "autorizzazione-paesaggistica",
    need: "ristrutturare",
    label: "Paesaggistica e vincoli",
    promise: "Lavori in area vincolata, con l'autorizzazione giusta",
    title: "Autorizzazione paesaggistica e interventi in aree vincolate",
    metaTitle: "Autorizzazione paesaggistica semplificata e ordinaria, relazione paesaggistica",
    metaDescription:
      "Analisi dei vincoli, relazione paesaggistica, simulazioni dell'intervento e iter semplificato (D.P.R. 31/2017) o ordinario. Accertamento di compatibilità per opere già eseguite.",
    lead:
      "In un parco, vicino a un fiume o in un'area tutelata, anche rifare un tetto o cambiare i serramenti può richiedere un'autorizzazione paesaggistica. Verifichiamo i vincoli e prepariamo una pratica completa, che regga al primo esame.",
    image: "/img/ctx/paesaggio.webp",
    imageAlt: "Casa rurale ai margini di un parco fluviale",
    area: "Lombardia",
    motto: "Costruire bene dove il paesaggio è tutelato.",
    offerti: [{ items: [
      "Verifica dei vincoli paesaggistici e territoriali",
      "Lettura dei piani dei parchi e della pianificazione sovracomunale",
      "Relazione paesaggistica",
      "Documentazione fotografica con punti di ripresa",
      "Simulazioni dell'intervento nel contesto",
      "Studio di materiali, colori e finiture compatibili",
      "Autorizzazione paesaggistica semplificata (D.P.R. 31/2017)",
      "Autorizzazione paesaggistica ordinaria",
      "Accertamento di compatibilità (art. 167 D.Lgs. 42/2004)",
      "Rapporti con Comune, Commissione per il paesaggio ed enti gestori"
    ] }],
    problem: [
      "Sui territori tutelati si sommano regole diverse: il vincolo paesaggistico, il piano del parco, le norme del Comune e talvolta vincoli di altra natura, come quelli aeroportuali. Ogni ente può chiedere materiali, colori e soluzioni specifiche.",
      "Molti interventi minori seguono una procedura semplificata, altri quella ordinaria, alcuni sono esclusi. Capirlo prima evita mesi di attesa e progetti da rifare. Se le opere sono già state eseguite senza autorizzazione, serve un accertamento di compatibilità, possibile solo in casi limitati."
    ],
    steps: [
      ["Vincoli", "quali tutele gravano sull'immobile e quali enti sono coinvolti"],
      ["Procedura", "esclusione, autorizzazione semplificata od ordinaria"],
      ["Relazione e simulazioni", "contesto, progetto, materiali, fotoinserimenti"],
      ["Iter", "deposito, integrazioni, parere e conclusione"]
    ],
    docs: ["Indirizzo e dati catastali", "Descrizione dell'intervento", "Foto dell'edificio e del contesto", "Titoli edilizi precedenti, se li hai"],
    outcome: [
      "Il quadro completo dei vincoli sul tuo immobile",
      "Una pratica paesaggistica completa e motivata",
      "Un progetto compatibile, da realizzare senza sorprese"
    ],
    faqs: [
      { q: "Serve l'autorizzazione anche per rifare il tetto?", a: "Se l'immobile è in area vincolata e l'intervento cambia l'aspetto esteriore, spesso sì, almeno in forma semplificata. Se invece si ripristinano forme, materiali e colori esistenti, l'intervento può rientrare tra quelli esclusi. Lo verifichiamo sul tuo caso." },
      { q: "Quanto tempo serve?", a: "Dipende dalla procedura e dagli enti coinvolti: la semplificata ha tempi più brevi dell'ordinaria. Te li indichiamo all'inizio, insieme alla procedura applicabile." },
      { q: "Si può regolarizzare un'opera già fatta in area vincolata?", a: "Solo nei casi limitati previsti dalla legge, con l'accertamento di compatibilità paesaggistica. Verifichiamo prima se l'opera rientra in questi casi." }
    ],
    related: ["sanatoria-edilizia", "urbanistica-pgt", "ristrutturare-casa"]
  },
  {
    slug: "urbanistica-pgt",
    need: "impresa",
    label: "Urbanistica e PGT",
    promise: "Sai cosa puoi costruire, e come chiederlo al Comune",
    title: "Analisi urbanistiche, istanze e osservazioni al PGT",
    metaTitle: "Analisi urbanistica del lotto, istanze e osservazioni al PGT",
    metaDescription:
      "Capacità edificatoria, lettura di PGT, vincoli e regolamenti, istanze e osservazioni alle varianti del piano comunale con relazione urbanistica e rapporti con l'Ufficio Tecnico.",
    lead:
      "Il Piano di Governo del Territorio decide cosa si può costruire su ogni area. Lo leggiamo per te, valutiamo le possibilità del tuo terreno o edificio e, quando il Comune avvia una variante, prepariamo istanze e osservazioni motivate.",
    image: "/img/ctx/pgt.webp",
    imageAlt: "Tavola di azzonamento urbanistico sul tavolo di lavoro",
    area: "Lombardia",
    motto: "Capire cosa si può fare su un'area, e chiederlo nel modo giusto.",
    offerti: [{ items: [
      "Capacità edificatoria di lotti e immobili",
      "Lettura di PGT, regolamento edilizio e vincoli sovracomunali",
      "Verifica di distanze, altezze, indici e destinazioni",
      "Studi di fattibilità per nuove costruzioni e ampliamenti",
      "Istanze e osservazioni alle varianti del PGT",
      "Relazioni urbanistiche a supporto delle richieste",
      "Rilievo del lotto e dello stato dei luoghi",
      "Rilievi e analisi per piani attuativi",
      "Interlocuzione con l'Ufficio Tecnico comunale"
    ] }],
    problem: [
      "Indici, destinazioni d'uso, ambiti di trasformazione, fasce di rispetto: la classificazione di un'area nel PGT ne determina il valore. Un terreno può essere edificabile solo in parte, o con regole che ne cambiano la convenienza.",
      "Quando il Comune avvia una variante generale si apre una finestra per chiedere modifiche: riclassificazioni, correzioni, coerenza con lo stato dei luoghi. Un'istanza argomentata sul piano tecnico e depositata nei termini ha molte più possibilità di essere considerata."
    ],
    steps: [
      ["Analisi", "classificazione dell'area, indici, vincoli, stato dei luoghi"],
      ["Fattibilità", "cosa si può fare oggi e cosa ha senso chiedere"],
      ["Istanza o osservazione", "relazione urbanistica, elaborati, deposito nei termini"],
      ["Confronto con il Comune", "incontri e chiarimenti con l'Ufficio Tecnico"]
    ],
    docs: ["Estratto di mappa o dati catastali dell'area", "Obiettivo: costruire, vendere, valorizzare", "Eventuali avvisi del Comune sulla variante"],
    outcome: [
      "Una risposta chiara su cosa si può costruire",
      "Un'istanza o un'osservazione motivata, depositata nei termini",
      "Elementi tecnici per decidere se comprare, vendere o attendere"
    ],
    faqs: [
      { q: "Posso chiedere che il mio terreno diventi edificabile?", a: "Puoi presentare un'istanza o un'osservazione durante la variante del PGT. La decisione spetta al Comune: noi la rendiamo tecnicamente motivata e coerente con gli obiettivi del piano." },
      { q: "Quando si presentano le osservazioni?", a: "Nei termini fissati dal Comune dopo l'adozione della variante; le istanze preliminari si presentano invece all'avvio del procedimento. Conviene muoversi appena il Comune pubblica l'avviso." },
      { q: "Fate lo studio di fattibilità prima di comprare un terreno?", a: "Sì: verifichiamo indici, vincoli, distanze e oneri e ti diciamo cosa si può realisticamente costruire, prima che tu firmi." }
    ],
    related: ["costruire-casa", "rilievo-topografico-gnss", "sviluppo-immobiliare-imprese"]
  },
  {
    slug: "sviluppo-immobiliare-imprese",
    need: "impresa",
    label: "Sviluppo immobiliare per imprese",
    promise: "Dal lotto alle unità pronte al rogito, con un solo studio tecnico",
    title: "Assistenza tecnica a imprese e sviluppatori immobiliari",
    metaTitle: "Assistenza tecnica per imprese edili e operazioni di sviluppo immobiliare",
    metaDescription:
      "Fattibilità e piano economico, progetto e permessi, render per la vendita, direzione lavori e sicurezza, capitolato di vendita, frazionamenti, accatastamenti e agibilità delle unità.",
    lead:
      "Per imprese edili e società immobiliari seguiamo l'operazione per intero: dalla fattibilità del lotto alla consegna delle unità, con i documenti che servono per vendere e rogitare.",
    image: "/img/lavori/tcr-25.webp",
    imageAlt: "Render di progetto di un complesso residenziale a Tradate",
    area: "Lombardia",
    motto: "Un partner tecnico per chi costruisce e vende.",
    offerti: [{ items: [
      "Studi di fattibilità e piano economico di massima",
      "Rilievi topografici GNSS del lotto",
      "Progettazione preliminare e definitiva",
      "Coordinamento delle progettazioni specialistiche",
      "Permessi di costruire e SCIA",
      "Render di esterni e interni per la vendita",
      "Computi metrici, capitolati e confronto delle offerte",
      "Direzione lavori e coordinamento della sicurezza",
      "Assistenza tecnica nelle fasi critiche del cantiere",
      "Capitolato di vendita e supporto a proposte e preliminari",
      "Gestione tecnica delle personalizzazioni degli acquirenti",
      "Tipi mappali, frazionamenti e accatastamenti delle unità",
      "APE delle unità tramite certificatori indipendenti",
      "Fine lavori e segnalazione certificata di agibilità"
    ] }],
    problem: [
      "In un'operazione immobiliare tecnica e vendita corrono insieme: le unità si propongono sulla carta, gli acquirenti chiedono personalizzazioni, il cantiere deve chiudersi con catasto, APE e agibilità prima dei rogiti. Ogni ritardo tecnico pesa sui ricavi.",
      "Lo Studio affianca l'impresa in tutte le fasi con un unico referente: progetto e titoli, costi e capitolati, cantiere e sicurezza, poi frazionamenti, accatastamento delle singole unità e agibilità."
    ],
    steps: [
      ["Fattibilità", "rilievo del lotto, verifica urbanistica, piano economico"],
      ["Progetto e permessi", "progetto completo, specialisti coordinati, titolo edilizio"],
      ["Vendita sulla carta", "render, capitolato di vendita, supporto tecnico agli acquirenti"],
      ["Cantiere e consegna", "direzione lavori, sicurezza, accatastamenti, APE, agibilità"]
    ],
    docs: ["Dati del lotto o dell'immobile", "Obiettivo dell'operazione e tempi", "Progetti o studi già disponibili"],
    outcome: [
      "Un unico referente tecnico per tutta l'operazione",
      "Documentazione pronta per vendere sulla carta",
      "Unità accatastate, certificate e agibili per i rogiti"
    ],
    faqs: [
      { q: "Potete entrare in un'operazione già avviata?", a: "Sì, dopo aver esaminato progetto, titoli e stato del cantiere. Definiamo per iscritto quali fasi assumiamo e con quali responsabilità." },
      { q: "Seguite anche la parte commerciale?", a: "Non facciamo intermediazione. Prepariamo il capitolato di vendita e affianchiamo tecnicamente impresa e acquirenti su proposte, preliminari e personalizzazioni." },
      { q: "Lavorate con professionisti esterni?", a: "Sì: strutturisti, geologi, termotecnici e certificatori della nostra rete, coordinati dallo Studio. I loro onorari vengono quantificati e approvati prima dell'incarico." }
    ],
    related: ["costruire-casa", "computo-metrico-contabilita-lavori", "due-diligence-immobiliare"]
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
