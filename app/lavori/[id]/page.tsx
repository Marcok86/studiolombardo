import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Confronto from "@/components/Confronto";
import Galleria from "@/components/Galleria";
import ContactBand from "@/components/ContactBand";
import JsonLd from "@/components/JsonLd";
import { PROGETTI } from "@/lib/progetti";
import { linkLabel, findService } from "@/lib/pages";
import { breadcrumbLd, pageTitle } from "@/lib/site";

// Una pagina per ogni progetto del portfolio (masterplan, Fase 4), generata dai dati di lib/progetti.ts.
export const dynamicParams = false;
export function generateStaticParams() { return PROGETTI.map((p) => ({ id: p.id })); }

const trova = (id: string) => PROGETTI.find((p) => p.id === id);

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = trova((await params).id);
  if (!p) return {};
  const t = `${p.titolo}, ${p.luogo}`;
  const d = `${p.tipo} a ${p.luogo}. ${p.esigenza}`;
  return {
    title: { absolute: pageTitle(t) },
    description: d.length > 155 ? d.slice(0, d.lastIndexOf(" ", 152)) + "…" : d,
    alternates: { canonical: `/lavori/${p.id}` },
    openGraph: { title: t, url: `/lavori/${p.id}`, images: [{ url: `/img/lavori/${p.img[0]}.webp` }] }
  };
}

export default async function ProgettoPage({ params }: { params: Promise<{ id: string }> }) {
  const p = trova((await params).id);
  if (!p) notFound();
  const i = PROGETTI.indexOf(p);
  const prima = PROGETTI[(i - 1 + PROGETTI.length) % PROGETTI.length];
  const dopo = PROGETTI[(i + 1) % PROGETTI.length];
  const dati: [string, string][] = [["Luogo", p.luogo], ["Tipologia", p.tipo]];
  if (p.stato) dati.push(["Stato", p.stato]);
  if (p.anno) dati.push(["Anno", p.anno]);
  dati.push(["Immagini", `${p.img.length} render di progetto`]);
  return (
    <>
      <JsonLd data={breadcrumbLd([["Home", "/"], ["Progetti", "/lavori"], [p.titolo, `/lavori/${p.id}`]])} />
      <section className="subhero lv-hero">
        <div className="wrap" style={{ display: "block" }}>
          <p className="crumb"><Link href="/">Home</Link> / <Link href="/lavori">Progetti</Link></p>
          <p className="eyebrow">{p.tipo} · {p.luogo}</p>
          <h1>{p.titolo}</h1>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <Galleria progetti={[p]} solo />
        </div>
      </section>

      {p.id === "appartamento-gallarate" && <Confronto />}

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap svc">
          <div className="rv">
            <h2>Il progetto in sintesi</h2>
            <dl className="pj-dati">{dati.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            {p.criticita && <><h3 className="pj-h">Le criticità affrontate</h3><ul className="outcome">{p.criticita.map((x) => <li key={x}>{x}</li>)}</ul></>}
            {p.risultati && <><h3 className="pj-h">I risultati</h3><ul className="outcome">{p.risultati.map((x) => <li key={x}>{x}</li>)}</ul></>}
          </div>
          <div className="rv">
            <h2>I servizi dello Studio</h2>
            <p>Le prestazioni svolte in questo progetto, ciascuna con la sua scheda.</p>
            <div className="pj-srv">
              {p.servizi.map((s) => <Link key={s} href={`/${s}`}>{linkLabel(s)}<span>Servizio →</span></Link>)}
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="case-note" style={{ marginTop: 0 }}>Le immagini sono render di progetto elaborati dallo Studio. Indirizzi e committenti non sono pubblicati per riservatezza.</p>
          <nav className="pj-nav" aria-label="Altri progetti">
            <Link href={`/lavori/${prima.id}`}><small>← Progetto precedente</small>{prima.titolo}</Link>
            <Link href="/lavori" className="pj-all">Tutti i progetti</Link>
            <Link href={`/lavori/${dopo.id}`}><small>Progetto successivo →</small>{dopo.titolo}</Link>
          </nav>
        </div>
      </section>
      <ContactBand need={findService(p.servizi[0])?.need ?? "ristrutturare"} title="Hai un progetto simile?" />
    </>
  );
}
