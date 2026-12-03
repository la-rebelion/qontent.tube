import { REDDIT_PIXEL_ID } from "./consent";

// window.rdt only exists once the visitor accepted marketing cookies,
// so these calls are no-ops without consent.
export interface ConversionData {
  /** Reddit advanced matching; the pixel hashes it in the browser. */
  email?: string;
  /** Unique per conversion so reloads are de-duplicated. */
  conversionId?: string;
  value?: number;
  currency?: string;
}

export function trackConversion(
  event: "Lead" | "Purchase",
  { email, ...metadata }: ConversionData = {},
): void {
  if (typeof window === "undefined" || !window.rdt) return;
  if (email) window.rdt("init", REDDIT_PIXEL_ID, { email });
  window.rdt("track", event, metadata);
}
