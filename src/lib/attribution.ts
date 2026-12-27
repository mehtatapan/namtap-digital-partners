import { analyticsConsent, production } from "./consent";
import { getPage } from "@/content/pages";

/** First-touch marketing attribution, kept for the browser session only. */
export type Attribution = {
  landing_page?: string; referrer?: string; referrer_domain?: string;
  utm_source?: string; utm_medium?: string; utm_campaign?: string; utm_content?: string; utm_term?: string;
};
const KEY = "namtap_touch_v2";
export function captureAttribution() {
  if (!production() || analyticsConsent() !== "granted" || !getPage(location.pathname)) return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    const a: Attribution = { landing_page: location.pathname };
    if (document.referrer) {
      const ref = new URL(document.referrer);
      if (ref.hostname !== location.hostname && /^https?:$/.test(ref.protocol) && ref.hostname.length < 150)
        a.referrer_domain = ref.hostname;
    }
    const q = new URLSearchParams(location.search);
    for (const k of ["utm_source", "utm_medium", "utm_campaign"] as const) {
      const v = q.get(k);
      if (v && /^[a-z][a-z0-9_-]{0,63}$/i.test(v) && !/\d{7}/.test(v)) a[k] = v;
    }
    sessionStorage.setItem(KEY, JSON.stringify(a));
  } catch { /* Optional storage unavailable. */ }
}

export function getAttribution(): Attribution {
  if (!production() || analyticsConsent() !== "granted") return {};
  try { return JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
