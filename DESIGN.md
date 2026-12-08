# Design system · Studio Tecnico Lombardo

Riferimento per chi aggiunge pagine o componenti al sito. Tutti i valori stanno in `app/globals.css`; la pagina `/design-system` (non indicizzata) li mostra dal vivo.

Direzione scelta da Marco l'8 dicembre 2026: **scuro tecnologico**. Grafite profonda, testo caldo, un solo accento oro-tortora. Immagini grandi, schede con bordi sottili e angoli morbidi, movimento solo dove aiuta a capire.

## Colori

| Token | Valore | Uso |
| --- | --- | --- |
| `--bg` | `#0F1213` | Fondo della pagina |
| `--bg-2` | `#151A1C` | Fasce alternate (`.band.alt`), schede |
| `--bg-3` | `#1B2123` | Superfici in rilievo |
| `--ink` | `#ECEAE6` | Testo principale |
| `--ink-2` | `#C8C6C1` | Testo secondario, paragrafi lunghi |
| `--mute` | `#9BA09F` | Etichette, note, didascalie |
| `--line` | `rgba(255,255,255,.09)` | Bordi delle schede e separatori |
| `--line-2` | `rgba(255,255,255,.16)` | Bordi al passaggio del mouse, sottolineature |
| `--acc` | `#C9AE86` | Accento: pulsante principale, punti, numeri, parole in evidenza |
| `--acc-soft` | `rgba(201,174,134,.14)` | Fondo tenue dell'accento |

Regole: un solo accento; niente altri colori pieni. Il testo su `--acc` è `#14181A`. Contrasto minimo AA su tutte le combinazioni usate (verificato con axe).

## Caratteri

- **Geist** (variabile, `--sans`) per titoli e testi. Titoli peso 600 con spaziatura stretta (da `-.02em` a `-.052em`).
- **Geist Mono** (`--mono`) solo per etichette tecniche, maiuscolo, spaziatura `.08–.12em`, 10,5–12,5 px.
- Corpo 17 px, interlinea 1,65. `h1` da 46 a 98 px, `h2` da 34 a 62 px, `h3` 20–23 px.
- In un titolo, la parte in `<em>` diventa color accento (non corsivo).

## Spazi e forme

| Token | Valore | Uso |
| --- | --- | --- |
| `--wrap` | `1320px` | Larghezza massima del contenuto |
| `--gut` | `clamp(20px, 4vw, 56px)` | Margine laterale |
| `--r` | `22px` | Angoli delle schede grandi |
| `--r-s` | `12px` | Angoli di pulsanti e schede piccole |
| `.band` | 84–150 px sopra e sotto | Fascia di pagina |

## Componenti

| Classe | Cosa è | Dove |
| --- | --- | --- |
| `.btn.gold` | Pulsante principale (una sola azione per fascia) | Testate, contatti |
| `.btn.ghost` | Pulsante secondario con bordo | Accanto al principale |
| `.tl-link` | Collegamento testuale sottolineato | Azioni minori, telefono |
| `.lab` / `.eyebrow` | Etichetta mono con punto oro / senza punto | Sopra i titoli |
| `.sh` | Testata di sezione: etichetta, titolo a sinistra, testo a destra | Inizio di ogni fascia |
| `.subhero` | Testata delle pagine interne con briciole | Tutte le pagine tranne la home |
| `.outcome` | Elenco con spunte | Cosa ottieni, cosa ti consegniamo |
| `.cat` | Catalogo a tre colonne | Prestazioni |
| `.fasi` | Fasi numerate a due colonne | L'incarico |
| `.sk3` | Tre schede con elenco | A chi, quando, rischi |
| `.passi` | Percorso in cinque passaggi | Rilievo laser scanner |
| `.rel` | Schede collegamento | Approfondisci, servizi collegati |
| `.rg` | Regole numerate (3 o 4 colonne con `.rg4`) | Metodo, professionisti |
| `.gd` | Schede guida | Indice delle guide |
| `.docs` | Elenco a righe | Documenti utili |
| `.bozza` | Avviso di contenuto da validare | Solo anteprime |

## Immagini

- Formato WebP. Le versioni ridotte si creano con `npm run immagini`, che aggiorna anche `lib/immagini.ts`.
- Nei componenti usare `resp(src, sizes)` per avere `srcset` e `sizes`.
- Didascalie oneste: «Render di progetto» per i lavori, «Immagine illustrativa» per le immagini generate in `/img/ctx`.
- Le immagini restano in cache 30 giorni: per sostituirne una si usa un nome nuovo, non lo stesso file.
- Versioni: `-m` 1100 px, `-t` 720 px, `-s` 400 px per tutte; `-q` 240×240 (ritaglio centrale) per le miniature della galleria.

## Movimento

- Comparsa morbida (`.rv`) solo sotto la piega; ciò che è già sullo schermo all'apertura compare subito.
- Nessuna animazione con `prefers-reduced-motion`.

## Contenuti da validare

I nuovi contenuti professionali nascono con `validato: false` (`lib/schede.ts`, `lib/rilievo.ts`, `lib/professionisti.ts`). Si vedono solo nelle anteprime di Vercel (o in locale con `SITO_BOZZE=1`) con l'avviso `.bozza`; la build di produzione li esclude. Dopo l'approvazione di Marco si mette `validato: true`.
