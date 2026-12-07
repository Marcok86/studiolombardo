import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource-variable/inter-tight";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Studio Tecnico Lombardo · Geometri a Locate Varesino (CO)", template: "%s · Studio Tecnico Lombardo" },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "it_IT", siteName: SITE.name, images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: "Studio Tecnico Lombardo" }] },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" }
};

export const viewport: Viewport = { themeColor: "#151412", width: "device-width", initialScale: 1 };

const org = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": SITE.url + "/#studio",
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phoneHref,
  email: SITE.email,
  image: SITE.url + "/img/og.jpg",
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
      <body>
        <JsonLd data={org} />
        <a href="#main" className="skip">Vai al contenuto</a>
        <Cursor />
        <Nav />
        <SmoothScroll />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
