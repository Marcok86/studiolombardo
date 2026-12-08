// Supabase finto per i test: imita le poche chiamate REST (PostgREST) che usano il sito e il gestionale STUDIO
// sulla tabella public.leads, con le colonne e i valori predefiniti delle migrazioni in supabase/migrations.
// Nessun dato reale: tutto resta in memoria e sparisce alla chiusura.
import http from "node:http";
import { randomUUID } from "node:crypto";

export const CHIAVE_TEST = "sb_secret_test_solo_locale";

export function avviaStub(porta = 54329) {
  const righe = [];
  const stato = { fallisci: 0, chiamate: [] };
  const predefiniti = () => ({
    id: randomUUID(), created_at: new Date().toISOString(), stato: "nuovo", stato_at: null, assegnato_a: null,
    tipo: null, descrizione: null, telefono: null, email: null, videocall: false, pagina: null, referrer: null,
    utm_source: null, utm_medium: null, utm_campaign: null, user_agent: null, gestionale_ref: null, note: null,
    dettagli: {}, privacy_version: null, notifica_at: null, notifica_errore: null, visto_at: null, visto_da: null
  });
  const OBBLIGATORI = ["need", "comune", "nome", "privacy_at"];
  const filtra = (q) => righe.filter((r) => [...q.entries()].every(([k, v]) => {
    if (["select", "order", "limit", "on_conflict"].includes(k)) return true;
    if (v.startsWith("eq.")) return String(r[k]) === v.slice(3);
    if (v === "is.null") return r[k] === null;
    return true;
  }));
  const scegli = (rows, select) => (!select || select === "*" ? rows : rows.map((r) => Object.fromEntries(select.split(",").map((c) => [c, r[c]]))));

  const srv = http.createServer(async (req, res) => {
    const u = new URL(req.url, "http://x");
    const corpo = await new Promise((ok) => { let s = ""; req.on("data", (d) => (s += d)); req.on("end", () => ok(s)); });
    const json = (code, data) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(data)); };
    if (u.pathname === "/__righe") return json(200, righe);
    if (u.pathname === "/__fallisci") { stato.fallisci = Number(u.searchParams.get("n") || 1); return json(200, { ok: true }); }
    if (u.pathname === "/__chiamate") return json(200, stato.chiamate);
    stato.chiamate.push({ metodo: req.method, percorso: u.pathname + u.search, apikey: req.headers.apikey === CHIAVE_TEST });
    if (req.headers.apikey !== CHIAVE_TEST) return json(401, { message: "chiave non valida" });
    if (u.pathname !== "/rest/v1/leads") return json(404, { message: "tabella non prevista nel finto" });
    if (stato.fallisci > 0 && req.method === "POST") { stato.fallisci--; return json(500, { message: "errore simulato" }); }
    if (req.method === "POST") {
      const d = JSON.parse(corpo);
      const manca = OBBLIGATORI.filter((c) => d[c] == null || d[c] === "");
      if (manca.length) return json(400, { message: `null value in column "${manca[0]}"` });
      if (d.client_key && righe.some((r) => r.client_key === d.client_key)) {
        // on_conflict=client_key + resolution=ignore-duplicates: nessuna riga nuova, risposta vuota
        return json(201, []);
      }
      if (righe.some((r) => r.ref === d.ref)) return json(409, { message: "duplicate key value violates unique constraint leads_ref_key" });
      const r = { ...predefiniti(), ...d };
      righe.push(r);
      return json(201, [r]);
    }
    if (req.method === "GET") {
      let rows = filtra(u.searchParams);
      if (u.searchParams.get("order") === "created_at.desc") rows = [...rows].reverse();
      const lim = Number(u.searchParams.get("limit") || 0); if (lim) rows = rows.slice(0, lim);
      return json(200, scegli(rows, u.searchParams.get("select")));
    }
    if (req.method === "PATCH") {
      const d = JSON.parse(corpo);
      for (const r of filtra(u.searchParams)) Object.assign(r, d);
      res.writeHead(204); return res.end();
    }
    json(405, {});
  });
  return new Promise((ok) => srv.listen(porta, () => ok({ url: `http://127.0.0.1:${porta}`, righe, stato, chiudi: () => srv.close() })));
}
