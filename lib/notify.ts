// Notifica email allo Studio per ogni nuova richiesta, tramite Resend (https://resend.com).
// È facoltativa: senza RESEND_API_KEY la richiesta resta comunque salvata nel database.
import { SITE } from "./site";

export type LeadMail = {
  ref: string;
  needLabel: string;
  comune: string;
  tipo: string | null;
  descrizione: string | null;
  nome: string;
  telefono: string | null;
  email: string | null;
  videocall: boolean;
  dettagli: Record<string, string>;
  pagina: string | null;
  utm_source: string | null;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function notifyLead(l: LeadMail): Promise<{ ok: true } | { ok: false; error: string }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, error: "RESEND_API_KEY non configurata" };
  if (/[^\x21-\x7e]/.test(key)) return { ok: false, error: "RESEND_API_KEY contiene caratteri non validi" };

  const to = (process.env.LEAD_NOTIFY_TO || SITE.email).split(",").map((s) => s.trim()).filter(Boolean);
  const from = process.env.LEAD_NOTIFY_FROM || "Sito Studio Lombardo <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Riferimento", l.ref],
    ["Servizio", l.needLabel],
    ["Comune", l.comune],
    ["Immobile", l.tipo || "—"],
    ["Nome", l.nome],
    ["Telefono", l.telefono || "—"],
    ["Email", l.email || "—"],
    ["Videochiamata", l.videocall ? "sì, preferita" : "no"],
    ...Object.entries(l.dettagli).map(([k, v]) => [k, v] as [string, string]),
    ["Pagina di invio", l.pagina || "—"],
    ...(l.utm_source ? [["Campagna", l.utm_source] as [string, string]] : [])
  ];
  const text = [
    `Nuova richiesta dal sito – ${l.ref}`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Descrizione:",
    l.descrizione || "—"
  ].join("\n");
  const html = `<div style="font:15px/1.5 Arial,sans-serif;color:#1B1A18;max-width:620px">
<p style="margin:0 0 4px;color:#7E651C;font-size:12px;letter-spacing:.08em;text-transform:uppercase">Nuova richiesta dal sito</p>
<h2 style="margin:0 0 16px;font:600 22px Georgia,serif">${esc(l.needLabel)} · ${esc(l.comune)}</h2>
<table style="border-collapse:collapse;width:100%">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#5C574D;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="margin:16px 0 4px;color:#5C574D">Descrizione</p>
<p style="margin:0;white-space:pre-wrap">${esc(l.descrizione || "—")}</p>
<p style="margin:24px 0 0;font-size:12px;color:#8E8778">Rispondi a questa email per scrivere direttamente al cliente, se ha lasciato l'indirizzo.</p>
</div>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        subject: `Richiesta ${l.ref} · ${l.needLabel} · ${l.comune}`,
        text,
        html,
        ...(l.email ? { reply_to: l.email } : {})
      })
    });
    if (!r.ok) return { ok: false, error: `Resend ${r.status}: ${(await r.text().catch(() => "")).slice(0, 300)}` };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: `Resend non raggiungibile: ${(e as Error).message}` };
  }
}
