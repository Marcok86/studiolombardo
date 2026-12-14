"use client";

import { useRef, useState } from "react";
import { resp } from "@/lib/immagini";
import styles from "./EdHero.module.css";

const inizio = 37;
const descrivi = (valore: number) => valore === 0 ? "Solo render" : valore === 100 ? "Solo disegno" :
  `${valore}% disegno, ${100 - valore}% render`;

// Stessa inquadratura su telefono e desktop. I margini della corsa corrispondono
// alla sagoma della casa e lasciano visibili le linee di costruzione della tavola.
export default function Prospettiva() {
  const tavola = useRef<HTMLDivElement>(null);
  const [quota, setQuota] = useState(inizio);
  function regola(valore: number, graduale = true) {
    const piano = tavola.current;
    if (!piano) return;
    piano.dataset.manuale = graduale ? "passaggio" : "cursore";
    piano.style.setProperty("--stl-tratto", valore + "%");
    setQuota(valore);
  }

  return (
    <figure className={styles.figure} aria-label="Villa bifamiliare a Locate Varesino">
      <div className={styles.board} ref={tavola}>
        {/* Tavola vettoriale e render locale già preparato in quattro risoluzioni. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.draft} src="/img/locate-prospettiva.svg" width="1600" height="900" alt="" />
        {/* I tracciati seguono gli spigoli della tavola. Il render copre
            le linee a destra del cursore, anche durante il trascinamento. */}
        <svg className={styles.edges} viewBox="0 0 1600 900" fill="none" stroke="currentColor"
          aria-hidden="true" strokeWidth="2.5" strokeLinejoin="round">
          <path pathLength="1" d="M238 400 560 134 667 175 919 17 1293 294 1295 339 919 96 666 236 558 198 319 370" />
          <path pathLength="1" d="M380 463 751 321 1348 501 1349 517 751 367 460 459 460 433 751 321" />
          <path pathLength="1" d="M357 674 385 351M461 411 494 398 499 309 467 328 462 411M425 616 470 615 478 519 432 527 425 613M563 222 555 400M550 466 537 698 589 696 595 468" />
          <path pathLength="1" d="M93 615 732 792 944 770 1350 692 1350 561M735 730 737 421 766 416 799 423 799 727 767 735 735 730" />
          <path pathLength="1" d="M847 394 854 752 948 755 934 406M969 398 965 285 1152 366 1158 440M1143 469 1159 706 1224 695 1212 489" />
        </svg>
        <div className={styles.reveal}>
          <picture>
            <source media="(max-width: 580px)" srcSet="/img/lavori/bp-03-m.webp" />
            <img className={styles.material} {...resp("/img/lavori/bp-03.webp", "(max-width: 860px) 128vw, (min-width: 1700px) 1340px, 82vw")}
              alt="Dal disegno prospettico al render della bifamiliare di Locate Varesino con il portico e la terrazza sul giardino"
              width={1600} height={900} fetchPriority="high" />
          </picture>
        </div>
        <div className={styles.rail}>
          <div className={styles.cursor} aria-hidden="true">
            <span>
              <svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M8 5 3 10l5 5m10-10 5 5-5 5" />
              </svg>
            </span>
          </div>
          <input type="range" min="0" max="100" step="1" value={quota}
            onChange={(e) => regola(e.currentTarget.valueAsNumber, false)}
            aria-label="Confronta render e disegno della villa" aria-valuetext={descrivi(quota)} />
        </div>
      </div>
      <figcaption className={styles.legend}>
        <button type="button" onClick={() => regola(100)} aria-pressed={quota === 100}>Disegno</button>
        <button type="button" onClick={() => regola(inizio)} aria-pressed={quota === inizio}>Confronta</button>
        <button type="button" onClick={() => regola(0)} aria-pressed={quota === 0}>Render</button>
      </figcaption>
    </figure>
  );
}
