import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICES, GUIDES } from "@/lib/pages";
import { PROGETTI } from "@/lib/progetti";
import { PROFESSIONISTI } from "@/lib/professionisti";
import DATE from "@/lib/date-contenuti.json";

// lastModified = data dell'ultima modifica reale del testo della pagina (scripts/date-contenuti.mjs),
// non l'istante della build. Una pagina nuova, non ancora nell'elenco, prende la data della build.
const date = DATE as Record<string, { data: string }>;
const quando = (path: string) => (date[path] ? new Date(date[path].data + "T12:00:00+01:00") : new Date());
const voce = (path: string, priority: number, lastModified = quando(path)) => ({ url: SITE.url + (path === "/" ? "" : path), lastModified, priority });

export default function sitemap(): MetadataRoute.Sitemap {
  const guide = GUIDES.filter((g) => g.reviewed);
  return [
    voce("/", 1),
    ...SERVICES.map((s) => voce(`/${s.slug}`, 0.9)),
    ...guide.map((g) => voce(`/guide/${g.slug}`, 0.7, new Date(g.updated + "T12:00:00+01:00"))),
    voce("/servizi", 0.9),
    voce("/metodo", 0.8),
    voce("/studio", 0.8),
    voce("/lavori", 0.8),
    ...PROGETTI.map((p) => voce(`/lavori/${p.id}`, 0.6)),
    ...(guide.length ? [voce("/guide", 0.6)] : []),
    ...(PROFESSIONISTI.validato ? [voce("/professionisti", 0.7)] : []),
    voce("/privacy", 0.2)
  ];
}
