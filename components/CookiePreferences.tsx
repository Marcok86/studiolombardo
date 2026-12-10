"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  getCookieChoice, measureEvent, measurePage, saveCookieChoice, stopAnalytics, subscribeToCookieChoice
} from "@/lib/analytics";

const serverChoice = () => null;

export default function CookiePreferences() {
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribeToCookieChoice, getCookieChoice, serverChoice);
  const [editing, setEditing] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const visible = choice === "pending" || editing;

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

  useEffect(() => {
    if (editing) closeButton.current?.focus();
  }, [editing]);

  if (choice === null) return null;

  const close = (next?: "necessary" | "statistics") => {
    if (next) saveCookieChoice(next);
    else if (choice === "pending") saveCookieChoice("necessary");
    setEditing(false);
    if (editing) trigger.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <button ref={trigger} type="button" className="cookie-trigger" aria-expanded={visible}
        onClick={() => setEditing(true)}>Preferenze cookie</button>
      {visible && (
        <section className="cookie-choice" aria-labelledby="cookie-choice-title" onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}>
          <h2 id="cookie-choice-title">Statistiche di navigazione</h2>
          <button ref={closeButton} type="button" className="cookie-close" onClick={() => close()}
            aria-label={choice === "pending" ? "Chiudi e usa solo i necessari" : "Chiudi preferenze cookie"}>×</button>
          <p>Con il tuo consenso usiamo Google Analytics per misurare visite, clic sul telefono e richieste inviate.
            {choice === "pending" && " Se chiudi questo avviso, restano attivi solo gli strumenti necessari."}
            {" "}<Link href="/privacy#cookie">Informativa sui cookie</Link></p>
          <div className="cookie-actions">
            <button type="button" className="btn ghost" onClick={() => close("necessary")}>Solo necessari</button>
            <button type="button" className="btn ghost" onClick={() => close("statistics")}>Consenti statistiche</button>
          </div>
        </section>
      )}
    </>
  );
}
