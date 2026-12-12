"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  getCookieChoice, measureEvent, measurePage, saveCookieChoice, stopAnalytics, subscribeToCookieChoice
} from "@/lib/analytics";

const serverChoice = () => null;
const useChoice = () => useSyncExternalStore(subscribeToCookieChoice, getCookieChoice, serverChoice);

function Choices({ initial, close }: { initial: boolean; close: () => void }) {
  const title = initial ? "cookie-title" : "cookie-edit-title";
  return (
    <section className="cookie-choice" aria-labelledby={title} onKeyDown={(event) => {
      if (event.key === "Escape") close();
    }}>
      <div>
        <h2 id={title}>Statistiche di navigazione</h2>
        <button type="button" className="cookie-close" onClick={close}
          aria-label={initial ? "Chiudi e usa solo i necessari" : "Chiudi preferenze cookie"}>×</button>
        <p>Con il tuo consenso misuriamo visite, clic sul telefono e richieste con Google Analytics.
          {initial && " Chiudendo usi solo i cookie necessari."}
          {" "}<Link href="/privacy#cookie" onClick={initial ? undefined : close}>Informativa sui cookie</Link></p>
      </div>
      <div className="cookie-actions">
        <button type="button" onClick={() => { saveCookieChoice("necessary"); if (!initial) close(); }}>Solo necessari</button>
        <button type="button" onClick={() => { saveCookieChoice("statistics"); if (!initial) close(); }}>Consenti statistiche</button>
      </div>
    </section>
  );
}

// Primo accesso nel flusso della pagina. In home le quattro destinazioni precedono l'avviso.
export function CookieNotice({ home = false }: { home?: boolean }) {
  const path = usePathname();
  const choice = useChoice();
  if (home !== (path === "/") || (choice && choice !== "pending")) return null;
  return (
    <div className={choice === null ? "cookie-inline cookie-check" : "cookie-inline"}>
      <Choices initial close={() => saveCookieChoice("necessary")} />
    </div>
  );
}

export default function CookiePreferences() {
  const pathname = usePathname();
  const choice = useChoice();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (choice === "statistics") measurePage(pathname);
  }, [choice, pathname]);

  useEffect(() => {
    if (choice !== "statistics") {
      if (choice) stopAnalytics();
      return;
    }
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href^="tel:"]')) measureEvent("click_to_call");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [choice]);

  if (choice === null) return null;
  return (
    <>
      <button type="button" className="cookie-trigger" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>Preferenze cookie</button>
      <dialog className="cookie-dialog" ref={dialog} aria-labelledby="cookie-edit-title">
        <Choices initial={false} close={() => dialog.current?.close()} />
      </dialog>
    </>
  );
}
