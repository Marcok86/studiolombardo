-- Incremento 1-2 della roadmap: numero di riferimento, invio idempotente, dettagli per servizio,
-- versione dell'informativa, esito della notifica email e storico degli stati (cap. 09 e 12 del Masterplan).
-- Solo modifiche additive. Progetto Supabase "stl-sito" (ref ahfeylzeuiyuiddjvyyo).
-- Eseguita il 07/12/2026 alle 15:30 dal SQL Editor del progetto stl-sito.

alter table public.leads
  add column if not exists ref text,                       -- es. STL-261207-K7QM, comunicato al cliente
  add column if not exists client_key uuid,                -- chiave di idempotenza generata dal browser
  add column if not exists dettagli jsonb not null default '{}'::jsonb, -- campi specifici del servizio
  add column if not exists privacy_version text,           -- versione dell'informativa mostrata
  add column if not exists assegnato_a text,
  add column if not exists stato_at timestamptz,
  add column if not exists notifica_at timestamptz,        -- email allo Studio inviata
  add column if not exists notifica_errore text;           -- motivo se l'email non è partita

create unique index if not exists leads_ref_key on public.leads (ref);
create unique index if not exists leads_client_key_key on public.leads (client_key);

-- Stati del flusso commerciale (Masterplan cap. 12); "contattato" resta valido per compatibilità.
alter table public.leads drop constraint if exists leads_stato_check;
alter table public.leads add constraint leads_stato_check check (stato in
  ('nuovo', 'assegnato', 'contattato', 'qualificato', 'non_pertinente', 'preventivo', 'accettato', 'perso', 'incarico'));

-- Storico dei cambi di stato e delle note, scritto dal gestionale STUDIO.
create table if not exists public.lead_eventi (
  id bigint generated always as identity primary key,
  lead_id uuid not null references public.leads(id) on delete cascade,
  at timestamptz not null default now(),
  autore text,
  da_stato text,
  a_stato text,
  nota text
);
create index if not exists lead_eventi_lead_idx on public.lead_eventi (lead_id, at desc);
alter table public.lead_eventi enable row level security;
revoke all on public.lead_eventi from anon, authenticated;
grant select, insert on public.lead_eventi to service_role;

-- 07/12/2026 16:10: richiesta "vista" nel gestionale (l'avviso scompare quando qualcuno apre il dettaglio).
alter table public.leads add column if not exists visto_at timestamptz, add column if not exists visto_da text;
