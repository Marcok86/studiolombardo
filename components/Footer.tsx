import Link from "next/link";
import { SITE } from "@/lib/site";
import { SERVICES, GUIDES } from "@/lib/pages";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <div className="fbrand">Studio Tecnico Lombardo</div>
            <p style={{ margin: "0 0 14px", maxWidth: "30ch" }}>Geometri a Locate Varesino (CO). Rilievi, progetto, pratiche e cantiere con un solo referente.</p>
            Tel. <a href={`tel:${SITE.phoneHref}`} style={{ display: "inline" }}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email.split("@")[0]}<wbr />@{SITE.email.split("@")[1]}</a>
          </div>
          <div>
            <b>Servizi</b>
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`}>{s.label}</Link>
            ))}
          </div>
          <div>
            <b>Guide</b>
            {GUIDES.map((g) => (
              <Link key={g.slug} href={`/guide/${g.slug}`}>{g.title}</Link>
            ))}
          </div>
          <div>
            <b>Studio</b>
            <Link href="/studio">Lo Studio</Link>
            <Link href="/#metodo">Metodo</Link>
            <Link href="/lavori">Progetti</Link>
            <Link href="/#faq">Domande frequenti</Link>
          </div>
          <div>
            <b>Sede</b>
            {SITE.street}
            <br />
            {SITE.postalCode} {SITE.city} ({SITE.province})
          </div>
        </div>
        <div className="legal">
          <span>
            {SITE.name} · {SITE.owner} · {SITE.albo} · P.IVA {SITE.piva}
          </span>
          <span>
            <Link href="/privacy">Privacy e cookie</Link> · © {year}
          </span>
        </div>
      </div>
    </footer>
  );
}
