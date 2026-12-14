import Link from "next/link";
import Prospettiva from "./Prospettiva";
import styles from "./EdHero.module.css";

export default function EdHero() {
  return (
    <section className={styles.feature} aria-labelledby="titolo-studio">
      <div className={styles.sheet}>
        <svg className={styles.guides} viewBox="0 0 1440 648" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
          <g className={styles.hair}>
            <path d="M-50 47H876M-52 591H1470M62 0V648M645 0V648M1388 0V648M405 591H1331M285 0V113M0 461H115M0 99V634" />
            <path strokeDasharray="1 9" d="M0 57H748M74 0V648M0 603H1440M424 0V51M505 0V624M1023 0V648M1380 0V648" />
            <path d="M0 402 1037 627M72 653 1027 290M303 584 350 653M393 660 620 467M31 0 1421 534M-36 220 1190 625M319 0 1406 317M708 91 1421 306M714 632 1440 488M0 365 766 636" />
          </g>
          <g className={styles.rays}>
            <path pathLength="1" d="M-24 47H287L574 158" />
            <path pathLength="1" d="M109 646 943 329" />
            <path pathLength="1" d="M60 415 940 603" />
            <path pathLength="1" d="M1445 489 721 632" />
            <path pathLength="1" d="M645 658V0" />
            <path pathLength="1" d="M1388 -10V648" />
          </g>
          <path className={styles.marks} d="M54 47h16m-8-8v16M277 47h16m-8-8v16M637 47h16m-8-8v16M54 591h16m-8-8v16M637 591h16m-8-8v16M1380 591h16m-8-8v16M1380 47h16m-8-8v16"/>
        </svg>
        <div className={styles.intro}>
          <p className={styles.where}>Geometri a Locate Varesino <span>(CO)</span></p>
          <h1 id="titolo-studio">Progettazione <span>e servizi per</span> <em>l’edilizia</em></h1>
          <p className={styles.lead}>Nuove costruzioni, ristrutturazioni e direzione lavori. Rilievi 3D e verifiche di conformità per privati e imprese.</p>
          <div className={styles.actions}>
            <Link href="/servizi" prefetch={false}>Esplora i servizi <span aria-hidden="true">↗</span></Link>
            <Link href="/studio" prefetch={false}>Conosci lo Studio</Link>
          </div>
        </div>
        <Prospettiva />
      </div>
      <div className={styles.paper}>
        <h2 className={styles.prompt}>Da dove vuoi partire?</h2>
        <nav className={styles.paths} aria-label="Scegli un servizio">
          <Link href="/ristrutturare-casa" prefetch={false}>Voglio ristrutturare</Link>
          <Link href="/costruire-casa#lotto" prefetch={false}>Sto valutando un lotto</Link>
          <Link href="/verifica-conformita-immobile" prefetch={false}>Devo verificare un immobile</Link>
          <Link href="/servizi#rilievi" prefetch={false}>Mi serve un rilievo</Link>
        </nav>
      </div>
    </section>
  );
}
