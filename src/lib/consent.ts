// Self-hosted cookie consent. The visitor's choice is stored in localStorage
// together with a timestamp and the policy version it was given under.
// Google Consent Mode defaults ("denied") are set by the inline head script in
// docusaurus.config.ts, which also re-applies a stored choice before GA/GTM load.

export const CONSENT_STORAGE_KEY = "qt-consent";
/** Bump when the privacy policy / tracker list changes to ask everyone again. */
export const CONSENT_VERSION = 1;
export const OPEN_CONSENT_EVENT = "qt:open-consent";
export const REDDIT_PIXEL_ID = "a2_js0xy1lpq4o1";

export interface ConsentRecord {
  version: number;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    rdt?: ((...args: unknown[]) => void) & {
      callQueue?: unknown[];
      sendEvent?: (...args: unknown[]) => void;
    };
  }
}

/** Global Privacy Control: when on, advertising stays off regardless of choice. */
export function hasGlobalPrivacyControl(): boolean {
  return (
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl === true
  );
}

export function readConsent(): ConsentRecord | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const record = JSON.parse(raw) as ConsentRecord;
    return record.version === CONSENT_VERSION ? record : null;
  } catch {
    return null;
  }
}

// gtag.js only understands the `arguments` object shape, not a plain array.
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function saveConsent(choice: {
  analytics: boolean;
  marketing: boolean;
}): ConsentRecord {
  const previous = readConsent();
  choice = {
    ...choice,
    marketing: choice.marketing && !hasGlobalPrivacyControl(),
  };
  const record: ConsentRecord = {
    version: CONSENT_VERSION,
    ...choice,
    timestamp: new Date().toISOString(),
  };
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  gtag("consent", "update", {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.marketing ? "granted" : "denied",
    ad_user_data: choice.marketing ? "granted" : "denied",
    ad_personalization: choice.marketing ? "granted" : "denied",
  });
  // A loaded tracker can't be unloaded: reload so it is gone after a revoke.
  if (previous?.marketing && !choice.marketing) {
    window.location.reload();
  } else if (choice.marketing) {
    loadRedditPixel();
  }
  return record;
}

export function loadRedditPixel(): void {
  if (window.rdt || hasGlobalPrivacyControl()) return;
  const rdt: NonNullable<Window["rdt"]> = (...args: unknown[]) => {
    if (rdt.sendEvent) rdt.sendEvent(...args);
    else rdt.callQueue!.push(args);
  };
  rdt.callQueue = [];
  window.rdt = rdt;
  const script = document.createElement("script");
  script.src = "https://www.redditstatic.com/ads/pixel.js";
  script.async = true;
  document.head.appendChild(script);
  rdt("init", REDDIT_PIXEL_ID);
  rdt("track", "PageVisit");
}
