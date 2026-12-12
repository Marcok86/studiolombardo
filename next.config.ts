import type { NextConfig } from "next";

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://vercel.live https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://vercel.live",
  "img-src 'self' data: blob: https://vercel.live https://vercel.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  "font-src 'self' https://vercel.live https://assets.vercel.com",
  "connect-src 'self' https://vercel.live wss://ws-us3.pusher.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.google.com",
  "frame-src https://vercel.live",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'"
].join("; ");

// Commit servito, leggibile dalle intestazioni di ogni risposta (verifica deployment = commit approvato).
const VERSIONE = (process.env.VERCEL_GIT_COMMIT_SHA || process.env.GIT_COMMIT || "locale").slice(0, 7);
// Immagini e logo: 30 giorni in cache. Regola: un'immagine si sostituisce con un nome nuovo (DESIGN.md),
// altrimenti chi è già passato dal sito può vedere la vecchia fino alla scadenza.
const CACHE_STATICI = "public, max-age=2592000, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // La barra finale la togliamo noi, dopo i redirect storici: così un vecchio indirizzo con la barra arriva a destinazione in un solo salto.
  skipTrailingSlashRedirect: true,
  // Provato il foglio di stile in linea (experimental.inlineCss): Next lo ripete tre volte nella pagina
  // (+32 KB compressi per pagina) e in laboratorio peggiora FCP e LCP su telefono. Resta il file separato, in cache.
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Next.js inserisce script in linea per le pagine statiche: senza nonce serve 'unsafe-inline'. vercel.live = barra di commento delle anteprime.
          { key: "Content-Security-Policy", value: CSP },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-Sito-Versione", value: VERSIONE }
        ]
      },
      // font: mai sostituiti con lo stesso nome (in caso, si cambia nome al file)
      { source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/img/:file*", headers: [{ key: "Cache-Control", value: CACHE_STATICI }] },
      { source: "/logo/:file*", headers: [{ key: "Cache-Control", value: CACHE_STATICI }] }
    ];
  },
  async redirects() {
    // Vecchi indirizzi del sito su Aruba → nuove pagine (evita 404 e conserva il posizionamento)
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/pratiche-edilizie-sanatorie.html", destination: "/sanatoria-edilizia", permanent: true },
      { source: "/progettazione-edilizia.html", destination: "/progettazione-architettonica", permanent: true },
      { source: "/direzione-lavori-sicurezza.html", destination: "/direzione-lavori", permanent: true },
      { source: "/direzione-lavori-sicurezza-cantieri{/}?", destination: "/direzione-lavori", permanent: true },
      { source: "/gestione-economica-cantieri.html", destination: "/computo-metrico-contabilita-lavori", permanent: true },
      { source: "/rilievi-laser-slam-gnss.html", destination: "/rilievi-laser-scanner", permanent: true },
      { source: "/verifiche-immobiliari.html", destination: "/verifica-conformita-immobile", permanent: true },
      { source: "/catasto-ape-successioni.html", destination: "/pratiche-edilizie-catastali", permanent: true },
      { source: "/due-diligence-immobiliare-investitori{/}?", destination: "/due-diligence-immobiliare", permanent: true },
      { source: "/due-diligence-immobiliare-investitori/index.html", destination: "/due-diligence-immobiliare", permanent: true },
      { source: "/computi-metrici-catasto-successioni-online{/}?", destination: "/successione-immobili", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      { source: "/contatti.php", destination: "/#contatti", permanent: true },
      { source: "/grazie.html", destination: "/", permanent: true },
      { source: "/progettazione-di-un-nuovo-complesso-residenziale-edificio-nzeb{/}?", destination: "/progettazione-architettonica", permanent: true },
      { source: "/che-cosa-e-lattestato-di-prestazione-energetica{/}?", destination: "/efficienza-energetica-ape", permanent: true },
      { source: "/computi-metrici-catasto-successioni-online/index.html", destination: "/successione-immobili", permanent: true },
      { source: "/:path+/", destination: "/:path+", permanent: true }
    ];
  }
};

export default nextConfig;
