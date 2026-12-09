// Le domande del masterplan che le schede servizio non coprivano ancora:
// a chi è rivolto, quando serve, cosa si rischia, cosa si riceve, da cosa dipendono tempi e costi.
// BOZZE da validare (validato: false): in produzione non compaiono finché Marco non le approva.
export type Scheda = {
  validato: boolean;
  perChi: string[];
  quando: string[];
  rischi: string[];
  consegne: string[];
  tempiCosti: string[];
};

export const SCHEDE: Record<string, Scheda> = {
  "verifica-conformita-immobile": {
    validato: false,
    perChi: ["Chi sta per comprare casa e vuole sapere cosa acquista", "Chi vende e vuole chiarire la situazione dell'immobile", "Chi deve ristrutturare e vuole verificare lo stato legittimo", "Agenzie e consulenti che chiedono un parere tecnico"],
    quando: ["Prima di firmare la proposta d'acquisto o il preliminare", "Prima di mettere in vendita l'immobile", "Prima di progettare lavori o presentare un titolo edilizio", "Quando planimetria e stato reale non coincidono"],
    rischi: ["Difformità scoperte dopo il preliminare, con la trattativa da riaprire", "Costi di regolarizzazione che nessuno aveva messo in conto", "Ritardi nei lavori se lo stato legittimo è da chiarire"],
    consegne: ["Relazione tecnica scritta sullo stato legittimo", "Confronto tra stato di fatto, titoli edilizi e catasto", "Elenco delle difformità con le possibili strade di regolarizzazione", "Esito del sopralluogo o del rilievo svolto in ogni verifica"],
    tempiCosti: ["Tempi del Comune per l'accesso agli atti", "Numero e anzianità delle pratiche da ricostruire", "Dimensione dell'immobile e necessità di un rilievo completo", "Scadenze di preliminare o rogito"]
  },
  "sanatoria-edilizia": {
    validato: false,
    perChi: ["Proprietari che hanno scoperto opere non autorizzate", "Chi deve vendere un immobile con difformità", "Eredi di immobili con una storia edilizia incompleta", "Chi ha ricevuto una richiesta di chiarimenti dal Comune"],
    quando: ["Quando una verifica ha trovato differenze tra stato reale e titoli", "Prima di una compravendita o di una divisione", "Prima di nuovi lavori sullo stesso immobile"],
    rischi: ["Immobile difficile da vendere o da dare in garanzia per un mutuo", "Sanzioni e, nei casi più gravi, ordini di ripristino", "Ritardi nelle nuove pratiche finché la difformità resta da chiarire"],
    consegne: ["Quadro dello stato legittimo con il rilievo delle difformità", "Valutazione di procedura, metodo e costi da discutere con te", "Elaborati e pratica seguita, se attuabile e concordata", "Indicazioni su demolizioni, modifiche o adeguamenti nei casi non sanabili"],
    tempiCosti: ["Tipo ed entità della difformità", "Procedura, istruttoria del Comune ed eventuale aggiornamento catastale", "Sanzioni e oneri dovuti al Comune, oltre al compenso tecnico", "Pareri di altri enti, se l'immobile ha vincoli"]
  },
  "ristrutturare-casa": {
    validato: false,
    perChi: ["Chi ha comprato casa e vuole ristrutturarla prima di entrarci", "Famiglie che vogliono rinnovare l'abitazione in cui vivono", "Chi vuole un solo referente per progetto, pratiche e cantiere", "Chi cerca lavori chiavi in mano con maestranze che conosciamo da anni"],
    quando: ["Prima di chiedere preventivi alle imprese", "Dopo il rogito, per avviare progetto e pratiche", "Quando i lavori toccano impianti, pareti o parti comuni"],
    rischi: ["Preventivi non confrontabili e costi che crescono in corso d'opera", "Lavori avviati senza il titolo edilizio corretto", "Agevolazioni fiscali perse per documenti mancanti"],
    consegne: ["Rilievo e progetto dello stato futuro", "Stima o computo e contratti con le imprese, secondo l'incarico", "Pratiche edilizie e catastali, se incluse nel preventivo", "Documenti della direzione lavori e di fine lavori, se inclusi"],
    tempiCosti: ["Superficie e numero di ambienti coinvolti", "Interventi su impianti, strutture o parti comuni", "Stato legittimo da verificare o regolarizzare", "Titolo edilizio necessario e relativi tempi"]
  },
  "costruire-casa": {
    validato: false,
    perChi: ["Chi possiede un terreno e vuole capire cosa può costruire", "Chi sta valutando l'acquisto di un lotto", "Famiglie che vogliono una casa su misura con costi chiari"],
    quando: ["Prima di acquistare il terreno", "Prima di definire il progetto con un'impresa", "Quando servono superfici realizzabili e costi attendibili"],
    rischi: ["Un terreno che non consente la casa immaginata", "Costi di costruzione sottostimati", "Progetti da rifare per vincoli o regole scoperti tardi"],
    consegne: ["Verifica urbanistica del lotto", "Prima proposta progettuale con superfici e volumi", "Studio di fattibilità con i costi di sviluppo voce per voce", "Progetto e documenti per il titolo edilizio, nelle fasi successive"],
    tempiCosti: ["Regole urbanistiche e vincoli del lotto", "Dimensioni e complessità della casa", "Rilievo topografico del terreno", "Oneri comunali e pareri di altri enti"]
  },
  "rilievi-laser-scanner": {
    validato: false,
    perChi: ["Progettisti che devono partire da misure affidabili", "Imprese che devono verificare geometrie e quantità", "Proprietari di edifici complessi o senza disegni aggiornati", "Geometri, architetti e ingegneri che cercano un rilievo per conto terzi"],
    quando: ["Prima di progettare su un edificio esistente", "Quando i disegni disponibili non sono affidabili", "Quando servono sezioni, prospetti o un modello 3D"],
    rischi: ["Progetti basati su misure sbagliate e varianti in cantiere", "Quantità e costi stimati male", "Sopralluoghi ripetuti per misure mancanti"],
    consegne: ["Nuvola di punti in formato LAS o E57", "Piante, sezioni e prospetti in DWG e PDF", "Relazione su metodo e precisione inclusa nella consegna", "Inquadramento con GNSS, se richiesto"],
    tempiCosti: ["Superficie e numero di piani", "Accessibilità e complessità degli ambienti", "Livello di dettaglio degli elaborati", "Inquadramento e formati di consegna"]
  },
  "successione-immobili": {
    validato: false,
    perChi: ["Eredi che devono presentare la dichiarazione di successione", "Eredi che vivono lontano dagli immobili", "Chi deve dividere o vendere un immobile ereditato"],
    quando: ["Dopo il decesso, entro i termini previsti per la dichiarazione", "Prima di vendere o dividere l'immobile ereditato", "Quando il catasto non riporta i dati corretti"],
    rischi: ["Sanzioni per ritardi o omissioni", "Volture non eseguite e intestazioni non aggiornate", "Vendite rallentate da difformità ereditate"],
    consegne: ["Dichiarazione di successione presentata", "Volture catastali", "Verifica della situazione catastale degli immobili", "Indicazioni sui passi successivi: vendita, divisione, regolarizzazione"],
    tempiCosti: ["Numero di immobili e di eredi", "Presenza di un testamento", "Situazione catastale degli immobili", "Immobili in comuni o province diversi"]
  },
  "due-diligence-immobiliare": {
    validato: false,
    perChi: ["Investitori e imprese che acquistano immobili o lotti", "Proprietari che preparano una vendita importante", "Consulenti che chiedono un quadro tecnico completo"],
    quando: ["Prima di un'offerta vincolante", "Prima della firma di preliminari o accordi", "Quando un immobile ha una storia complessa"],
    rischi: ["Costi nascosti che emergono dopo l'acquisto", "Valori sovrastimati per vincoli o difformità", "Tempi dell'operazione che saltano"],
    consegne: ["Rapporto tecnico su conformità edilizia, catastale e urbanistica", "Quadro dei vincoli", "Elenco delle criticità con tempi e costi stimati per risolverle", "Documentazione raccolta e ordinata per la trattativa"],
    tempiCosti: ["Numero e dimensione degli immobili", "Documentazione già disponibile", "Tempi degli enti per l'accesso agli atti", "Profondità dell'analisi richiesta"]
  },
  "rilievo-topografico-gnss": {
    validato: false,
    perChi: ["Proprietari di lotti da progettare o frazionare", "Progettisti che hanno bisogno di un piano quotato", "Imprese e lottizzanti per piani attuativi"],
    quando: ["Prima del progetto di un nuovo edificio", "Prima di un frazionamento o di un piano attuativo", "Quando confini e quote vanno verificati"],
    rischi: ["Progetti costruiti su quote e superfici sbagliate", "Contestazioni sui confini", "Pratiche respinte per dati non coerenti"],
    consegne: ["Piano quotato in DWG e PDF", "Elenco dei punti con le coordinate", "Relazione su metodo e precisioni", "Inquadramento sulla mappa catastale"],
    tempiCosti: ["Estensione e accessibilità del lotto", "Vegetazione e ricezione del segnale satellitare", "Numero di punti e dettagli richiesti", "Inquadramento catastale"]
  },
  "catasto-frazionamenti-accatastamenti": {
    validato: false,
    perChi: ["Proprietari che devono vendere o dividere", "Chi ha concluso lavori che cambiano l'immobile", "Eredi che dividono un terreno o un fabbricato"],
    quando: ["Dopo lavori che modificano planimetria o consistenza", "Prima di vendere una parte di un lotto", "Quando mappa o planimetria non corrispondono alla realtà"],
    rischi: ["Atti di vendita rinviati", "Planimetrie non conformi al momento del rogito", "Rendite errate e imposte calcolate male"],
    consegne: ["Rilievo dell'area o dell'immobile", "Pratica Pregeo o Docfa presentata all'Agenzia delle Entrate", "Nuove planimetrie e visure aggiornate", "Ricevute di approvazione"],
    tempiCosti: ["Tipo di pratica: tipo mappale, frazionamento, accatastamento, variazione", "Numero di unità", "Rilievo topografico necessario", "Tributi catastali dovuti"]
  },
  "perizie-stime-immobiliari": {
    validato: false,
    perChi: ["Privati che devono conoscere il valore di un immobile", "Eredi e comproprietari in una divisione", "Avvocati e parti in una controversia tecnica", "Imprese per bilanci e operazioni"],
    quando: ["Prima di vendere, comprare o dividere", "In una successione o in una separazione", "In una controversia tecnica"],
    rischi: ["Prezzi fuori mercato", "Divisioni contestate", "Posizioni deboli in una trattativa o in giudizio"],
    consegne: ["Perizia scritta con metodo e comparabili", "Documentazione fotografica", "Asseverazione o giuramento, se richiesti", "Allegati tecnici e catastali"],
    tempiCosti: ["Scopo della perizia", "Numero e tipologia degli immobili", "Documenti disponibili", "Necessità di giuramento"]
  },
  "progetto-distribuzione-appartamento": {
    validato: false,
    perChi: ["Chi sta per comprare casa e vuole capire cosa si può fare", "Chi vuole ristrutturare e ha più idee da confrontare", "Famiglie con esigenze che cambiano"],
    quando: ["Prima dell'acquisto", "Prima di chiedere preventivi", "Prima del progetto definitivo"],
    rischi: ["Acquistare una casa che non si adatta alle proprie esigenze", "Lavori impostati su una distribuzione non verificata", "Demolizioni e rifacimenti evitabili"],
    consegne: ["Rilievo o verifica della planimetria", "Soluzioni distributive a confronto", "Tavola arredata e quotata", "Indicazioni su fattibilità e pratiche"],
    tempiCosti: ["Superficie e numero di ambienti", "Numero di soluzioni da studiare", "Rilievo necessario", "Render o modello 3D aggiuntivi"]
  },
  "stima-costi-ristrutturazione": {
    validato: false,
    perChi: ["Chi vuole conoscere il budget prima di decidere", "Chi deve chiedere un mutuo o un finanziamento", "Chi vuole confrontare preventivi diversi"],
    quando: ["Prima di acquistare una casa da ristrutturare", "Prima di contattare le imprese", "Quando i preventivi ricevuti sono molto diversi"],
    rischi: ["Budget insufficiente scoperto a lavori iniziati", "Preventivi non confrontabili", "Extra e varianti non previsti"],
    consegne: ["Stima dei costi per categorie di lavoro", "Elenco delle voci con quantità", "Indicazioni su priorità e alternative", "Base per chiedere preventivi confrontabili"],
    tempiCosti: ["Superficie e lavori previsti", "Livello delle finiture", "Stato di impianti e strutture", "Dettaglio richiesto: stima sintetica o computo metrico"]
  },
  "direzione-lavori": {
    validato: false,
    perChi: ["Committenti privati con un titolo edilizio da realizzare", "Imprese e sviluppatori immobiliari", "Condomini con lavori sulle parti comuni"],
    quando: ["Dall'inizio alla fine dei lavori", "Quando il titolo edilizio richiede un direttore dei lavori", "Quando servono controlli su qualità, tempi e costi"],
    rischi: ["Opere non conformi al progetto", "Contabilità poco chiara e contestazioni con l'impresa", "Documenti di fine lavori incompleti"],
    consegne: ["Verbali di sopralluogo", "Contabilità e stati di avanzamento", "Comunicazioni di inizio e fine lavori", "Varianti, se necessarie"],
    tempiCosti: ["Durata e dimensione del cantiere", "Numero di imprese", "Frequenza dei sopralluoghi", "Contabilità richiesta"]
  },
  "coordinamento-sicurezza-cantieri": {
    validato: false,
    perChi: ["Committenti di lavori in cui operano più imprese", "Imprese e condomini", "Responsabili dei lavori"],
    quando: ["Quando è prevista la presenza di più imprese, anche non contemporanea", "In fase di progetto per il coordinatore in progettazione", "Durante i lavori per il coordinatore in esecuzione"],
    rischi: ["Sanzioni a carico del committente e del responsabile dei lavori", "Rischi interferenti tra imprese non gestiti", "Sospensioni del cantiere"],
    consegne: ["Piano di sicurezza e coordinamento", "Fascicolo dell'opera", "Verbali di sopralluogo e di coordinamento", "Verifica dei piani operativi delle imprese"],
    tempiCosti: ["Durata e complessità del cantiere", "Numero di imprese", "Frequenza dei sopralluoghi", "Lavorazioni a rischio particolare: quota, scavi, demolizioni"]
  },
  "computo-metrico-contabilita-lavori": {
    validato: false,
    perChi: ["Committenti che vogliono confrontare offerte", "Imprese e sviluppatori", "Condomini"],
    quando: ["Prima di scegliere l'impresa", "Durante i lavori, per gli stati di avanzamento", "A fine lavori, per il conto finale"],
    rischi: ["Offerte non confrontabili", "Pagamenti scollegati dal lavoro eseguito", "Contestazioni sul conto finale"],
    consegne: ["Computo metrico estimativo", "Capitolato e confronto delle offerte", "Stati di avanzamento lavori", "Conto finale"],
    tempiCosti: ["Dimensione dell'intervento", "Dettaglio del progetto disponibile", "Numero di stati di avanzamento", "Numero di imprese"]
  },
  "progettazione-architettonica": {
    validato: false,
    perChi: ["Privati che costruiscono o trasformano casa", "Imprese e investitori", "Chi ha già un'idea e cerca chi la porti in progetto"],
    quando: ["Prima di chiedere preventivi e titoli edilizi", "Quando bisogna capire cosa consentono le regole", "Quando serve un progetto chiaro per imprese e banche"],
    rischi: ["Progetti non autorizzabili", "Costi fuori budget", "Varianti in cantiere"],
    consegne: ["Studio di fattibilità", "Progetto preliminare e definitivo con tavole", "Render, se previsti", "Progetto per il titolo edilizio"],
    tempiCosti: ["Dimensione e complessità dell'intervento", "Regole urbanistiche e vincoli", "Numero di revisioni", "Altri professionisti da coinvolgere: strutture, impianti, energia"]
  },
  "modellazione-3d-rendering": {
    validato: false,
    perChi: ["Privati che vogliono vedere il progetto prima di costruire", "Imprese e agenzie che vendono su progetto", "Progettisti che devono presentare un'idea"],
    quando: ["Prima di scegliere tra più soluzioni", "Prima di avviare la vendita", "Per presentare un progetto a clienti o enti"],
    rischi: ["Materiali e finiture scelti senza vederli insieme", "Vendite più lente senza immagini chiare", "Incomprensioni con imprese e acquirenti"],
    consegne: ["Modello 3D", "Render di esterni e interni ad alta risoluzione", "Viste per annunci e presentazioni", "Revisioni concordate"],
    tempiCosti: ["Numero di viste", "Dettaglio di arredi e materiali", "Disponibilità del progetto", "Numero di revisioni"]
  },
  "pratiche-edilizie-catastali": {
    validato: false,
    perChi: ["Privati che devono eseguire lavori", "Imprese", "Condomini"],
    quando: ["Prima dell'inizio dei lavori", "Quando i lavori cambiano la planimetria", "Alla fine dei lavori"],
    rischi: ["Sanzioni per lavori senza titolo", "Lavori sospesi", "Difficoltà a vendere o a ottenere agevolazioni fiscali"],
    consegne: ["Scelta del titolo corretto: CILA, SCIA o permesso di costruire", "Elaborati e relazioni", "Pratica depositata e seguita", "Variazione catastale e fine lavori"],
    tempiCosti: ["Tipo di titolo edilizio", "Complessità dell'intervento", "Pareri di altri enti", "Diritti e oneri comunali"]
  },
  "efficienza-energetica-ape": {
    validato: false,
    perChi: ["Chi vende o affitta un immobile", "Chi ristruttura e vuole migliorare la classe energetica", "Chi deve chiudere i lavori con la documentazione energetica"],
    quando: ["Prima di pubblicare l'annuncio di vendita o di affitto", "Prima di progettare interventi di efficienza", "A fine lavori"],
    rischi: ["Sanzioni per l'assenza dell'attestato in vendite e locazioni", "Interventi poco efficaci", "Documenti mancanti a fine lavori"],
    consegne: ["Attestato di prestazione energetica tramite certificatore indipendente", "Analisi degli interventi di miglioramento", "Relazioni energetiche di progetto, se necessarie", "Coordinamento con gli impiantisti"],
    tempiCosti: ["Superficie e tipologia dell'immobile", "Documentazione degli impianti", "Tipo di documento richiesto", "Sopralluoghi necessari"]
  },
  "autorizzazione-paesaggistica": {
    validato: false,
    perChi: ["Proprietari di immobili in aree vincolate", "Chi ristruttura o costruisce in zone tutelate", "Imprese"],
    quando: ["Prima di lavori che cambiano l'aspetto esteriore in un'area vincolata", "Prima del titolo edilizio", "Quando si scopre un vincolo"],
    rischi: ["Lavori non autorizzabili", "Sanzioni e obbligo di ripristino", "Titolo edilizio inefficace senza autorizzazione"],
    consegne: ["Verifica dei vincoli", "Relazione paesaggistica", "Fotoinserimenti ed elaborati grafici", "Pratica presentata e seguita"],
    tempiCosti: ["Tipo di procedura: semplificata o ordinaria", "Tempi della commissione per il paesaggio e della Soprintendenza", "Complessità dell'intervento", "Elaborati e fotoinserimenti richiesti"]
  },
  "urbanistica-pgt": {
    validato: false,
    perChi: ["Proprietari di aree", "Chi vuole costruire o valorizzare un terreno", "Imprese"],
    quando: ["Prima di comprare un terreno", "Durante una variante al piano di governo del territorio", "Quando si vuole cambiare destinazione d'uso"],
    rischi: ["Acquistare un'area non edificabile", "Perdere l'occasione di una variante", "Progetti non conformi"],
    consegne: ["Analisi della destinazione urbanistica", "Relazione sulle possibilità edificatorie", "Istanze e osservazioni al piano", "Assistenza nel confronto con il Comune"],
    tempiCosti: ["Complessità delle norme di piano", "Numero di aree", "Tempi del Comune", "Elaborati richiesti"]
  },
  "sviluppo-immobiliare-imprese": {
    validato: false,
    perChi: ["Imprese di costruzione", "Investitori e sviluppatori", "Proprietari di aree"],
    quando: ["Dalla valutazione del lotto", "Per tutta la durata dell'operazione", "Fino al rogito delle unità"],
    rischi: ["Operazioni non sostenibili", "Ritardi tra pratiche, cantiere e vendite", "Unità non pronte al rogito"],
    consegne: ["Fattibilità tecnica ed economica", "Progetto e titoli edilizi", "Direzione lavori, sicurezza e contabilità", "Accatastamenti e documenti per il rogito"],
    tempiCosti: ["Dimensione dell'operazione", "Numero di unità", "Durata del cantiere", "Servizi richiesti"]
  }
};
