"use client";

import { useEffect } from "react";
import { business } from "@/data/business";
import { GA_MEASUREMENT_ID, trackEvent } from "@/lib/analytics";

/**
 * Google Analytics 4. Loads only on the live domain, so local testing and
 * preview deployments are never counted. Also records taps on Call and Text
 * links. No names, phone numbers or messages are ever sent.
 */
export function Analytics() {
  useEffect(() => {
    if (window.location.hostname !== new URL(business.domain).hostname || window.gtag) {
      return;
    }

    window.dataLayer = window.dataLayer ?? [];
    window.gtag = function gtag() {
      // gtag.js requires the raw `arguments` object, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID);

    // The Google script is heavy, so load it on the first interaction or after a
    // few seconds. Events recorded before then wait in dataLayer and are still sent.
    const wakeEvents = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      window.clearTimeout(timer);
      wakeEvents.forEach((name) => window.removeEventListener(name, load));
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);
    };
    const timer = window.setTimeout(load, 4000);
    wakeEvents.forEach((name) => window.addEventListener(name, load, { once: true, passive: true }));
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const href = link?.getAttribute("href") ?? "";

      if (href.startsWith("tel:")) {
        trackEvent("click_to_call", { page_path: window.location.pathname });
      } else if (href.startsWith("sms:")) {
        trackEvent("click_to_text", { page_path: window.location.pathname });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
