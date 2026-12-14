// Controlli prima di ogni pubblicazione. Uso: npm run verifica (lint + build di produzione + questi controlli).
// Avvia il sito compilato e un Supabase finto (tests/stub-supabase.mjs): nessuna chiamata al database reale.
// Esce con errore se un controllo fallisce, così GitHub segnala la regressione prima del merge.
import { spawn } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import { avviaStub, CHIAVE_TEST } from "./stub-supabase.mjs";
import { verificaVisore } from "./visore.mjs";

const PORTA = 3300, BASE = `http://127.0.0.1:${PORTA}`;
const esiti = [];
const ok = (area, nome, cond, dettaglio = "") => esiti.push({ area, nome, ok: !!cond, dettaglio: cond ? "" : String(dettaglio).slice(0, 300) });
const attendi = (ms) => new Promise((r) => setTimeout(r, ms));

// Campi letti dal gestionale STUDIO (stl-gestionale/lib/sito.ts, costante CAMPI): il contratto tra i due progetti.
const CAMPI_GESTIONALE = "id,ref,created_at,stato,stato_at,assegnato_a,need,comune,tipo,descrizione,dettagli,nome,telefono,email,videocall,pagina,referrer,utm_source,utm_medium,utm_campaign,gestionale_ref,note,notifica_at,notifica_errore,visto_at,visto_da";

const stub = await avviaStub(54329);
const sito = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORTA)], { env: { ...process.env, SUPABASE_URL: stub.url, SUPABASE_SECRET_KEY: CHIAVE_TEST, RESEND_API_KEY: "" }, stdio: ["ignore", "pipe", "pipe"] });
let logSito = ""; sito.stdout.on("data", (d) => (logSito += d)); sito.stderr.on("data", (d) => (logSito += d));
for (let i = 0; i < 60; i++) { try { if ((await fetch(BASE + "/")).ok) break; } catch { /* in avvio */ } await attendi(500); }

const chiudi = async (codice) => { sito.kill(); stub.chiudi(); process.exit(codice); };

try {
  // ---------- 1. Crawl: status, canonical, H1, bozze, collegamenti, ancore ----------
  const sm = await (await fetch(BASE + "/sitemap.xml")).text();
  const voci = [...sm.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => ({ path: new URL(m[1]).pathname, lastmod: m[2] }));
  ok("Sitemap", "Contiene le pagine", voci.length >= 30, `${voci.length} voci`);
  const date = JSON.parse(await readFile("lib/date-contenuti.json", "utf8"));
  const dateSbagliate = voci.filter((v) => date[v.path] && !v.lastmod.startsWith(date[v.path].data));
  ok("Sitemap", "lastmod uguale alla data reale del contenuto", !dateSbagliate.length, dateSbagliate.map((v) => v.path).join(", "));

  const pagine = new Map(), coda = voci.map((v) => v.path), risorse = new Map(), ancore = [];
  while (coda.length) {
    const p = coda.shift(); if (pagine.has(p)) continue;
    const r = await fetch(BASE + p, { redirect: "manual" }); const html = await r.text();
    pagine.set(p, { status: r.status, html, ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])) });
    const main = html; // collegamenti di tutta la pagina, intestazione e piè di pagina compresi
    for (const m of main.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
      const h = m[1].replace(/&amp;/g, "&");
      if (/^(mailto|tel|https?):/.test(h)) continue;
      const u = new URL(h, BASE + p);
      if (u.hash) ancore.push([p, u.pathname, decodeURIComponent(u.hash.slice(1))]);
      if (!risorse.has(u.pathname)) risorse.set(u.pathname, p);
      if (!/\.[a-z0-9]+$/i.test(u.pathname) && !pagine.has(u.pathname)) coda.push(u.pathname);
    }
    for (const m of html.matchAll(/(?:src|href)="(\/(?:img|fonts|logo|_next)[^"]+)"/g)) if (!risorse.has(m[1])) risorse.set(m[1], p);
    for (const m of html.matchAll(/(?:srcSet|srcset|imageSrcSet)="([^"]+)"/g)) for (const x of m[1].split(",")) { const s = x.trim().split(/\s+/)[0]; if (s.startsWith("/") && !risorse.has(s)) risorse.set(s, p); }
  }
  const pag = [...pagine.entries()].filter(([, v]) => v.status === 200);
  ok("Crawl", "Tutte le pagine collegate rispondono 200", pag.length === pagine.size, [...pagine.entries()].filter(([, v]) => v.status !== 200).map(([p, v]) => `${p} ${v.status}`).join(", "));
  const canon = pag.filter(([p, v]) => { const c = v.html.match(/<link rel="canonical" href="([^"]+)"/); return !c || new URL(c[1]).pathname !== p; });
  ok("Crawl", "Canonical uguale all'indirizzo della pagina", !canon.length, canon.map(([p]) => p).join(", "));
  const h1 = pag.filter(([, v]) => (v.html.match(/<h1[\s>]/g) || []).length !== 1);
  ok("Crawl", "Un solo H1 per pagina", !h1.length, h1.map(([p]) => p).join(", "));
  const bozze = pag.filter(([, v]) => v.html.includes('class="bozza"'));
  ok("Bozze", "Nessuna bozza visibile nella build di produzione", !bozze.length, bozze.map(([p]) => p).join(", "));
  const rotti = [];
  for (const [u, da] of risorse) { if (pagine.has(u)) continue; const r = await fetch(BASE + u, { method: "GET" }); if (r.status !== 200) rotti.push(`${u} (da ${da}) ${r.status}`); }
  ok("Crawl", "Nessun collegamento o risorsa interrotta", !rotti.length, rotti.join(", "));
  const ancoreRotte = ancore.filter(([, p, id]) => pagine.has(p) && pagine.get(p).status === 200 && !pagine.get(p).ids.has(id));
  ok("Crawl", "Ogni rimando a una sezione la trova", !ancoreRotte.length, ancoreRotte.slice(0, 5).map((a) => a.join(" → ")).join(", "));
  ok("Crawl", "Pagina inesistente risponde 404", (await fetch(BASE + "/pagina-che-non-esiste")).status === 404);

  // ---------- 2. Guide in revisione: noindex e non pubbliche ----------
  const src = await readFile("lib/pages.ts", "utf8");
  const guide = [...src.slice(src.indexOf("export const GUIDES")).matchAll(/slug: "([^"]+)",[\s\S]*?reviewed: (true|false)/g)].map((m) => ({ slug: m[1], rivista: m[2] === "true" }));
  for (const g of guide) {
    const r = await fetch(`${BASE}/guide/${g.slug}`); const html = await r.text();
    if (g.rivista) ok("Guide", `${g.slug}: rivista, pubblicata e indicizzabile`, r.status === 200 && !/noindex/.test(html));
    else ok("Guide", `${g.slug}: in revisione, non pubblicata (404) e non collegata`, r.status === 404 && ![...risorse.keys()].includes(`/guide/${g.slug}`), `status ${r.status}`);
  }
  if (!guide.some((g) => g.rivista)) ok("Guide", "Indice /guide assente finché nessuna guida è rivista", (await fetch(BASE + "/guide")).status === 404);

  // ---------- 3. Intestazioni di sicurezza e cache ----------
  const h = (await fetch(BASE + "/")).headers;
  ok("Sicurezza", "Content-Security-Policy con frame-ancestors e object-src none", /frame-ancestors 'self'/.test(h.get("content-security-policy") || "") && /object-src 'none'/.test(h.get("content-security-policy") || ""));
  for (const [k, v] of [["x-content-type-options", "nosniff"], ["referrer-policy", "strict-origin-when-cross-origin"], ["x-frame-options", "SAMEORIGIN"], ["cross-origin-opener-policy", "same-origin"]]) ok("Sicurezza", `${k}: ${v}`, h.get(k) === v, h.get(k));
  ok("Sicurezza", "Permissions-Policy presente", !!h.get("permissions-policy"));
  ok("Sicurezza", "Nessuna intestazione X-Powered-By", !h.get("x-powered-by"));
  ok("Versione", "Il sito dichiara il commit servito (X-Sito-Versione)", !!h.get("x-sito-versione"));
  ok("Cache", "Font in cache per un anno", /immutable/.test((await fetch(BASE + "/fonts/geist.woff2")).headers.get("cache-control") || ""));
  ok("Cache", "Immagini in cache per 30 giorni", /max-age=2592000/.test((await fetch(BASE + "/img/marco.webp")).headers.get("cache-control") || ""));
  const api = await fetch(BASE + "/api/lead");
  ok("Sicurezza", "L'API del modulo accetta solo POST", api.status === 405, api.status);

  // ---------- 4. Redirect permanenti in un solo passaggio ----------
  for (const [da, a] of [
    ["/progettazione-edilizia.html", "/progettazione-architettonica"],
    ["/servizi/", "/servizi"],
    ["/direzione-lavori-sicurezza-cantieri", "/direzione-lavori"],
    ["/metodo/?x=1", "/metodo?x=1"],
    ["/due-diligence-immobiliare-investitori/index.html", "/due-diligence-immobiliare"],
    ["/due-diligence-immobiliare-investitori/index.html?utm_source=verifica", "/due-diligence-immobiliare?utm_source=verifica"]
  ]) {
    const r = await fetch(BASE + da, { redirect: "manual" }); const loc = r.headers.get("location") || "";
    const fine = loc ? await fetch(new URL(loc, BASE), { redirect: "manual" }) : null;
    ok("Redirect", `${da} → ${a} con 308 e un solo passaggio`, r.status === 308 && loc.endsWith(a) && fine?.status === 200, `${r.status} ${loc} → ${fine?.status}`);
  }

  // ---------- 5. Browser: accessibilità WCAG 2.2 AA, tastiera, modulo ----------
  const AXE = await readFile("node_modules/axe-core/axe.min.js", "utf8");
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const pg = await ctx.newPage();
  const errori = []; pg.on("pageerror", (e) => errori.push(String(e))); pg.on("console", (m) => { if (m.type() === "error" && !/status of 4\d\d/.test(m.text())) errori.push(m.text()); });
  for (const p of ["/", "/servizi", "/costruire-casa", "/rilievi-laser-scanner", "/sanatoria-edilizia", "/due-diligence-immobiliare", "/lavori", "/lavori/villa-tradate", "/metodo", "/studio", "/privacy"]) {
    await pg.goto(BASE + p, { waitUntil: "networkidle" });
    await pg.addScriptTag({ content: AXE });
    const v = await pg.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }).then((r) => r.violations.map((x) => `${x.id} (${x.nodes.length})`)));
    ok("Accessibilità", `axe WCAG 2.2 AA su ${p}`, !v.length, v.join(", "));
  }
  ok("Console", "Nessun errore JavaScript nelle pagine", !errori.length, errori.slice(0, 3).join(" | "));

  // galleria: finestra modale
  await pg.goto(BASE + "/lavori", { waitUntil: "networkidle" });
  await pg.locator(".case-main").first().focus(); await pg.keyboard.press("Enter"); await pg.waitForTimeout(300);
  const dentro = [await pg.evaluate(() => !!document.activeElement?.closest("[role=dialog]"))];
  for (let i = 0; i < 6; i++) { await pg.keyboard.press("Tab"); dentro.push(await pg.evaluate(() => !!document.activeElement?.closest("[role=dialog]"))); }
  await pg.keyboard.press("Shift+Tab"); dentro.push(await pg.evaluate(() => !!document.activeElement?.closest("[role=dialog]")));
  ok("Galleria", "All'apertura il focus entra nella finestra", dentro[0]);
  ok("Galleria", "Tab e Maiusc+Tab restano nella finestra", dentro.every(Boolean), `${dentro.filter((x) => !x).length} uscite`);
  await pg.keyboard.press("Escape"); await pg.waitForTimeout(200);
  ok("Galleria", "Esc chiude e il focus torna al pulsante", (await pg.locator(".lbx").count()) === 0 && await pg.evaluate(() => document.activeElement?.classList.contains("case-main")));

  const filtri = pg.getByRole("group", { name: "Filtra i progetti per intervento" });
  await filtri.getByRole("button", { name: /Ristrutturazioni/ }).click();
  const recuperi = await pg.locator("article:visible [data-album]").evaluateAll((album) => album.map((a) => a.dataset.album));
  await filtri.getByRole("button", { name: /Nuove costruzioni/ }).click();
  const nuovi = await pg.locator("article:visible [data-album]").count();
  await filtri.getByRole("button", { name: /Tutti/ }).click();
  ok("Galleria", "L’indice distingue i quattro nuovi interventi dai due recuperi", recuperi.join() === "sottotetto-azzate,appartamento-gallarate" && nuovi === 4 && await pg.locator("article:visible [data-album]").count() === 6);

  // contesto del contatto
  await pg.goto(BASE + "/", { waitUntil: "networkidle" });
  const percorsi = await pg.getByRole("navigation", { name: "Scegli un servizio" }).evaluate((nav) => ({
    primaDeiNumeri: !!(nav.compareDocumentPosition(document.querySelector(".stats")) & Node.DOCUMENT_POSITION_FOLLOWING),
    indirizzi: [...nav.querySelectorAll("a")].map((link) => link.getAttribute("href"))
  }));
  ok("Home", "I percorsi portano ai servizi pertinenti e precedono i numeri dello Studio", percorsi.primaDeiNumeri && percorsi.indirizzi.join(" ") === "/ristrutturare-casa /costruire-casa#lotto /verifica-conformita-immobile /servizi#rilievi");
  ok("Modulo", "In home nessun servizio preselezionato", (await pg.locator("#contatti input[name=need]:checked").count()) === 0);
  const homeForm = pg.locator("#contatti form");
  await homeForm.getByRole("radio", { name: "Comprare o vendere" }).check();
  await homeForm.getByRole("button", { name: "Avanti" }).click();
  const homeFocus = await pg.waitForFunction(() => document.activeElement?.id === "f-comune", null, { timeout: 3000 }).then(() => true, () => false);
  ok("Modulo", "In home la scelta dell'esigenza porta al Comune", homeFocus);

  const progetti = await pg.locator("#lavori .pg a").evaluateAll((a) => a.map((link) => link.getAttribute("href")));
  ok("Home", "Sei schede raggiungibili direttamente", new Set(progetti).size === 6 && progetti.every((url) => url.startsWith("/lavori/")));
  const studio = pg.locator("section[aria-labelledby=titolo-studio]");
  const palette = await pg.evaluate(() => {
    const stile = (selector) => getComputedStyle(document.querySelector(selector));
    const riferimento = stile(":root").getPropertyValue("--acc").trim();
    const accenti = ["#titolo-studio em", "#servizi h2 em", "#lavori h2 em", "footer .big em"]
      .map(sel => stile(sel).color);
    accenti.push(stile("section[aria-labelledby=titolo-studio] a[href='/servizi']").backgroundColor,
      stile("nav.links a.btn").backgroundColor);
    return { riferimento, accenti, home: stile("body").getPropertyValue("--acc").trim() };
  });
  ok("Home", "Apertura, pulsante, servizi, progetti e footer condividono l’ambra del sito",
    palette.home === palette.riferimento && new Set(palette.accenti).size === 1, JSON.stringify(palette));
  ok("Home", "Apertura dedicata allo Studio e ai servizi prima dei progetti",
    await studio.getByRole("heading", { level: 1, name: "Progettazione e servizi per l’edilizia" }).isVisible()
    && await studio.locator("a[href='/studio'], a[href='/servizi']").count() === 2
    && !await studio.locator("a[href^='/lavori/']").count() && !await pg.locator("#viste-gallarate").count());
  const confronto = studio.getByRole("slider", { name: "Confronta render e disegno della villa" });
  const visteVilla = [];
  for (const [nome, quota] of [["Disegno", "100"], ["Render", "0"], ["Confronta", "37"]]) {
    const scelta = studio.getByRole("button", { name: nome, exact: true });
    await scelta.click();
    visteVilla.push(await confronto.inputValue() === quota && await scelta.getAttribute("aria-pressed") === "true"
      && await confronto.evaluate((e) => getComputedStyle(e).getPropertyValue("--stl-tratto").trim()) === quota + "%");
  }
  ok("Home", "Le tre viste sono selezionabili senza movimento e senza cambiare pagina",
    visteVilla.every(Boolean) && !await studio.locator("canvas").count());
  await confronto.press("ArrowRight");
  ok("Home", "Confronto regolabile dalla tastiera con valore accessibile",
    await confronto.inputValue() === "38" && await confronto.getAttribute("aria-valuetext") === "38% disegno, 62% render");
  const areeHome = pg.getByRole("group", { name: "Aree di servizio" });
  const scelteArea = areeHome.getByRole("radio");
  const linkPrestazioni = areeHome.locator("li a");
  const indirizziPrestazioni = await linkPrestazioni.evaluateAll(links => links.map(link => link.getAttribute("href")));
  ok("Home", "Le quattro aree rendono accessibili le 22 schede di servizio",
    await scelteArea.count() === 4 && indirizziPrestazioni.length === 22 && new Set(indirizziPrestazioni).size === 22
    && await scelteArea.first().isChecked() && await areeHome.locator("li a:visible").count() === 6);
  await scelteArea.first().press("ArrowRight");
  const areaRilievi = areeHome.locator("#prestazioni-rilievi");
  ok("Home", "La tastiera seleziona i rilievi e mostra solo le prestazioni dell’area",
    await scelteArea.nth(1).isChecked() && await areaRilievi.locator("img[src*='rilievi-slam']").isVisible()
    && await areaRilievi.locator("li a:visible").count() === 3 && await areeHome.locator("li a:visible").count() === 3);
  const elenchi = [];
  for (const i of [2, 3, 0]) {
    await scelteArea.nth(i).check();
    elenchi.push(await areeHome.locator("li a:visible").count());
  }
  ok("Home", "Le selezioni cambiano elenco e permettono di tornare a Progettazione", elenchi.join() === "8,5,6");

  const album = pg.locator("[data-album]");
  const misure = await album.evaluateAll(figure => figure.map(fig => {
    const foto = fig.querySelector(".case-main").getBoundingClientRect();
    const barra = fig.querySelector("figcaption").getBoundingClientRect();
    return [foto.width, foto.height, barra.bottom - foto.top].map(Math.round).join("/");
  }));
  ok("Galleria", "Riquadri e barre comandi allineati per i sei progetti", misure.length === 6 && new Set(misure).size === 1 && !await pg.locator(".case-th").count(), misure);
  ok("Galleria", "La riduzione del movimento ferma le anteprime automatiche", await pg.locator("[data-auto='false']").count() === 6);
  const piscina = pg.locator("[data-album=bifamiliare-vendita]");
  await piscina.locator(".case-main").press("ArrowLeft");
  ok("Galleria", "Dalla prima vista si passa all’ultima senza cambiare progetto", (await piscina.locator("figcaption").innerText()).includes("04 / 04"));
  await piscina.locator(".case-main").press("Enter");
  await pg.locator("dialog[open] img").waitFor();
  await pg.keyboard.press("ArrowRight");
  await pg.keyboard.press("Escape");
  await pg.locator("dialog[open]").waitFor({ state: "hidden" });
  ok("Galleria", "La vista scelta a tutto schermo si conserva nell’anteprima", (await piscina.locator("figcaption").innerText()).includes("01 / 04"));
  await pg.goto(BASE + "/lavori/appartamento-gallarate", { waitUntil: "networkidle" });
  // Cambio manuale di vista. Il disegno viene richiesto solo alla prima attivazione.
  const mostra = pg.getByRole("button", { name: "Mostra il disegno" });
  const disegno = pg.getByAltText("Disegno al tratto della stessa zona giorno");
  ok("Scheda Gallarate", "Il disegno non viene precaricato", !await disegno.count()
    && !(await pg.evaluate(() => performance.getEntriesByType("resource").some((x) => x.name.includes("gallarate-linee")))));
  await mostra.focus();
  await pg.keyboard.press("Enter");
  await pg.getByRole("button", { name: "Torna al render" }).waitFor();
  ok("Scheda Gallarate", "Gallarate si apre da tastiera con tre annotazioni e mantiene il focus",
    await disegno.evaluate((img) => img.naturalWidth > 0 && img.getAttribute("aria-hidden") === "false")
    && await pg.locator("#viste-gallarate span").count() === 3
    && await pg.evaluate(() => document.activeElement?.textContent === "Torna al render"));
  await pg.keyboard.press("Space");
  ok("Scheda Gallarate", "Il secondo comando ripristina il render", await mostra.isVisible() && await disegno.getAttribute("aria-hidden") === "true");

  await pg.goto(BASE, { waitUntil: "networkidle" });
  await pg.getByText("Sto valutando un lotto", { exact: true }).click();
  await pg.waitForURL(BASE + "/costruire-casa#lotto");
  const fase = pg.locator("#incarico details");
  await fase.locator("summary").click();
  const linksFasi = fase.locator("a");
  ok("Servizi", "L’indice copre tutte le fasi e mantiene la scelta del lotto facoltativa",
    await linksFasi.count() === 18 && await pg.inputValue("#f-tipo") === "");
  await linksFasi.last().click();
  await pg.waitForURL(BASE + "/costruire-casa#fase-18");
  const lotto = pg.getByRole("link", { name: /Chiedi la valutazione del lotto/ });
  await lotto.click();
  await pg.waitForFunction(() => document.activeElement?.id === "f-comune");
  ok("Modulo", "Dal lotto si arriva al Comune con terreno e studio di fattibilità preselezionati",
    await pg.inputValue("#f-tipo") === "Terreno o lotto" && await pg.inputValue("#d-Intervento") === "Studio di fattibilità del lotto");
  await pg.fill("#f-comune", "Tradate (VA)");
  await pg.getByRole("link", { name: "Parliamo del progetto completo" }).click();
  await pg.waitForFunction(() => document.activeElement?.id === "f-comune");
  ok("Modulo", "Passando al progetto completo cambia la richiesta e si conserva il Comune",
    await pg.inputValue("#d-Intervento") === "Nuova costruzione" && await pg.inputValue("#f-comune") === "Tradate (VA)");
  await lotto.click();
  await pg.selectOption("#f-tipo", "Appartamento");
  ok("Modulo", "La tipologia è modificabile e il cambio rimuove l’intervento incompatibile senza perdere il Comune",
    await pg.inputValue("#d-Intervento") === "" && await pg.inputValue("#f-comune") === "Tradate (VA)");
  await lotto.click();
  await pg.locator("#contatti button[type=submit]").click();
  await pg.fill("#f-nome", "PROVA LOTTO");
  await pg.fill("#f-mail", "lotto@example.com");
  await pg.check("#f-priv");
  await pg.locator("#contatti button[type=submit]").click();
  await pg.waitForSelector(".done.on");
  const richiestaLotto = stub.righe.find((r) => r.nome === "PROVA LOTTO");
  ok("Modulo", "La fattibilità arriva nel gestionale con categoria compatibile e dettagli corretti",
    richiestaLotto?.pagina === "/costruire-casa" && richiestaLotto.need === "ristrutturare"
    && richiestaLotto.tipo === "Terreno o lotto" && richiestaLotto.dettagli.Intervento === "Studio di fattibilità del lotto");


  await pg.goto(BASE + "/verifica-conformita-immobile", { waitUntil: "networkidle" });
  const conformitaHero = pg.locator(".svc-hero");
  const risultati = await conformitaHero.getByRole("heading", { name: "Cosa ottieni" }).isVisible()
    && (await conformitaHero.locator(".svc-results").innerText()).includes("Una relazione tecnica");
  ok("Servizi", "La scheda mostra la relazione tecnica nell'apertura", risultati);
  const conformitaForm = pg.locator("#contatti form");
  await conformitaHero.getByRole("link", { name: /Richiedi una valutazione/ }).click();
  await conformitaForm.locator("#f-comune").fill("Tradate (VA)");
  await conformitaForm.getByRole("button", { name: "Cambia esigenza" }).click();
  await conformitaForm.getByRole("radio", { name: "Sanare una difformità" }).check();
  await conformitaForm.getByRole("button", { name: "Avanti" }).click();
  ok("Modulo", "Cambia esigenza aggiorna i dettagli e conserva il Comune",
    (await conformitaForm.locator(".form-context strong").innerText()) === "Sanare una difformità"
    && (await conformitaForm.locator("#f-comune").inputValue()) === "Tradate (VA)"
    && await conformitaForm.getByLabel("Che tipo di difformità, se la conosci").isVisible());

  await pg.goto(BASE + "/lavori/villa-tradate", { waitUntil: "networkidle" });
  ok("Modulo", "Nella scheda progetto il servizio è quello del progetto", (await pg.locator("#contatti input[name=need]:checked").getAttribute("value")) === "ristrutturare");
  ok("Navigazione", "«Contatti» porta al modulo della pagina stessa", (await pg.locator("nav.links a.btn").first().getAttribute("href")) === "#contatti");
  await pg.goto(BASE + "/privacy", { waitUntil: "networkidle" });
  ok("Navigazione", "Dall'informativa «Contatti» porta al modulo della home", (await pg.locator("nav.links a.btn").first().getAttribute("href")) === "/#contatti");

  // Primo accesso senza interazioni, cache vuota e telefono ad alta densità.
  const homeMobile = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 3, hasTouch: true });
  await homeMobile.goto(BASE, { waitUntil: "networkidle" });
  // Incluse le risorse che il browser anticipa a pagina ferma su una connessione veloce.
  await homeMobile.waitForTimeout(2000);
  const apertura = await homeMobile.evaluate(() => {
    const risorse = performance.getEntriesByType("resource");
    const byte = risorse.reduce((somma, r) => somma + r.transferSize, performance.getEntriesByType("navigation")[0].transferSize);
    const [tratto, render] = document.querySelectorAll("section[aria-labelledby=titolo-studio] figure img");
    const foto = tratto?.naturalWidth > 0 && tratto.currentSrc.endsWith("/locate-prospettiva.svg")
      && render?.naturalWidth > 0 && render.currentSrc.endsWith("/bp-03-m.webp");
    return { byte, foto };
  });
  ok("Prestazioni", "Home a 390 px e densità 3× con immagini adattate ed entro 650 KiB",
    apertura.foto && apertura.byte > 0 && apertura.byte <= 650 * 1024, JSON.stringify(apertura));
  const anteprimeMobile = homeMobile.locator("#lavori .case-main");
  const iniziali = await anteprimeMobile.locator("img").count();
  await anteprimeMobile.first().scrollIntoViewIfNeeded();
  await anteprimeMobile.first().locator("img").first().evaluate(img => img.decode());
  ok("Prestazioni", "Il primo album si carica avvicinandosi ai progetti senza anticipare tutte le gallerie",
    iniziali === 0 && await anteprimeMobile.first().locator("img").first().isVisible()
    && await anteprimeMobile.last().locator("img").count() === 0);
  await homeMobile.close();
  await verificaVisore(b, BASE, AXE, ok);

  // ---------- 6. Modulo lead dall'inizio al salvataggio (Supabase finto) ----------
  const prima = stub.righe.length;
  const ctx2 = await b.newContext({ viewport: { width: 1280, height: 900 }, extraHTTPHeaders: { "x-forwarded-for": "10.0.0.1" } });
  const dominio = "https://www.studiotecnicolombardo.com";
  let richiesteTag = 0;
  await ctx2.route(`${dominio}/**`, async (route) => {
    const url = new URL(route.request().url());
    const risposta = await route.fetch({ url: BASE + url.pathname + url.search });
    await route.fulfill({ response: risposta });
  });
  await ctx2.route("https://www.googletagmanager.com/**", async (route) => {
    richiesteTag++;
    await route.fulfill({ contentType: "application/javascript", body: `
      document.cookie = '_ga=test; Path=/; Secure';
      document.cookie = '_ga=precedente; Domain=studiotecnicolombardo.com; Path=/; Secure';
    ` });
  });
  const f = await ctx2.newPage();
  const comandiTag = () => f.evaluate(() => (window.dataLayer || []).map((comando) => Array.from(comando)));
  const eventi = async (nome) => (await comandiTag()).filter(([tipo, evento]) => tipo === "event" && evento === nome);

  await f.goto(`${dominio}/?utm_source=verifica&email=test%40example.com`, { waitUntil: "networkidle" });
  const banner = f.getByRole("region", { name: "Statistiche di navigazione" });
  await banner.waitFor();
  // Il dominio è simulato sul server locale. Il pannello non deve oscurare i controlli al primo accesso.
  for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [1440, 900]]) {
    await f.setViewportSize({ width, height });
    const ostacoli = await f.evaluate(async () => {
      const nascosti = [];
      const avviso = document.querySelector(".cookie-inline");
      const links = document.querySelectorAll("main nav[aria-label='Scegli un servizio'] a, main section[aria-labelledby='titolo-studio'] a[href='/servizi'], main section[aria-labelledby='titolo-studio'] a[href='/studio']");
      for (const link of links) {
        link.focus();
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const r = link.getBoundingClientRect();
        const sopra = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (!link.contains(sopra) || r.height < 44 || r.left < 0 || r.right > innerWidth) nascosti.push(link.innerText);
      }
      if (links.length !== 6 || !avviso || getComputedStyle(avviso).position === "fixed") nascosti.push("struttura");
      return nascosti;
    });
    ok("Accessibilità", `Primo accesso a ${width} px, comandi visibili con focus e avviso aperto`, !ostacoli.length, ostacoli.join(", "));
  }
  await f.setViewportSize({ width: 1280, height: 900 });
  await f.addScriptTag({ content: AXE });
  const avvisoAxe = await f.evaluate(() => window.axe.run(".cookie-inline").then((r) => r.violations.map((v) => v.id)));
  ok("Accessibilità", "axe sul pannello di consenso al primo accesso", !avvisoAxe.length, avvisoAxe.join(", "));
  ok("Statistiche", "Prima della scelta il tag non viene richiesto", richiesteTag === 0 && (await comandiTag()).length === 0);
  await banner.getByRole("button", { name: "Chiudi e usa solo i necessari" }).click();
  await f.reload({ waitUntil: "networkidle" });
  ok("Statistiche", "La chiusura conserva il rifiuto anche al ricaricamento", !(await banner.isVisible()) && richiesteTag === 0);
  await f.getByRole("button", { name: "Preferenze cookie" }).click();
  await banner.getByRole("button", { name: "Consenti statistiche" }).click();
  await f.waitForFunction(() => document.cookie.includes("_ga=test"));
  const comandi = await comandiTag();
  ok("Statistiche", "Dopo il consenso si misura una visita senza dati estranei alla campagna",
    richiesteTag === 1 && (await eventi("page_view")).length === 1
    && comandi.find(([tipo]) => tipo === "set")?.[1].page_location === `${dominio}/?utm_source=verifica`);

  await f.getByRole("navigation", { name: "Scegli un servizio" }).locator('a[href="/ristrutturare-casa"]').click();
  await f.waitForURL(`${dominio}/ristrutturare-casa`);
  await f.waitForFunction(() => (window.dataLayer || []).filter((c) => c[0] === "event" && c[1] === "page_view").length >= 2);
  ok("Statistiche", "Il cambio pagina interno registra una sola visualizzazione", (await eventi("page_view")).length === 2 && richiesteTag === 1);

  const telefono = f.locator('footer a[href^="tel:"]');
  await telefono.evaluate((link) => link.addEventListener("click", (event) => event.preventDefault(), { once: true }));
  await telefono.click();
  const clickTelefono = await eventi("click_to_call");
  ok("Statistiche", "Il clic sul telefono è misurato senza trasmettere il numero", clickTelefono.length === 1 && clickTelefono[0].length === 2);

  ok("Modulo", "Nella scheda servizio il servizio è preselezionato", (await f.locator("#contatti input[name=need]:checked").getAttribute("value")) === "ristrutturare");
  await f.locator(".svc-hero").getByRole("link", { name: /Richiedi una valutazione/ }).click();
  const focusOk = await f.waitForFunction(() => document.activeElement?.id === "f-comune", null, { timeout: 3000 }).then(() => true, () => false);
  ok("Modulo", "Dalla scheda la valutazione parte direttamente dal Comune", focusOk, await f.evaluate(() => document.activeElement?.id || document.activeElement?.tagName));
  await f.fill("#f-comune", "Tradate (VA)"); await f.fill("#f-desc", "Prova automatica: ristrutturazione bagno");
  // il passaggio al gruppo successivo sposta il focus al fotogramma dopo: chi è già in un campo del gruppo non deve perderlo
  const nonRuba = await f.evaluate(async () => {
    document.querySelector("#contatti button[type=submit]").click();
    await new Promise((r) => setTimeout(r, 0));
    const mail = document.querySelector("#f-mail"); mail.focus();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return document.activeElement === mail;
  });
  ok("Modulo", "Il passaggio al gruppo successivo non toglie il focus a chi sta già scrivendo", nonRuba);
  await f.fill("#f-nome", "PROVA AUTOMATICA"); await f.fill("#f-mail", "prova@example.com"); await f.check("#f-priv");
  await f.waitForTimeout(2700); // tempo realistico di compilazione: non deve scattare l'annotazione «invio rapido»
  await fetch(stub.url + "/__fallisci?n=1"); // primo invio: il database risponde con un errore
  await f.locator("#contatti button[type=submit]").click(); await f.waitForTimeout(800);
  const msg = await f.locator("#contatti .err").innerText();
  ok("Modulo", "Errore del database: messaggio chiaro con telefono, dati conservati", /0331/.test(msg) && (await f.inputValue("#f-nome")) === "PROVA AUTOMATICA", msg);
  ok("Modulo", "Errore del database: nessuna riga parziale salvata", stub.righe.length === prima);
  ok("Statistiche", "Un invio fallito non genera alcuna conversione", (await eventi("generate_lead")).length === 0);
  await f.locator("#contatti button[type=submit]").click(); await f.waitForSelector(".done.on", { timeout: 8000 });
  const testo = await f.locator(".done.on").innerText();
  const ref = (testo.match(/STL-\d{6}-[A-Z0-9]{4}/) || [])[0];
  const riga = stub.righe.find((r) => r.ref === ref);
  ok("Modulo", "Nuovo tentativo: richiesta salvata e riferimento mostrato all'utente", !!ref && !!riga, testo);
  ok("Modulo", "Riga salvata con servizio, comune, pagina, consenso e chiave di idempotenza", riga && riga.need === "ristrutturare" && riga.comune === "Tradate (VA)" && riga.pagina === "/ristrutturare-casa" && riga.privacy_at && riga.privacy_version && riga.client_key && !riga.dettagli.verifica, JSON.stringify(riga || {}).slice(0, 200));
  const richieste = await eventi("generate_lead");
  ok("Statistiche", "L'invio salvato genera una conversione senza trasmettere il contenuto del modulo", richieste.length === 1 && richieste[0].length === 2);
  await f.getByRole("button", { name: "Preferenze cookie" }).click();
  await banner.getByRole("button", { name: "Solo necessari" }).click();
  await telefono.evaluate((link) => link.addEventListener("click", (event) => event.preventDefault(), { once: true }));
  await telefono.click();
  ok("Statistiche", "La revoca rimuove il cookie e blocca gli eventi successivi",
    !(await f.evaluate(() => document.cookie.includes("_ga="))) && (await eventi("click_to_call")).length === 1);

  // chiamate dirette all'API
  const invia = (corpo, ip) => fetch(BASE + "/api/lead", { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(corpo) });
  const base = { need: "rilievo", comune: "Locate Varesino (CO)", nome: "PROVA API", email: "api@example.com", privacy: true, elapsed: 9000, pagina: "/rilievi-laser-scanner" };
  const ck = "3f2a9c1e-5b7d-4e8a-9c21-7d4e5f6a8b90";
  const r1 = await (await invia({ ...base, client_key: ck }, "10.0.0.2")).json();
  const r2 = await (await invia({ ...base, client_key: ck }, "10.0.0.2")).json();
  ok("Duplicati", "Doppio invio con la stessa chiave: una sola riga, stesso riferimento", r1.ref && r1.ref === r2.ref && r2.duplicate === true && stub.righe.filter((r) => r.client_key === ck).length === 1, JSON.stringify([r1, r2]));
  const v1 = await invia({ ...base, nome: "" }, "10.0.0.3"); const v2 = await invia({ ...base, need: "inventato" }, "10.0.0.3"); const v3 = await invia({ ...base, email: "", telefono: "" }, "10.0.0.3");
  ok("Validazione", "Dati mancanti o non validi: 422 con spiegazione", v1.status === 422 && v2.status === 422 && v3.status === 422 && (await v1.json()).error);
  const n0 = stub.righe.length;
  const hp = await (await invia({ ...base, website: "http://spam.example" }, "10.0.0.4")).json();
  ok("Antispam", "Campo trappola compilato: nessun salvataggio", hp.ok && stub.righe.length === n0);
  const ra = await (await invia({ ...base, elapsed: 700 }, "10.0.0.5")).json();
  const rr = stub.righe.find((r) => r.ref === ra.ref);
  ok("Antispam", "Invio rapidissimo: salvato con annotazione, non scartato in silenzio", rr && /verificare/.test(rr.dettagli.verifica || ""), JSON.stringify(ra));
  const stati = [];
  for (let i = 0; i < 6; i++) stati.push((await invia({ ...base, nome: `PROVA LIMITE ${i}` }, "10.0.0.9")).status);
  ok("Antispam", "Oltre 5 invii in 10 minuti dallo stesso indirizzo: 429 con messaggio", stati.slice(0, 5).every((s) => s === 201) && stati[5] === 429, stati.join(","));

  // contratto con il gestionale STUDIO
  const lista = await (await fetch(`${stub.url}/rest/v1/leads?select=${CAMPI_GESTIONALE}&order=created_at.desc&limit=300`, { headers: { apikey: CHIAVE_TEST } })).json();
  const mancanti = CAMPI_GESTIONALE.split(",").filter((c) => lista.some((r) => r[c] === undefined));
  ok("Gestionale", "Le richieste salvate hanno tutti i campi letti dal gestionale", lista.length && !mancanti.length, mancanti.join(", "));
  const nuove = await (await fetch(`${stub.url}/rest/v1/leads?select=id&stato=eq.nuovo&visto_at=is.null&limit=100`, { headers: { apikey: CHIAVE_TEST } })).json();
  ok("Gestionale", "Le nuove richieste compaiono tra le «nuove non viste» del gestionale", nuove.some((r) => r.id === riga?.id));
  ok("Sicurezza", "Il sito usa la chiave segreta solo dal server", (await fetch(stub.url + "/__chiamate").then((r) => r.json())).every((c) => c.apikey));
  await b.close();

  // ---------- 7. Date della sitemap ----------
  const date2 = await new Promise((res) => { const p = spawn("node", ["scripts/date-contenuti.mjs", "--controlla"], { stdio: "pipe" }); let o = ""; p.stdout.on("data", (d) => (o += d)); p.stderr.on("data", (d) => (o += d)); p.on("close", (c) => res([c, o])); });
  ok("Sitemap", "Date dei contenuti aggiornate dopo l'ultima modifica dei testi", date2[0] === 0, date2[1]);
} catch (e) {
  ok("Esecuzione", "I controlli sono arrivati alla fine", false, e.stack || e);
}

const falliti = esiti.filter((e) => !e.ok);
for (const e of esiti) console.log(`${e.ok ? "✓" : "✗"} [${e.area}] ${e.nome}${e.ok ? "" : "\n    " + e.dettaglio}`);
console.log(`\n${esiti.length - falliti.length} superati su ${esiti.length}`);
await writeFile("tests/ultimo-esito.json", JSON.stringify(esiti, null, 1));
if (falliti.length && logSito) console.log("\nUltime righe del server:\n" + logSito.split("\n").slice(-15).join("\n"));
await chiudi(falliti.length ? 1 : 0);
