import Link from "next/link";
import CookiePreferences from "./CookiePreferences";
import Logo from "./Logo";
import { Ico } from "./Ico";
import { SITE } from "@/lib/site";
import { GUIDE_VISIBILI } from "@/lib/pages";
import { AREE } from "@/lib/aree";
import { PROFESSIONISTI } from "@/lib/professionisti";
import { visibile } from "@/lib/bozze";

export default function Footer() {
  const year = new Date().getFullYear();
  const [user, domain] = SITE.email.split("@");
  return (
    <footer>
      <div className="wrap">
        <div className="f-top">
          <Logo variant="full" dark className="f-logo" />
          <p className="big">Il tuo immobile, <em>in buone mani</em>.</p>
        </div>
        <div className="fg">
          <div className="f-brand">
            <Link className="brand" href="/">
              <span><b>Studio Tecnico Lombardo</b><small>Geometri · Locate Varesino (CO)</small></span>
            </Link>
            <p>Progettazione, pratiche, cantiere e rilievi con un solo referente, dalla prima verifica alla fine dei lavori.</p>
            <a className="f-c" href={`tel:${SITE.phoneHref}`}><Ico k="tel" />{SITE.phone}</a>
            <a className="f-c" href={`mailto:${SITE.email}`}><Ico k="mail" /><span>{user}<wbr />@{domain}</span></a>
            <a className="f-c" href="https://maps.google.com/?q=Via+S.+Antonio+5+22070+Locate+Varesino+CO" rel="noopener" target="_blank"><Ico k="pin" /><span>{SITE.street}, {SITE.postalCode} {SITE.city} ({SITE.province})</span></a>
          </div>
          <div>
            <b>Servizi</b>
            {AREE.map((a) => <Link key={a.id} href={`/servizi#${a.id}`}>{a.title}</Link>)}
            <Link href="/servizi" className="f-all">Tutti i servizi →</Link>
          </div>
          {GUIDE_VISIBILI.length > 0 && (
            <div>
              <b>Guide</b>
              {GUIDE_VISIBILI.map((g) => <Link key={g.slug} href={`/guide/${g.slug}`}>{g.title}</Link>)}
              <Link href="/guide" className="f-all">Tutte le guide →</Link>
            </div>
          )}
          <div>
            <b>Studio</b>
            <Link href="/studio">Lo Studio</Link>
            <Link href="/metodo">Il metodo</Link>
            {visibile(PROFESSIONISTI.validato) && <Link href="/professionisti">Per i professionisti</Link>}
            <Link href="/lavori">Progetti</Link>
            <Link href="/rilievi-laser-scanner">Rilievi 3D</Link>
            <Link href="/#contatti">Contatti</Link>
          </div>
        </div>
        <div className="legal">
          <span>{SITE.name} · {SITE.owner} · {SITE.albo} · P.IVA {SITE.piva}</span>
          <div className="legal-links">
            <Link href="/privacy">Privacy e cookie</Link>
            <CookiePreferences />
            <span>© {year}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
