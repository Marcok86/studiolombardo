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
            <Link href="/#studio">Chi siamo</Link>
            <Link href="/#metodo">Metodo</Link>
            <Link href="/#lavori">Lavori</Link>
            <Link href="/#faq">Domande frequenti</Link>
          </div>
          <div>
            <b>Contatti</b>
            Tel. <a href={`tel:${SITE.phoneHref}`} style={{ display: "inline" }}>{SITE.phone}</a>
            <br />
            <a href={`mailto:${SITE.email}`} style={{ overflowWrap: "anywhere" }}>{SITE.email}</a>
            {SITE.street}
            <br />
            {SITE.postalCode} {SITE.city} ({SITE.province})
          </div>
        </div>
        <div className="big" id="big" aria-hidden="true">
          {"Lombardo.".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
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
