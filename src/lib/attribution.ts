/** First-touch marketing attribution, kept for the browser session only. Never contains personal data. */
export type Attribution = {
  landing_page?: string; referrer?: string; referrer_domain?: string;
  utm_source?: string; utm_medium?: string; utm_campaign?: string; utm_content?: string; utm_term?: string;
};
const KEY = "namtap_attribution";

export function captureAttribution() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(location.search);
    const a: Attribution = { landing_page: location.pathname.slice(0, 300) };
    if (document.referrer) {
      const ref = new URL(document.referrer);
      if (ref.host !== location.host) {
        a.referrer = (ref.origin + ref.pathname).slice(0, 300);
        a.referrer_domain = ref.hostname;
      }
    }
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const) {
      const v = q.get(k);
      if (v) a[k] = v.slice(0, 150);
    }
    sessionStorage.setItem(KEY, JSON.stringify(a));
  } catch { /* storage unavailable */ }
}

export function getAttribution(): Attribution {
  try { return JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
