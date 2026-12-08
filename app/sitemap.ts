import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES, GUIDES } from "@/lib/pages";
import { PROGETTI } from "@/lib/progetti";
import { PROFESSIONISTI } from "@/lib/professionisti";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, priority: 1 },
    ...SERVICES.map((s) => ({ url: `${SITE.url}/${s.slug}`, lastModified: now, priority: 0.9 })),
    ...GUIDES.filter((g) => g.reviewed).map((g) => ({ url: `${SITE.url}/guide/${g.slug}`, lastModified: new Date(g.updated), priority: 0.7 })),
    { url: `${SITE.url}/servizi`, lastModified: now, priority: 0.9 },
    { url: `${SITE.url}/metodo`, lastModified: now, priority: 0.8 },
    { url: `${SITE.url}/studio`, lastModified: now, priority: 0.8 },
    { url: `${SITE.url}/lavori`, lastModified: now, priority: 0.8 },
    ...PROGETTI.map((p) => ({ url: `${SITE.url}/lavori/${p.id}`, lastModified: now, priority: 0.6 })),
    ...(GUIDES.some((g) => g.reviewed) ? [{ url: `${SITE.url}/guide`, lastModified: now, priority: 0.6 }] : []),
    ...(PROFESSIONISTI.validato ? [{ url: `${SITE.url}/professionisti`, lastModified: now, priority: 0.7 }] : []),
    { url: `${SITE.url}/privacy`, lastModified: now, priority: 0.2 }
  ];
}
