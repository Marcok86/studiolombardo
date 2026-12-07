-- Richieste di contatto dal sito pubblico.
-- Applicata il 07/12/2026 al progetto Supabase "stl-sito" (separato dal gestionale STUDIO).
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  stato text not null default 'nuovo' check (stato in ('nuovo', 'contattato', 'preventivo', 'incarico', 'perso')),
  need text not null,                 -- servizio scelto nel modulo
  comune text not null,
  tipo text,
  descrizione text,
  nome text not null,
  telefono text,
  email text,
  videocall boolean not null default false,
  privacy_at timestamptz not null,    -- momento del consenso
  pagina text,                        -- pagina del sito da cui è partita la richiesta
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  user_agent text,
  gestionale_ref text,                -- riferimento a cliente/pratica nel gestionale STUDIO quando diventa incarico
  note text
);
create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_stato_idx on public.leads (stato);

-- Il sito scrive solo dal server con la chiave service_role: nessun accesso per anon.
alter table public.leads enable row level security;
-- Le policy di lettura/modifica per lo staff vanno allineate al modello di autenticazione del gestionale.
