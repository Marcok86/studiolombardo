import { Fragment } from "react";
import Link from "next/link";
import { AREE } from "@/lib/aree";
import { findService } from "@/lib/pages";
import AnteprimaFoto from "./AnteprimaFoto";
import { didascaliaImmagine } from "@/lib/immagini-editoriali";
import styles from "./Discipline.module.css";

const nomi: Record<string, string> = {
  progettazione: "Progettazione",
  rilievi: "Rilievi e catasto",
  immobili: "Verifiche e pratiche",
  cantiere: "Cantiere e costi",
};

// Il gruppo nativo permette di scegliere l'area anche prima dell'idratazione.
export default function Discipline() {
  return (
    <fieldset className={styles.areas} aria-label="Aree di servizio">
      <div className={styles.grid}>
        {AREE.map((area, i) => (
          <Fragment key={area.id}>
            <label className={styles.choice}>
              <input type="radio" name="area-studio" defaultChecked={i === 0}
                value={area.id} aria-controls={`prestazioni-${area.id}`} />
              {nomi[area.id] ?? area.title}
            </label>
            <div className={styles.panel} id={`prestazioni-${area.id}`}>
              <figure>
                <AnteprimaFoto src={area.img} sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1320px) 44vw, 580px" alt={area.alt} width={1100} height={740} />
                <figcaption>{area.didascalia ?? didascaliaImmagine(area.img)}</figcaption>
              </figure>
              <div className={styles.details}>
                <h3><Link href={`/servizi#${area.id}`} prefetch={false}>{area.title}<span aria-hidden="true">↗</span></Link></h3>
                <ul>
                  {area.slugs.map((slug) => (
                    <li key={slug}>
                      <Link href={`/${slug}`} prefetch={false}>{findService(slug)!.label}<span aria-hidden="true">→</span></Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </fieldset>
  );
}
