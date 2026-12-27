const key = "namtap_analytics_consent";
export function analyticsConsent(): "granted" | "denied" | null {
  try {
    const saved = localStorage.getItem(key);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch { return null; }
}
export function remember(value: "granted" | "denied") {
  try { localStorage.setItem(key, value); } catch { /* Default to no collection. */ }
}
export function clearAttribution() {
  try {
    sessionStorage.removeItem("namtap_attribution");
    sessionStorage.removeItem("namtap_touch_v2");
    sessionStorage.removeItem("namtap_last_seen");
  } catch { /* Storage unavailable. */ }
}
export const production = () => typeof window !== "undefined" &&
  import.meta.env.VITE_EXTERNAL_CRM === "true" && location.origin === "https://www.namtap.com";
