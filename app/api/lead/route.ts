import { NextResponse, after } from "next/server";
import { NEEDS, DETAIL_FIELDS, PRIVACY_VERSION, type NeedId } from "@/lib/site";
import { supabaseUrl, supabaseKey, authHeaders } from "@/lib/supabase";
import { notifyLead } from "@/lib/notify";

// Riceve le richieste del modulo e le salva nella tabella public.leads del progetto Supabase "stl-sito" (separato dal gestionale).
// La chiave segreta resta sul server (variabile d'ambiente su Vercel) e non arriva mai al browser.
// Ordine: validazione → salvataggio (unica fonte di verità) → risposta con riferimento → email allo Studio dopo la risposta.

const hits = new Map<string, number[]>(); // limite semplice per IP (best effort su serverless)
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // senza caratteri ambigui (0/O, 1/I)

function makeRef() {
  const d = new Date();
  const ymd = `${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rnd = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => ALPHA[b % ALPHA.length]).join("");
  return `STL-${ymd}-${rnd}`;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "?";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "troppe richieste, riprova tra qualche minuto" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "richiesta non valida" }, { status: 400 }); }

  // Trappola anti-bot: il campo nascosto lo compilano solo i programmi (nome scelto per non essere riempito dai browser).
  // Si risponde come a un invio riuscito, senza salvare: al bot non serve sapere che è stato riconosciuto.
  if (str(b.website, 200)) return NextResponse.json({ ok: true, ref: makeRef() });
  // Invio troppo rapido: può essere un bot, ma anche una persona con la compilazione automatica.
  // Non si scarta più in silenzio: si salva con un'annotazione, e decide lo Studio nel gestionale.
  const rapido = typeof b.elapsed === "number" && b.elapsed < 2500;

  const need = str(b.need, 40) as NeedId;
  const allowed = DETAIL_FIELDS[need] || [];
  const raw = (b.dettagli && typeof b.dettagli === "object" ? b.dettagli : {}) as Record<string, unknown>;
  const dettagli: Record<string, string> = {};
  for (const f of allowed) {
    const v = str(raw[f.key], 200);
    if (v && (!f.options || f.options.includes(v))) dettagli[f.key] = v;
  }
  if (rapido) dettagli.verifica = `inviata ${Math.max(0, Math.round(b.elapsed as number))} ms dopo l'apertura della pagina: verificare che non sia automatica`;
  const clientKey = typeof b.client_key === "string" && UUID.test(b.client_key) ? b.client_key : crypto.randomUUID();

  const lead = {
    ref: makeRef(),
    client_key: clientKey,
    need,
    comune: str(b.comune, 120),
    tipo: str(b.tipo, 80) || null,
    descrizione: str(b.descrizione, 3000) || null,
    dettagli,
    nome: str(b.nome, 120),
    telefono: str(b.telefono, 40) || null,
    email: str(b.email, 200).toLowerCase() || null,
    videocall: b.videocall === true,
    privacy_at: new Date().toISOString(),
    privacy_version: PRIVACY_VERSION,
    pagina: str(b.pagina, 200) || null,
    referrer: str(b.referrer, 500) || null,
    utm_source: str(b.utm_source, 100) || null,
    utm_medium: str(b.utm_medium, 100) || null,
    utm_campaign: str(b.utm_campaign, 100) || null,
    user_agent: str(req.headers.get("user-agent"), 300) || null
  };
  if (!NEEDS.some((n) => n.id === lead.need)) return NextResponse.json({ error: "servizio non valido" }, { status: 422 });
  if (!lead.nome || !lead.comune) return NextResponse.json({ error: "nome e comune sono obbligatori" }, { status: 422 });
  if (!lead.telefono && !(lead.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))) return NextResponse.json({ error: "serve un'email valida o un telefono" }, { status: 422 });
  if (b.privacy !== true) return NextResponse.json({ error: "presa visione dell'informativa mancante" }, { status: 422 });

  const url = supabaseUrl(), key = supabaseKey();
  if (!url || !key) {
    console.error("[lead] SUPABASE_URL o SUPABASE_SECRET_KEY mancanti: richiesta non salvata");
    return NextResponse.json({ error: "servizio temporaneamente non configurato" }, { status: 503 });
  }
  if (/[^\x21-\x7e]/.test(key)) {
    console.error("[lead] SUPABASE_SECRET_KEY contiene caratteri non validi (spazi o puntini •): probabilmente è stata copiata la versione mascherata");
    return NextResponse.json({ error: "servizio temporaneamente non configurato" }, { status: 503 });
  }
  const headers = { ...authHeaders(key), "Content-Type": "application/json" };

  // Inserimento idempotente: lo stesso client_key (doppio clic, nuovo tentativo) non crea una seconda riga.
  const r = await fetch(`${url}/rest/v1/leads?on_conflict=client_key`, {
    method: "POST",
    headers: { ...headers, Prefer: "return=representation,resolution=ignore-duplicates" },
    body: JSON.stringify(lead)
  });
  if (!r.ok) {
    console.error("[lead] errore Supabase", r.status, (await r.text().catch(() => "")).slice(0, 300));
    return NextResponse.json({ error: "salvataggio non riuscito" }, { status: 502 });
  }
  const rows = (await r.json().catch(() => [])) as { id: string; ref: string }[];
  if (!rows.length) {
    // già salvata in precedenza: restituisce lo stesso riferimento senza inviare una seconda email
    const prev = await fetch(`${url}/rest/v1/leads?client_key=eq.${clientKey}&select=ref`, { headers }).then((x) => x.json()).catch(() => []);
    return NextResponse.json({ ok: true, ref: prev?.[0]?.ref ?? null, duplicate: true }, { status: 200 });
  }
  const saved = rows[0];

  // Notifica email facoltativa (oggi lo Studio usa la sezione "Richieste dal sito" del gestionale STUDIO).
  // Se configurata parte dopo la risposta: se fallisce la richiesta resta salvata e l'errore viene registrato sulla riga.
  if (process.env.RESEND_API_KEY) after(async () => {
    const res = await notifyLead({
      ref: saved.ref,
      needLabel: NEEDS.find((n) => n.id === lead.need)?.label || lead.need,
      comune: lead.comune, tipo: lead.tipo, descrizione: lead.descrizione, nome: lead.nome,
      telefono: lead.telefono, email: lead.email, videocall: lead.videocall, dettagli,
      pagina: lead.pagina, utm_source: lead.utm_source
    });
    if (!res.ok) console.error("[lead] notifica non inviata", saved.ref, res.error);
    await fetch(`${url}/rest/v1/leads?id=eq.${saved.id}`, {
      method: "PATCH",
      headers: { ...headers, Prefer: "return=minimal" },
      body: JSON.stringify(res.ok ? { notifica_at: new Date().toISOString(), notifica_errore: null } : { notifica_errore: res.error.slice(0, 500) })
    }).catch(() => {});
  });

  return NextResponse.json({ ok: true, ref: saved.ref }, { status: 201 });
}
