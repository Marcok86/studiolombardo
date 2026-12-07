import { NextResponse } from "next/server";

// Chiamata ogni giorno dal cron di Vercel (vercel.json): una lettura minima evita che
// il progetto Supabase gratuito vada in pausa dopo una settimana senza attività.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "non autorizzato" }, { status: 401 });
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Supabase non configurato" }, { status: 503 });
  const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/leads?select=id&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store" });
  return NextResponse.json({ ok: r.ok, status: r.status }, { status: r.ok ? 200 : 502 });
}
