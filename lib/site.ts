// Dati ufficiali dello Studio: unica fonte per header, footer, contatti e dati strutturati.
export const SITE = {
  name: "Studio Tecnico Lombardo",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.studiotecnicolombardo.com").replace(/\/$/, ""),
  owner: "Geom. Marco Lombardo",
  albo: "Albo Geometri della Provincia di Como n. 2793",
  piva: "03090650130",
  founded: 2014,
  licensed: 2008,
  phone: "0331 363564",
  phoneHref: "+390331363564",
  email: "info.studiotecnicolombardo@gmail.com",
  street: "Via S. Antonio 5",
  postalCode: "22070",
  city: "Locate Varesino",
  province: "CO",
  area: "Lombardia in presenza, tutta Italia per i servizi a distanza",
  description:
    "Studio tecnico di geometri a Locate Varesino (CO): verifiche di conformità, sanatorie, progettazione, direzione lavori, sicurezza, catasto, successioni e rilievi laser SLAM. Incarichi in Lombardia e servizi a distanza in tutta Italia."
};

export const NEEDS = [
  { id: "compravendita", label: "Comprare o vendere" },
  { id: "sanatoria", label: "Sanare una difformità" },
  { id: "ristrutturare", label: "Ristrutturare o costruire" },
  { id: "successione", label: "Successione e catasto" },
  { id: "impresa", label: "Impresa o investimento" },
  { id: "rilievo", label: "Rilievo 3D o topografico" }
] as const;

export type NeedId = (typeof NEEDS)[number]["id"];
