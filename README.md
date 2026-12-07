# Studio Tecnico Lombardo · sito 2026

Sito pubblico di [studiotecnicolombardo.com](https://www.studiotecnicolombardo.com): Next.js (App Router) su Vercel, modulo contatti salvato su un progetto Supabase dedicato (`stl-sito`), separato dal gestionale STUDIO.

## Struttura

| Percorso | Contenuto |
| --- | --- |
| `app/page.tsx` | Home: hero WebGL (nuvola di punti → render), percorsi, metodo a strati, lavori, rilievi 3D, studio, FAQ, contatti |
| `app/[slug]` | Pagine servizio, testi in `lib/pages.ts` (`SERVICES`) |
| `app/guide/[slug]` | Guide firmate; `reviewed: false` = bozza non indicizzata |
| `app/api/lead` | Salva le richieste in `public.leads` (Supabase `stl-sito`) |
| `app/api/keepalive` | Lettura giornaliera (cron Vercel) che evita la pausa del Supabase gratuito |
| `lib/site.ts` | Dati ufficiali dello Studio (unica fonte) |
| `supabase/migrations` | Tabella `leads` del progetto `stl-sito` |

## Database

Progetto Supabase `stl-sito` (ref `ahfeylzeuiyuiddjvyyo`, Francoforte) nell'organizzazione "Studio Tecnico Lombardo", separato dal gestionale `stl-gestionale`. Tabella `public.leads` con RLS attiva e nessun accesso pubblico: scrive solo il server del sito.

## Variabili d'ambiente (Vercel)

Vedi `.env.example`: `NEXT_PUBLIC_SITE_URL`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (chiave `sb_secret_…`, solo server), `CRON_SECRET` (protegge il cron).

## Aggiornare i contenuti

- Testi delle pagine servizio e delle guide: `lib/pages.ts`.
- Per pubblicare una guida dopo la revisione: `reviewed: true` e data in `updated`.
- Immagini: `public/img` in WebP. I render vanno sempre indicati come "Render di progetto".

## Sviluppo

```bash
npm install
npm run dev
```
