const MEASUREMENT_ID = "G-EPM2ZB9FTB";
const SITE_DOMAIN = "studiotecnicolombardo.com";
export const PRODUCTION_HOST = `www.${SITE_DOMAIN}`;
export const PREFERENCE_KEY = "stl:statistiche:v1";
const PREFERENCE_CHANGED = "stl:statistiche";
const GA_DISABLED = `ga-disable-${MEASUREMENT_ID}` as const;
const CAMPAIGN_PARAMETERS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

type Choice = "statistics" | "necessary";
type AnalyticsEvent = "click_to_call" | "generate_lead";
type GoogleTag = (...command: unknown[]) => void;
type AnalyticsWindow = Window & {
  [GA_DISABLED]?: boolean;
  dataLayer?: IArguments[];
  gtag?: GoogleTag;
};

let temporaryChoice: Choice | undefined;
let lastPage: URL | undefined;

export function getCookieChoice(): Choice | "pending" | null {
  if (typeof window === "undefined" || window.location.hostname !== PRODUCTION_HOST) return null;
  if (temporaryChoice) return temporaryChoice;
  try {
    const saved = window.localStorage.getItem(PREFERENCE_KEY);
    return saved === "statistics" || saved === "necessary" ? saved : "pending";
  } catch {
    return "pending";
  }
}

export function subscribeToCookieChoice(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(PREFERENCE_CHANGED, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(PREFERENCE_CHANGED, listener);
  };
}

export function saveCookieChoice(choice: Choice) {
  if (getCookieChoice() === null) return;
  try {
    window.localStorage.setItem(PREFERENCE_KEY, choice);
    temporaryChoice = undefined;
  } catch {
    temporaryChoice = choice;
  }
  if (choice === "necessary") stopAnalytics();
  window.dispatchEvent(new Event(PREFERENCE_CHANGED));
}

export function stopAnalytics() {
  (window as AnalyticsWindow)[GA_DISABLED] = true;
  lastPage = undefined;
  const streamCookie = `_ga_${MEASUREMENT_ID.slice(2)}`;
  for (const name of ["_ga", streamCookie]) {
    const expired = `${name}=; Path=/; Max-Age=0; Secure; SameSite=Lax`;
    document.cookie = expired;
    document.cookie = `${expired}; Domain=${SITE_DOMAIN}`;
  }
}

function safePage(pathname: string) {
  const page = new URL(window.location.origin);
  // Si conservano solo gli indirizzi delle pagine e le etichette delle campagne.
  page.pathname = /^\/[a-z0-9/-]*$/i.test(pathname) && !/\d{7,}/.test(pathname) ? pathname : "/pagina-non-trovata";
  const query = new URLSearchParams(window.location.search);
  for (const parameter of CAMPAIGN_PARAMETERS) {
    const value = query.get(parameter);
    if (value && /^[a-z0-9_-]{1,80}$/i.test(value) && /[a-z]/i.test(value)) {
      page.searchParams.set(parameter, value);
    }
  }
  return page;
}

function googleTag() {
  const browser = window as AnalyticsWindow;
  browser[GA_DISABLED] = false;
  if (browser.gtag) return browser.gtag;

  const queue = (browser.dataLayer ??= []);
  // eslint-disable-next-line prefer-rest-params -- Mantiene il formato arguments dello snippet ufficiale.
  const tag: GoogleTag = function () { queue.push(arguments); };
  browser.gtag = tag;
  tag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  tag("consent", "update", { analytics_storage: "granted" });
  tag("js", new Date());

  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}&l=dataLayer`;
  script.async = true;
  document.head.append(script);
  return tag;
}

export function measurePage(pathname: string) {
  if (getCookieChoice() !== "statistics") return;
  const page = safePage(pathname);
  if (lastPage?.pathname === page.pathname) return;

  const firstView = !(window as AnalyticsWindow).gtag;
  const tag = googleTag();
  const referrer = /^https?:/.test(document.referrer) ? new URL(document.referrer).origin : "";
  tag("set", {
    page_location: page.href,
    page_referrer: lastPage ? lastPage.origin + lastPage.pathname : referrer
  });
  if (firstView) {
    // Il tag di destinazione in Google Tag Manager usa gli stessi parametri quando parte all'inizializzazione.
    tag("config", MEASUREMENT_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: "none",
      cookie_flags: "Secure;SameSite=Lax",
      cookie_expires: 180 * 24 * 60 * 60,
      cookie_update: false
    });
  }
  tag("event", "page_view");
  lastPage = page;
}

export function measureEvent(event: AnalyticsEvent) {
  if (getCookieChoice() !== "statistics") return;
  try {
    measurePage(window.location.pathname);
    (window as AnalyticsWindow).gtag?.("event", event);
  } catch {
    // Un problema del tag non deve interrompere un'azione sul sito.
  }
}
