import type { NextConfig } from "next";

const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' https://vercel.live; style-src 'self' 'unsafe-inline' https://vercel.live; img-src 'self' data: blob: https://vercel.live https://vercel.com; font-src 'self' https://vercel.live https://assets.vercel.com; connect-src 'self' https://vercel.live wss://ws-us3.pusher.com; frame-src https://vercel.live; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // La barra finale la togliamo noi, dopo i redirect storici: così un vecchio indirizzo con la barra arriva a destinazione in un solo salto.
  skipTrailingSlashRedirect: true,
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
          { key: "Content-Security-Policy", value: CSP }
        ]
      }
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
      { source: "/computi-metrici-catasto-successioni-online{/}?", destination: "/successione-immobili", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      { source: "/contatti.php", destination: "/#contatti", permanent: true },
      { source: "/grazie.html", destination: "/", permanent: true },
      { source: "/:path+/", destination: "/:path+", permanent: true }
    ];
  }
};

export default nextConfig;
