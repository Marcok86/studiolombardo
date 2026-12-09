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
    validato: true,
    perChi: ["Chi sta per acquistare un immobile e vuole verificarne la regolarità", "Proprietari che vendono e vogliono documentare la conformità dell'immobile", "Chi deve progettare lavori e ha bisogno di uno stato legittimo certo", "Agenzie immobiliari e consulenti che richiedono un parere tecnico"],
    quando: ["Prima di firmare la proposta d'acquisto o il preliminare", "Prima di mettere in vendita l'immobile", "Prima di progettare lavori o presentare un titolo edilizio", "Quando la planimetria catastale non corrisponde allo stato dei luoghi"],
    rischi: ["Difformità emerse dopo il preliminare, con la trattativa da rinegoziare", "Costi di regolarizzazione non considerati nel prezzo", "Progetti e titoli edilizi rallentati da uno stato legittimo incerto"],
    consegne: ["Relazione tecnica sullo stato legittimo dell'immobile", "Confronto tra stato dei luoghi, titoli edilizi e documentazione catastale", "Elenco delle difformità con le possibili procedure di regolarizzazione", "Esito del sopralluogo o del rilievo, eseguito in ogni verifica"],
    tempiCosti: ["Tempi di risposta del Comune alla richiesta di accesso agli atti", "Numero e datazione dei titoli edilizi da ricostruire", "Dimensioni dell'immobile ed estensione del rilievo", "Scadenze fissate per il preliminare o per il rogito"]
  },
  "sanatoria-edilizia": {
    validato: true,
    perChi: ["Proprietari che hanno riscontrato opere eseguite senza titolo", "Chi deve vendere un immobile che presenta difformità", "Eredi di immobili con una storia edilizia incompleta", "Chi ha ricevuto dal Comune una richiesta di chiarimenti o integrazioni"],
    quando: ["Quando una verifica ha rilevato differenze tra stato dei luoghi e titoli", "Prima di una compravendita o di una divisione", "Prima di avviare nuovi lavori sullo stesso immobile"],
    rischi: ["Immobile difficile da vendere o da offrire in garanzia per un mutuo", "Sanzioni e, nei casi più gravi, ordinanze di demolizione o ripristino", "Nuove pratiche edilizie rallentate finché la difformità non è chiarita"],
    consegne: ["Ricostruzione dello stato legittimo e rilievo delle difformità", "Valutazione condivisa di procedura, modalità e costi della sanatoria", "Pratica di sanatoria seguita fino all'esito, se l'opera è sanabile", "Soluzioni di rimessione in pristino o adeguamento per le opere non sanabili"],
    tempiCosti: ["Tipologia ed entità della difformità", "Procedura, istruttoria comunale ed eventuale variazione catastale", "Sanzioni e oneri dovuti al Comune, distinti dal compenso tecnico", "Pareri di altri enti, se l'immobile è soggetto a vincoli"]
  },
  "ristrutturare-casa": {
    validato: true,
    perChi: ["Chi ha acquistato casa e vuole ristrutturarla prima di abitarla", "Famiglie che vogliono rinnovare l'abitazione in cui vivono", "Chi vuole un unico referente per progetto, pratiche e cantiere", "Chi preferisce un intervento chiavi in mano con imprese di fiducia"],
    quando: ["Prima di richiedere i preventivi alle imprese", "Dopo il rogito, per avviare progetto e pratiche", "Quando i lavori interessano impianti, murature o parti comuni"],
    rischi: ["Preventivi non confrontabili e costi che aumentano in corso d'opera", "Lavori avviati senza il titolo edilizio adeguato", "Agevolazioni fiscali perse per documentazione incompleta"],
    consegne: ["Rilievo dello stato di fatto e progetto dell'intervento", "Stima dei costi o computo metrico e predisposizione dei contratti d'appalto", "Pratiche edilizie e catastali richieste dall'intervento", "Direzione lavori e documenti di fine lavori, se compresi nell'incarico"],
    tempiCosti: ["Superficie e numero di ambienti interessati", "Interventi su impianti, strutture o parti comuni", "Stato legittimo da verificare o da regolarizzare", "Titolo edilizio richiesto e relativi tempi di istruttoria"]
  },
  "costruire-casa": {
    validato: true,
    perChi: ["Chi possiede un terreno e vuole sapere cosa vi si può costruire", "Chi sta valutando l'acquisto di un lotto edificabile", "Famiglie che vogliono una casa su misura con costi definiti"],
    quando: ["Prima dell'acquisto del terreno", "Prima di definire il progetto con un'impresa", "Quando servono superfici realizzabili e costi attendibili"],
    rischi: ["Un lotto che non consente l'edificio immaginato", "Costi di costruzione sottostimati in fase di progetto", "Progetti da rifare per vincoli o norme emersi in ritardo"],
    consegne: ["Verifica urbanistica del lotto e dei vincoli", "Prima proposta progettuale con superfici e volumi", "Studio di fattibilità con i costi di sviluppo voce per voce", "Progetto e documentazione per il titolo edilizio, nelle fasi successive"],
    tempiCosti: ["Parametri urbanistici e vincoli del lotto", "Dimensioni e complessità dell'edificio", "Rilievo topografico del terreno", "Contributo di costruzione e pareri di altri enti"]
  },
  "rilievi-laser-scanner": {
    validato: true,
    perChi: ["Progettisti che devono partire da misure affidabili", "Imprese che devono verificare geometrie e quantità", "Proprietari di edifici complessi o privi di disegni aggiornati", "Geometri, architetti e ingegneri che affidano il rilievo a terzi"],
    quando: ["Prima di progettare un intervento su un edificio esistente", "Quando gli elaborati disponibili non sono attendibili", "Quando servono piante, sezioni, prospetti o un modello 3D"],
    rischi: ["Progetti basati su misure errate e varianti in corso d'opera", "Quantità e costi stimati in modo impreciso", "Sopralluoghi ripetuti per integrare misure mancanti"],
    consegne: ["Nuvola di punti in formato LAS o E57", "Piante, sezioni e prospetti in DWG e PDF", "Relazione tecnica su metodologia e precisione, sempre inclusa", "Georeferenziazione con GNSS, su richiesta"],
    tempiCosti: ["Superficie e numero di piani", "Accessibilità e complessità degli ambienti", "Livello di dettaglio degli elaborati", "Georeferenziazione e formati di consegna richiesti"]
  },
  "successione-immobili": {
    validato: true,
    perChi: ["Eredi che devono presentare la dichiarazione di successione", "Eredi che gestiscono a distanza gli immobili in successione", "Chi deve dividere o vendere un immobile ereditato"],
    quando: ["Dopo il decesso, entro i termini previsti per la dichiarazione", "Prima di vendere o dividere l'immobile ereditato", "Quando occorre verificare le intestazioni o i dati catastali"],
    rischi: ["Sanzioni per ritardi o omissioni nella dichiarazione", "Ritardi nell'intestazione catastale degli immobili agli eredi", "Difformità degli immobili che rallentano la vendita"],
    consegne: ["Dichiarazione di successione e relativa ricevuta di presentazione", "Visure catastali aggiornate dopo la voltura", "Esito della verifica catastale degli immobili in successione", "Indicazioni tecniche per vendita, divisione o regolarizzazione"],
    tempiCosti: ["Numero di immobili e di eredi", "Presenza di un testamento", "Situazione catastale degli immobili", "Immobili situati in più comuni o province"]
  },
  "due-diligence-immobiliare": {
    validato: true,
    perChi: ["Investitori e imprese che valutano l'acquisto di immobili o lotti", "Proprietari che preparano la vendita di un immobile", "Consulenti che richiedono un quadro tecnico completo"],
    quando: ["Prima di presentare un'offerta vincolante", "Prima di sottoscrivere un preliminare o altri accordi", "Quando occorre ricostruire una storia edilizia complessa"],
    rischi: ["Costi imprevisti che emergono dopo l'acquisto", "Valore dell'immobile sovrastimato per vincoli o difformità trascurati", "Ritardi nella conclusione dell'operazione immobiliare"],
    consegne: ["Relazione asseverata sulla conformità urbanistico-edilizia e catastale", "Quadro dei vincoli che interessano l'immobile", "Criticità rilevate, soluzioni possibili e, su richiesta, tempi e costi", "Documentazione tecnica ordinata per la trattativa"],
    tempiCosti: ["Numero e dimensione degli immobili", "Documentazione già disponibile", "Tempi degli enti per l'accesso agli atti", "Livello di approfondimento dell'analisi"]
  },
  "rilievo-topografico-gnss": {
    validato: true,
    perChi: ["Proprietari che devono verificare o frazionare un terreno", "Progettisti a cui serve un piano quotato", "Imprese e operatori che predispongono piani attuativi"],
    quando: ["Prima del progetto di un nuovo edificio", "Prima di un frazionamento o di un piano attuativo", "Quando occorre verificare i confini o le quote del terreno"],
    rischi: ["Progetti impostati su quote o superfici non corrette", "Contestazioni sulla posizione dei confini", "Ritardi nelle pratiche per dati di rilievo incoerenti"],
    consegne: ["Piano quotato in DWG e PDF", "Elenco dei punti con coordinate e metriche di qualità", "Relazione tecnica su metodologia e precisione del rilievo", "Inquadramento catastale per frazionamenti, tipi mappali e confini"],
    tempiCosti: ["Estensione e accessibilità del lotto", "Vegetazione e condizioni di ricezione del segnale satellitare", "Numero di punti da rilevare e dettaglio richiesto", "Necessità di inquadrare il rilievo nella mappa catastale"]
  },
  "catasto-frazionamenti-accatastamenti": {
    validato: true,
    perChi: ["Proprietari che preparano la vendita o la divisione di un immobile", "Chi ha ultimato lavori che modificano l'immobile", "Eredi che dividono un terreno o un fabbricato"],
    quando: ["Dopo lavori che modificano planimetria o consistenza", "Prima di vendere una porzione di terreno", "Quando mappa o planimetria discordano dallo stato dei luoghi"],
    rischi: ["Rogito rinviato per dati catastali non aggiornati", "Planimetrie discordanti dallo stato dei luoghi al momento del rogito", "Rendita catastale errata con effetti sul calcolo delle imposte"],
    consegne: ["Rilievo dell'area o dell'immobile", "Atto di aggiornamento PREGEO o dichiarazione DOCFA presentati all'Agenzia", "Ricevute di presentazione e registrazione della pratica", "Visure aggiornate e documentazione catastale conseguente"],
    tempiCosti: ["Tipo di pratica: frazionamento, tipo mappale, accatastamento o variazione", "Numero di unità immobiliari interessate", "Necessità del rilievo topografico", "Tributi catastali dovuti"]
  },
  "perizie-stime-immobiliari": {
    validato: true,
    perChi: ["Privati che devono conoscere il valore di un immobile", "Eredi e comproprietari che affrontano una divisione", "Avvocati e parti coinvolte in una controversia tecnica", "Imprese che valutano immobili per bilanci o operazioni"],
    quando: ["Prima di vendere, acquistare o dividere un immobile", "In una successione o in una separazione", "Quando una controversia richiede un riscontro tecnico"],
    rischi: ["Valore stimato senza riferimenti di mercato", "Contestazioni nella divisione tra comproprietari", "Trattative o controversie prive di un riscontro tecnico"],
    consegne: ["Relazione con metodo dichiarato e, per le stime, comparabili di mercato", "Documentazione fotografica dell'immobile", "Allegati tecnici e catastali", "Relazione asseverata o giurata, se concordata a parte"],
    tempiCosti: ["Scopo della perizia", "Numero e tipologia degli immobili", "Documentazione disponibile", "Eventuale asseverazione o giuramento"]
  },
  "progetto-distribuzione-appartamento": {
    validato: true,
    perChi: ["Chi valuta un acquisto e vuole capire come distribuire gli spazi", "Chi vuole confrontare più soluzioni prima di ristrutturare", "Famiglie che devono adattare la casa a nuove esigenze"],
    quando: ["Prima di acquistare un appartamento da modificare", "Prima di richiedere preventivi alle imprese", "Prima di definire il progetto di ristrutturazione"],
    rischi: ["Acquisto di un immobile inadatto alle esigenze di chi lo abiterà", "Lavori avviati su una distribuzione degli spazi ancora da verificare", "Demolizioni e rifacimenti che si potevano evitare"],
    consegne: ["Rilievo dell'appartamento o verifica della planimetria esistente", "Soluzioni distributive alternative, confrontate sulle tue esigenze", "Tavola arredata e quotata della soluzione scelta", "Indicazioni sulla fattibilità e sulle pratiche edilizie da prevedere"],
    tempiCosti: ["Superficie e numero di ambienti", "Numero di soluzioni distributive da studiare", "Estensione del rilievo necessario", "Eventuali render o modello 3D, concordati a parte"]
  },
  "stima-costi-ristrutturazione": {
    validato: true,
    perChi: ["Chi vuole conoscere la spesa prevista prima di decidere", "Chi deve richiedere un mutuo o un finanziamento", "Chi vuole confrontare preventivi per la ristrutturazione"],
    quando: ["Prima di acquistare una casa da ristrutturare", "Prima di contattare le imprese", "Quando i preventivi ricevuti differiscono in modo significativo"],
    rischi: ["Spesa superiore al budget disponibile a lavori iniziati", "Preventivi formulati su lavorazioni o ipotesi diverse", "Varianti e lavorazioni aggiuntive prive di una previsione di spesa"],
    consegne: ["Stima preliminare suddivisa per categorie di lavoro", "Intervallo di costo con le ipotesi e le voci considerate", "Indicazioni sulle priorità e sulle alternative d'intervento", "Quadro delle spese tecniche, degli oneri e degli imprevisti"],
    tempiCosti: ["Superficie e tipologia dei lavori previsti", "Livello delle finiture", "Stato di conservazione di impianti e strutture", "Livello di dettaglio richiesto per la stima"]
  },
  "direzione-lavori": {
    validato: true,
    perChi: ["Committenti privati che devono realizzare opere autorizzate", "Imprese e operatori immobiliari che affidano la direzione lavori", "Condomini che realizzano interventi sulle parti comuni"],
    quando: ["Per tutta la durata del cantiere, dall'inizio alla fine lavori", "Quando il titolo edilizio richiede la nomina del direttore dei lavori", "Quando occorre controllare opere, tempi e costi"],
    rischi: ["Opere eseguite in difformità dal progetto", "Contestazioni con l'impresa sulla contabilità dei lavori", "Documentazione di fine lavori incompleta per agibilità e catasto"],
    consegne: ["Verbali dei sopralluoghi e delle verifiche in cantiere", "Contabilità dei lavori e verifica dei SAL prima di ogni pagamento", "Comunicazioni di inizio e fine lavori", "Elaborati di variante, quando necessari in corso d'opera"],
    tempiCosti: ["Durata ed entità del cantiere", "Numero di imprese coinvolte", "Frequenza dei sopralluoghi", "Numero di stati di avanzamento da verificare"]
  },
  "coordinamento-sicurezza-cantieri": {
    validato: true,
    perChi: ["Committenti di lavori in cui operano più imprese", "Amministratori di condominio che commissionano lavori sulle parti comuni", "Responsabili dei lavori che devono nominare i coordinatori"],
    quando: ["Quando è prevista la presenza di più imprese, anche non contemporanea", "In fase di progettazione, per la redazione del PSC", "Durante i lavori, per coordinare imprese e lavorazioni"],
    rischi: ["Sanzioni a carico del committente per gli obblighi non adempiuti", "Interferenze tra lavorazioni non coordinate e rischi per i lavoratori", "Titolo edilizio sospeso se mancano PSC o notifica, quando previsti"],
    consegne: ["Piano di sicurezza e coordinamento con la stima dei costi della sicurezza", "Fascicolo con le caratteristiche dell'opera, per la manutenzione futura", "Verbali di sopralluogo con le prescrizioni alle imprese", "Verbali di coordinamento con l'esito della verifica dei POS"],
    tempiCosti: ["Durata e complessità del cantiere", "Numero di imprese coinvolte", "Frequenza dei sopralluoghi", "Lavorazioni a rischio particolare, come lavori in quota o scavi"]
  },
  "computo-metrico-contabilita-lavori": {
    validato: true,
    perChi: ["Committenti che devono confrontare le offerte delle imprese", "Imprese e operatori immobiliari che devono programmare la spesa", "Condomini che devono valutare lavori sulle parti comuni"],
    quando: ["Prima di affidare i lavori a un'impresa", "Durante i lavori, per verificare gli stati di avanzamento", "A fine lavori, per il controllo del conto finale"],
    rischi: ["Offerte non confrontabili perché basate su quantità o lavorazioni diverse", "Pagamenti non riscontrati sulle lavorazioni effettivamente eseguite", "Contestazioni con l'impresa sul conto finale"],
    consegne: ["Computo metrico estimativo con quantità e prezzi unitari", "Capitolato descrittivo e quadro economico dell'intervento", "Quadro comparativo delle offerte delle imprese", "Contabilità a stati di avanzamento e conto finale dei lavori"],
    tempiCosti: ["Entità dell'intervento", "Livello di dettaglio del progetto disponibile", "Numero di stati di avanzamento da verificare", "Numero di imprese coinvolte"]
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
