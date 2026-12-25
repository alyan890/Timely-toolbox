export const GA_MEASUREMENT_ID = "G-69GJTRVDXZ";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends an event to Google Analytics. Does nothing when analytics isn't loaded. */
export function trackEvent(name: string, params: Record<string, string> = {}) {
  window.gtag?.("event", name, params);
}
