// Dati sintetici in memoria. Nessun file di clienti viene letto dai test o incluso nel repository.
function campione(versione, n) {
  const intestazione = versione === 4 ? 375 : 227;
  const passo = versione === 4 ? 30 : 20;
  const dati = Buffer.alloc(intestazione + passo * n);
  dati.write("LASF");
  dati[24] = 1;
  dati[25] = versione;
  dati.writeUInt16LE(intestazione, 94);
  dati.writeUInt32LE(intestazione, 96);
  dati[104] = versione === 4 ? 6 : 0;
  dati.writeUInt16LE(passo, 105);
  if (versione === 4) dati.writeBigUInt64LE(BigInt(n), 247);
  else dati.writeUInt32LE(n, 107);
  for (const i of [131, 139, 147]) dati.writeDoubleLE(0.001, i);
  for (const i of [155, 163, 171]) dati.writeDoubleLE(2345678, i);
  for (let i = 0; i < n; i++) {
    const p = intestazione + i * passo;
    dati.writeInt32LE(i % 101 - 50, p);
    dati.writeInt32LE((i * 13) % 97, p + 4);
    dati.writeInt32LE(i % 53, p + 8);
    if (versione === 4) dati.writeUInt16LE(i % 1024, p + 12);
  }
  return dati;
}

export async function verificaVisore(browser, base, axe, ok) {
  const p = await browser.newPage({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });
  p.setDefaultTimeout(7500);
  const errori = [];
  p.on("pageerror", e => errori.push(e.message));
  const box = p.locator("#esplora");
  const pulsante = name => box.getByRole("button", { name, exact: true });
  const canvas = box.locator("canvas");
  const impronta = i => canvas.nth(i).evaluate(el => {
    const pixels = el.getContext("2d").getImageData(0, 0, el.width, el.height).data;
    let h = 0;
    for (let j = 3; j < pixels.length; j += 4) h = Math.imul(h ^ pixels[j], 16777619);
    return h;
  });
  const stabile = () => p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))));
  await p.goto(base + "/rilievi-laser-scanner#esplora", {waitUntil:"networkidle"});
  const avvia = pulsante("Attiva il modello 3D");
  if (await avvia.isVisible()) await avvia.click();
  await pulsante("Sezione").waitFor();
  await stabile();
  const vol = await impronta(0), sec = await impronta(1);
  ok("Rilievi", "La sezione e il volume si aprono sullo stesso modello dichiarato dimostrativo",
    !!vol && !!sec && await box.getByText("Modello dimostrativo", {exact:true}).isVisible());
  const cursore = box.getByRole("slider");
  const da = await cursore.inputValue();
  await cursore.press("ArrowRight");
  await stabile();
  ok("Rilievi", "Un passo da tastiera aggiorna sia il taglio 3D sia il foglio",
    Number(await cursore.inputValue()) === Number(da) + 1 && await impronta(0) !== vol && await impronta(1) !== sec);
  await pulsante("Ripristina").click();
  await stabile();
  ok("Rilievi", "Il ripristino ricostruisce la stessa sezione", await impronta(1) === sec && await cursore.inputValue() === da);
  await pulsante("Pianta").click();
  await stabile();
  const pianta = await impronta(1);
  await pulsante("Ruota a sinistra").click();
  await stabile();
  ok("Rilievi", "La pianta rimane stabile quando si ruota il punto di osservazione",
    !!pianta && pianta !== sec && await impronta(1) === pianta && await cursore.getAttribute("aria-label") === "Altezza del taglio");
  await pulsante("Intensità").click();
  await pulsante("Volume 3D").click();
  ok("Rilievi", "Vista completa e colore per intensità disponibili", await canvas.count() === 1 && await pulsante("Intensità").getAttribute("aria-pressed") === "true");
  await pulsante("Sezione").click();
  await box.locator("summary").click();
  await p.addScriptTag({ content: axe });
  const difetti = await p.evaluate(() => window.axe.run("#esplora", {runOnly:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa","best-practice"]}).then(r => r.violations.map(v => v.id)));
  ok("Accessibilità", "axe sul visore attivo e sull’apertura locale", !difetti.length, difetti.join(", "));
  const richieste = [];
  p.on("request", r => { if (r.method() !== "GET" || !r.url().startsWith(base + "/") || r.url().includes("esempio-riservato")) richieste.push(r.method()); });
  const apri = buffer => box.locator("input[type=file]").setInputFiles({ name: "esempio-riservato.las", mimeType: "application/octet-stream", buffer });
  await apri(campione(2, 1024));
  await box.getByText("Campione LAS locale", {exact:true}).waitFor();
  ok("Rilievi", "LAS 1.2 con intensità costante senza scala di intensità fittizia", !await pulsante("Intensità").count());
  await p.context().setOffline(true);
  await apri(campione(4, 300000));
  await pulsante("Intensità").waitFor();
  await stabile();
  ok("Rilievi", "LAS 1.4 in più blocchi letto offline con campione limitato a 160.000 punti",
    (await box.innerText()).includes("160.000") && !!await impronta(0));
  const tagliato = campione(4, 200).subarray(0, 400);
  await apri(tagliato);
  await box.getByRole("alert").waitFor();
  ok("Rilievi", "Un LAS troncato viene respinto senza perdere il campione precedente", (await box.innerText()).includes("160.000"));
  await pulsante("Rimuovi campione").click();
  await box.getByText("Modello dimostrativo", {exact:true}).waitFor();
  await stabile();
  ok("Rilievi", "Rimozione del campione e ritorno alla demo senza invii", !richieste.length && await impronta(1) === sec, richieste.join(", "));
  await p.context().setOffline(false);
  await p.close();

  const mobile = await browser.newPage({ viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  await mobile.addInitScript(() => Object.defineProperty(navigator, "hardwareConcurrency", { value: 2 }));
  mobile.on("pageerror", e => errori.push(e.message));
  await mobile.route("**/*", async r => {
    const url = new URL(r.request().url());
    if (url.hostname !== "anteprima.invalid") return r.abort();
    await r.fulfill({ response: await r.fetch({ url: base + url.pathname + url.search }) });
  });
  await mobile.goto("https://anteprima.invalid/rilievi-laser-scanner#esplora", {waitUntil:"networkidle"});
  const area = mobile.locator("#esplora");
  const attiva = area.getByRole("button", { name: "Attiva il modello 3D" });
  ok("Rilievi", "Su dispositivi con poche risorse il modello parte solo su richiesta",
    await attiva.isVisible() && !await area.locator("canvas").count());
  await attiva.click();
  await area.getByRole("button", {name: "Pianta"}).click();
  ok("Rilievi", "In anteprima remota nessuna selezione di file e comandi senza sbordamenti a 320 px",
    !await area.locator("input[type=file]").count() && await area.evaluate(el => [...el.querySelectorAll("button,input,canvas")].every(e => {
      const r = e.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth && r.height >= 44;
    })));
  await mobile.close();
  ok("Rilievi", "Nessun errore JavaScript nel visore", !errori.length, errori.join(", "));
}
