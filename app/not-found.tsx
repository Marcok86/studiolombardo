import Link from "next/link";

export default function NotFound() {
  return (
    <section className="subhero" style={{ paddingBottom: 120 }}>
      <div className="wrap" style={{ display: "block" }}>
        <h1>Questa pagina non esiste più.</h1>
        <p className="lead">Il sito è stato rinnovato e alcuni indirizzi sono cambiati.</p>
        <div className="cta"><Link className="btn gold" href="/">Torna alla home</Link><Link className="btn ghost" href="/#percorsi">Di cosa hai bisogno?</Link></div>
      </div>
    </section>
  );
}
