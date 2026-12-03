// Reddit conversion events (docusaurus-marketing-kit).
// window.rdt only exists after advertising consent, so these are no-ops without it.
import { marketing } from "@site/marketing.config";

export interface ConversionData {
  /** Reddit advanced matching; the pixel hashes it in the browser. */
  email?: string;
  /** Unique per conversion so reloads are de-duplicated. */
  conversionId?: string;
  value?: number;
  currency?: string;
}

export function trackConversion(
  event: "Lead" | "SignUp" | "Purchase" | "AddToCart" | "ViewContent",
  { email, ...metadata }: ConversionData = {},
): void {
  if (typeof window === "undefined" || !window.rdt) return;
  if (email) window.rdt("init", marketing.redditPixelId, { email });
  window.rdt("track", event, metadata);
}
