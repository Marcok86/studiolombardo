import type { Metadata, Viewport } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import StickyCta from "@/components/StickyCta";
import { CookieNotice } from "@/components/CookiePreferences";
import { PRODUCTION_HOST, PREFERENCE_KEY } from "@/lib/analytics";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Studio Tecnico Lombardo · Geometri a Locate Varesino (CO)", template: "%s · Studio Tecnico Lombardo" },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "it_IT", siteName: SITE.name, images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: "Studio Tecnico Lombardo" }] },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" }
};

export const viewport: Viewport = { themeColor: "#0F1213", width: "device-width", initialScale: 1 };

const org = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": SITE.url + "/#studio",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phoneHref,
  email: SITE.email,
  image: SITE.url + "/img/og.jpg",
  logo: SITE.url + "/logo/sl-logo.png",
  foundingDate: String(SITE.founded),
  founder: { "@type": "Person", name: "Marco Lombardo", jobTitle: "Geometra", hasCredential: SITE.albo },
  address: { "@type": "PostalAddress", streetAddress: SITE.street, postalCode: SITE.postalCode, addressLocality: SITE.city, addressRegion: SITE.province, addressCountry: "IT" },
  areaServed: ["Provincia di Como", "Provincia di Varese", "Città metropolitana di Milano", "Italia"],
  knowsAbout: ["conformità urbanistica e catastale", "sanatoria edilizia", "direzione lavori", "coordinamento della sicurezza CSP CSE", "rilievo laser scanner SLAM", "topografia GNSS RTK", "dichiarazione di successione", "due diligence immobiliare", "frazionamenti e tipi mappali PREGEO", "accatastamenti DOCFA", "stime immobiliari", "perizie tecniche", "studio distributivo", "stima dei costi di ristrutturazione"],
  vatID: "IT" + SITE.piva
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <head>
        <meta name="business-profile-verification" content="DQYNxXEbDv008bnQx-R-5obreGWMNmuLkrV5OYV-rNw" />
        <link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/geist-mono.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* attiva le comparse leggere solo se JavaScript è disponibile: senza JS tutto resta visibile */}
        {/* All'apertura si riserva lo spazio dell'avviso prima del primo disegno, senza avviare Analytics. */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('rv-on');
          if(location.hostname===${JSON.stringify(PRODUCTION_HOST)}) {
            let choice;
            try { choice=localStorage.getItem(${JSON.stringify(PREFERENCE_KEY)}) } catch {}
            if(choice!=='necessary' && choice!=='statistics') document.documentElement.classList.add('cookie-pending')
          }` }} />
      </head>
      <body>
        <JsonLd data={org} />
        <a href="#main" className="skip">Vai al contenuto</a>
        <Nav />
        <SmoothScroll />
        <StickyCta />
        <CookieNotice />
        <main id="main">{children}</main>
        <Footer />
        {/* prima dell'avvio di React: ciò che è già sullo schermo compare subito, la comparsa animata resta solo sotto la piega */}
        <script dangerouslySetInnerHTML={{ __html: "document.querySelectorAll('.rv').forEach(function(e){if(e.getBoundingClientRect().top<innerHeight)e.classList.add('in','now')})" }} />
      </body>
    </html>
  );
}
