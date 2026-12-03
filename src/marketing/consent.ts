// Self-hosted cookie consent (docusaurus-marketing-kit).
// The choice is kept in localStorage with a timestamp and consent version: the
// lightweight consent record. Consent Mode defaults are set by the head script
// from marketingHeadTags(), which also re-applies a stored choice early.
import {
  consentStorageKey,
  marketing,
} from "@site/marketing.config";

export const OPEN_CONSENT_EVENT = `${marketing.prefix}:open-consent`;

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
    _hsq?: unknown[];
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
    const raw = window.localStorage.getItem(consentStorageKey);
    if (!raw) return null;
    const record = JSON.parse(raw) as ConsentRecord;
    return record.version === marketing.consent.version ? record : null;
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

/** Load whatever the stored choice allows. Call once on the client. */
export function applyStoredConsent(): ConsentRecord | null {
  const record = readConsent();
  if (record) loadConsentedTools(record);
  return record;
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
    version: marketing.consent.version,
    ...choice,
    timestamp: new Date().toISOString(),
  };
  window.localStorage.setItem(consentStorageKey, JSON.stringify(record));
  gtag("consent", "update", {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.marketing ? "granted" : "denied",
    ad_user_data: choice.marketing ? "granted" : "denied",
    ad_personalization: choice.marketing ? "granted" : "denied",
  });
  // Loaded scripts can't be unloaded: reload so they are gone after a revoke.
  const revoked =
    (previous?.marketing && !choice.marketing) ||
    (previous?.analytics && !choice.analytics);
  if (revoked) window.location.reload();
  else loadConsentedTools(record);
  return record;
}

function loadConsentedTools(record: ConsentRecord) {
  if (record.marketing) loadRedditPixel();
  const { loadWhen } = marketing.hubspot;
  if (
    (loadWhen === "analytics" && record.analytics) ||
    (loadWhen === "marketing" && record.marketing)
  ) {
    loadHubSpot();
  }
}

export function loadRedditPixel(): void {
  if (!marketing.redditPixelId || window.rdt || hasGlobalPrivacyControl())
    return;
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
  rdt("init", marketing.redditPixelId);
  rdt("track", "PageVisit");
}

export function loadHubSpot(): void {
  const { portalId } = marketing.hubspot;
  if (!portalId || document.getElementById("hs-script-loader")) return;
  const script = document.createElement("script");
  script.id = "hs-script-loader";
  script.async = true;
  script.defer = true;
  script.src = `//js.hs-scripts.com/${portalId}.js`;
  document.body.appendChild(script);
}
