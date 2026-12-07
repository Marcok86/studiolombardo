import { NextResponse } from "next/server";
import { NEEDS } from "@/lib/site";
import { supabaseUrl, supabaseKey, authHeaders } from "@/lib/supabase";

// Riceve le richieste del modulo e le salva nella tabella public.leads del progetto Supabase "stl-sito" (separato dal gestionale).
// La chiave segreta resta sul server (variabile d'ambiente su Vercel) e non arriva mai al browser.

const hits = new Map<string, number[]>(); // limite semplice per IP (best effort su serverless)
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "?";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "troppe richieste, riprova tra qualche minuto" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "richiesta non valida" }, { status: 400 }); }

  // trappole anti-bot: campo nascosto compilato o invio troppo rapido
  if (str(b.website, 200) || (typeof b.elapsed === "number" && b.elapsed < 2500)) return NextResponse.json({ ok: true });

  const lead = {
    need: str(b.need, 40),
    comune: str(b.comune, 120),
    tipo: str(b.tipo, 80) || null,
    descrizione: str(b.descrizione, 3000) || null,
    nome: str(b.nome, 120),
    telefono: str(b.telefono, 40) || null,
    email: str(b.email, 200).toLowerCase() || null,
    videocall: b.videocall === true,
    privacy_at: new Date().toISOString(),
    pagina: str(b.pagina, 200) || null,
    referrer: str(b.referrer, 500) || null,
    utm_source: str(b.utm_source, 100) || null,
    utm_medium: str(b.utm_medium, 100) || null,
    utm_campaign: str(b.utm_campaign, 100) || null,
    user_agent: str(req.headers.get("user-agent"), 300) || null
  };
  if (!NEEDS.some((n) => n.id === lead.need)) return NextResponse.json({ error: "servizio non valido" }, { status: 400 });
  if (!lead.nome || !lead.comune) return NextResponse.json({ error: "nome e comune sono obbligatori" }, { status: 400 });
  if (!lead.telefono && !(lead.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))) return NextResponse.json({ error: "serve un'email valida o un telefono" }, { status: 400 });
  if (b.privacy !== true) return NextResponse.json({ error: "consenso privacy mancante" }, { status: 400 });

  const url = supabaseUrl(), key = supabaseKey();
  if (!url || !key) {
    console.error("[lead] SUPABASE_URL o SUPABASE_SECRET_KEY mancanti: richiesta non salvata", lead.need, lead.comune);
    return NextResponse.json({ error: "servizio temporaneamente non configurato" }, { status: 503 });
  }
  if (/[^\x21-\x7e]/.test(key)) {
    console.error("[lead] SUPABASE_SECRET_KEY contiene caratteri non validi (spazi o puntini •): probabilmente è stata copiata la versione mascherata");
    return NextResponse.json({ error: "servizio temporaneamente non configurato" }, { status: 503 });
  }
  const r = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: { ...authHeaders(key), "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(lead)
  });
  if (!r.ok) {
    console.error("[lead] errore Supabase", r.status, await r.text().catch(() => ""));
    return NextResponse.json({ error: "salvataggio non riuscito" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
