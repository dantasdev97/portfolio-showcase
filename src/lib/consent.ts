const STORAGE_KEY = "cookie-consent";
const OPEN_EVENT = "open-cookie-settings";
const GA_ID = "G-NETVCZEG6N";

export type Consent = "accepted" | "rejected";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getConsent(): Consent | null {
  const value = localStorage.getItem(STORAGE_KEY);
  return value === "accepted" || value === "rejected" ? value : null;
}

export function setConsent(choice: Consent): void {
  localStorage.setItem(STORAGE_KEY, choice);
  applyConsent();
}

/** Carrega o Google Analytics só com consentimento; caso contrário desliga-o. */
export function applyConsent(): void {
  const accepted = getConsent() === "accepted";
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = !accepted;

  if (!accepted) {
    clearAnalyticsCookies();
    return;
  }
  if (window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // O gtag.js exige o objeto `arguments`, não um array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function clearAnalyticsCookies(): void {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  document.cookie
    .split("; ")
    .map((c) => c.split("=")[0])
    .filter((name) => name.startsWith("_ga"))
    .forEach((name) =>
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
      })
    );
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(callback: () => void): () => void {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}
