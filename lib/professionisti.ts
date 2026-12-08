// Pagina per geometri, architetti, ingegneri e imprese (masterplan, Fase 4).
// BOZZA da validare: modalità di collaborazione e riservatezza vanno confermate da Marco.
export const PROFESSIONISTI = {
  validato: false,
  servizi: ["rilievi-laser-scanner", "rilievo-topografico-gnss", "catasto-frazionamenti-accatastamenti", "modellazione-3d-rendering", "computo-metrico-contabilita-lavori", "coordinamento-sicurezza-cantieri"],
  regole: [
    { t: "Incarico scritto", d: "Oggetto, formati, tempi di consegna e compenso sono definiti per iscritto prima di iniziare." },
    { t: "Formati che usi", d: "Disegni in DWG e PDF, nuvole di punti in LAS o E57, coordinate nel sistema che ti serve." },
    { t: "Riservatezza", d: "I dati del tuo incarico restano tuoi: non li usiamo per altri scopi e non li pubblichiamo." },
    { t: "Un referente", d: "Parli con chi esegue il lavoro, dal sopralluogo alla consegna." }
  ],
  serve: ["Indirizzo dell'immobile o del lotto e condizioni di accesso", "Scopo del lavoro e destinazione degli elaborati", "Formati, scale e livello di dettaglio richiesti", "Scadenza di consegna"]
};
