"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { NEEDS, DETAIL_FIELDS, SITE, TERRENO, FATTIBILITA, NUOVA_COSTRUZIONE, type NeedId } from "@/lib/site";
import { measureEvent } from "@/lib/analytics";

type Status = { kind: "idle" | "sending" | "done" | "error"; msg?: string; ref?: string };

export default function ContactForm({ defaultNeed }: { defaultNeed?: NeedId }) {
  const path = usePathname();
  const contextual = defaultNeed !== undefined && defaultNeed !== "nonso";
  const [step, setStep] = useState(contextual ? 1 : 0);
  const [need, setNeed] = useState<NeedId | "">(defaultNeed ?? "");
  const costruire = path === "/costruire-casa";
  const [tipo, setTipo] = useState(costruire ? "" : "Appartamento");
  const [intervento, setIntervento] = useState("");
  const [err, setErr] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(0); // momento di apertura del modulo, per la trappola anti-bot sul tempo di compilazione
  const clientKey = useRef<string>("");

  // a ogni passaggio il focus va al primo campo del nuovo gruppo (chi usa tastiera o lettore di schermo non resta sul pulsante)
  const vai = useCallback((s: number, apriModulo = false) => {
    setStep(s);
    requestAnimationFrame(() => {
      const modulo = form.current;
      const fs = modulo?.querySelectorAll("fieldset")[s];
      const campo = fs?.querySelector<HTMLElement>("input:checked") ?? fs?.querySelector<HTMLElement>("input:not([tabindex='-1']), select, textarea");
      if (apriModulo) modulo?.scrollIntoView({ block: "start", behavior: "instant" });
      // chi ha già iniziato a scrivere nel nuovo gruppo (persona veloce, compilazione automatica, test) non perde il focus:
      // spostarlo a metà battitura manderebbe il testo nel campo sbagliato
      if (fs?.contains(document.activeElement)) return;
      campo?.focus({ preventScroll: apriModulo });
    });
  }, []);

  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => {
    const onContact = (e: Event) => {
      if (status.kind === "sending" || status.kind === "done") return;
      const { need: id, intervento: richiesta } = (e as CustomEvent<{ need?: string; intervento?: string }>).detail;
      const preset = NEEDS.find((item) => item.id === id);
      if (preset) {
        setNeed(preset.id);
        setErr("");
      }
      if (costruire && preset?.id === "ristrutturare" && (richiesta === FATTIBILITA || richiesta === NUOVA_COSTRUZIONE)) {
        if (richiesta === FATTIBILITA) setTipo(TERRENO);
        setIntervento(richiesta);
        vai(1, true);
      } else if (contextual) vai(preset && preset.id !== need ? 1 : step, true);
      else if (preset) setStep(0);
    };
    window.addEventListener("stl:contact", onContact);
    return () => window.removeEventListener("stl:contact", onContact);
  }, [contextual, costruire, need, status.kind, step, vai]);

  const val = (n: string) => ((form.current?.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "").trim();
  const checked = (n: string) => !!(form.current?.elements.namedItem(n) as HTMLInputElement | null)?.checked;
  const scelta = NEEDS.find((item) => item.id === need);
  const next = async () => {
    setErr("");
    if (step === 0 && !need) { setErr("Scegli di cosa hai bisogno, anche «Non so, aiutatemi a capire»."); return; }
    if (step === 1 && !val("comune")) { setErr("Indica il comune dell'immobile."); return; }
    if (step < 2) { vai(step + 1); return; }
    if (!val("nome")) { setErr("Scrivi nome e cognome."); return; }
    if (!val("email").includes("@") && !val("telefono")) { setErr("Lascia almeno un'email o un telefono."); return; }
    if (!checked("privacy")) { setErr("Conferma di aver letto l'informativa privacy."); return; }
    if (status.kind === "sending") return;
    setStatus({ kind: "sending" });
    if (!clientKey.current) clientKey.current = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : "";
    const dettagli: Record<string, string> = {};
    for (const f of DETAIL_FIELDS[need as NeedId] || []) { const v = val(`d-${f.key}`); if (v) dettagli[f.key] = v; }
    const params = new URLSearchParams(window.location.search);
    const body = {
      need, comune: val("comune"), tipo: val("tipo"), descrizione: val("descrizione"),
      dettagli, client_key: clientKey.current || undefined,
      nome: val("nome"), telefono: val("telefono"), email: val("email"), videocall: checked("videocall"), privacy: true,
      pagina: path, referrer: document.referrer || null,
      utm_source: params.get("utm_source"), utm_medium: params.get("utm_medium"), utm_campaign: params.get("utm_campaign"),
      website: val("hp_verifica"), elapsed: Date.now() - started.current
    };
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Invio non riuscito");
      setStatus({ kind: "done", ref: j.ref, msg: `${val("nome")}, abbiamo ricevuto la richiesta per "${NEEDS.find((n) => n.id === need)?.label}" a ${val("comune")}. Ti ricontattiamo di norma entro due giorni lavorativi${checked("videocall") ? " per fissare la videochiamata" : ""}.` });
      if (r.status === 201 && j.ok === true && typeof j.ref === "string") measureEvent("generate_lead");
    } catch (e) {
      setStatus({ kind: "error" });
      setErr(`Non siamo riusciti a inviare la richiesta (${(e as Error).message}). I dati che hai scritto restano qui: riprova, oppure chiamaci allo ${SITE.phone} o scrivi a ${SITE.email}.`);
    }
  };

  if (status.kind === "done")
    return (
      <div className="form" role="status">
        <div className="done on"><h3>Richiesta inviata.</h3><p>{status.msg}</p>{status.ref && <p className="ref">Riferimento: <b>{status.ref}</b><br /><small>Citalo se ci scrivi o ci chiami.</small></p>}</div>
      </div>
    );

  return (
    <form className="form" ref={form} noValidate onSubmit={(e) => { e.preventDefault(); next(); }}>
      <div className="prog" aria-hidden="true">{(contextual ? [1, 2] : [0, 1, 2]).map((i) => <i key={i} className={i <= step ? "on" : ""} />)}</div>
      {contextual && step === 1 && scelta && (
        <div className="form-context">
          <strong>{scelta.label}</strong>
          <button type="button" onClick={() => { setErr(""); vai(0); }}>Cambia esigenza</button>
        </div>
      )}
      <fieldset className={step === 0 ? "on" : ""}>
        <legend>Di cosa hai bisogno?</legend>
        <div className="chips">
          {NEEDS.map((n) => (
            <label key={n.id} htmlFor={`n-${n.id}`}>
              <input type="radio" name="need" id={`n-${n.id}`} value={n.id} checked={need === n.id} onChange={() => setNeed(n.id)} />
              {n.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className={step === 1 ? "on" : ""}>
        <legend>Dov&apos;è l&apos;immobile?</legend>
        <div className="f2">
          <label className="fl" htmlFor="f-comune">Comune e provincia<input id="f-comune" name="comune" autoComplete="address-level2" placeholder="Es. Tradate (VA)" /></label>
          <label className="fl" htmlFor="f-tipo">Tipo di immobile
            <select id="f-tipo" name="tipo" value={tipo} onChange={(e) => {
              setTipo(e.target.value);
              if (e.target.value !== TERRENO && intervento === FATTIBILITA) setIntervento("");
            }}>
              {costruire && <option value="">Seleziona…</option>}
              <option>Appartamento</option><option>Casa indipendente o villa</option><option>Edificio o condominio</option><option>Capannone o immobile produttivo</option><option>{TERRENO}</option>
            </select>
          </label>
        </div>
        {(DETAIL_FIELDS[need as NeedId] || []).length > 0 && (
          <div className="f2" key={need}>
            {(DETAIL_FIELDS[need as NeedId] || []).map((f) => (
              <label key={f.key} className="fl" htmlFor={`d-${f.key}`}>{f.label}
                {f.options ? (
                  <select id={`d-${f.key}`} name={`d-${f.key}`}
                    {...(f.key === "Intervento"
                      ? { value: intervento, onChange: (event) => setIntervento(event.target.value) }
                      : { defaultValue: "" })}>
                    <option value="">Seleziona…</option>
                    {f.options.filter((o) => o !== FATTIBILITA || tipo === TERRENO).map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input id={`d-${f.key}`} name={`d-${f.key}`} maxLength={200} placeholder={f.placeholder} />
                )}
              </label>
            ))}
          </div>
        )}
        <label className="fl" htmlFor="f-desc">Raccontaci in breve<textarea id="f-desc" name="descrizione" maxLength={3000} placeholder="Cosa vorresti fare, eventuali scadenze, link all'annuncio…" /></label>
      </fieldset>
      <fieldset className={step === 2 ? "on" : ""}>
        <legend>Come ti ricontattiamo?</legend>
        <div className="f2">
          <label className="fl" htmlFor="f-nome">Nome e cognome<input id="f-nome" name="nome" autoComplete="name" /></label>
          <label className="fl" htmlFor="f-tel">Telefono<input id="f-tel" name="telefono" type="tel" autoComplete="tel" /></label>
        </div>
        <label className="fl" htmlFor="f-mail">Email<input id="f-mail" name="email" type="email" autoComplete="email" /></label>
        <label className="chk" htmlFor="f-call"><input id="f-call" name="videocall" type="checkbox" /> Preferisco una videochiamata conoscitiva di 15 minuti</label>
        <p className="note">L&apos;invio è una richiesta di contatto: non è un incarico né un preventivo vincolante.</p>
        <label className="chk" htmlFor="f-priv"><input id="f-priv" name="privacy" type="checkbox" /> Ho letto l&apos;<Link href="/privacy">informativa privacy</Link> e chiedo di essere ricontattato</label>
        {/* campo trappola per i bot: invisibile alle persone */}
        <input name="hp_verifica" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }} />
      </fieldset>
      <p className="err" role="alert">{err}</p>
      <div className="nav2">
        <button type="button" className="btn ghost" style={{ visibility: step > (contextual ? 1 : 0) ? "visible" : "hidden" }} onClick={() => { setErr(""); vai(step - 1); }}>Indietro</button>
        <button type="submit" className="btn gold" disabled={status.kind === "sending"}>{step === 2 ? (status.kind === "sending" ? "Invio…" : "Invia la richiesta") : "Avanti"}</button>
      </div>
    </form>
  );
}
