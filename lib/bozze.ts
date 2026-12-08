// Contenuti professionali nuovi, in attesa della validazione di Marco.
// Si vedono solo nelle anteprime di Vercel (VERCEL_ENV=preview) o in locale con SITO_BOZZE=1:
// la build di produzione li esclude sempre, anche se il ramo viene unito per errore.
// Quando un contenuto è validato, si mette validato: true nella sua scheda e compare anche in produzione.
export const MOSTRA_BOZZE = process.env.VERCEL_ENV === "preview" || process.env.SITO_BOZZE === "1";

export const visibile = (validato: boolean) => validato || MOSTRA_BOZZE;
