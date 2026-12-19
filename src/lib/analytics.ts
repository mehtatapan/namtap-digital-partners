import { site } from "@/config/site";

/**
 * Google Analytics 4. Loads only when a measurement ID is configured (VITE_GA_MEASUREMENT_ID)
 * and the visitor has accepted analytics. Never send names, emails, phone numbers or form text.
 */
const CONSENT_KEY = "namtap_analytics_consent";
type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

export const analyticsConfigured = () => Boolean(site.analytics.ga4MeasurementId);
export const analyticsConsent = (): "granted" | "denied" | null => {
  try { return localStorage.getItem(CONSENT_KEY) as "granted" | "denied" | null; } catch { return null; }
};
export function setAnalyticsConsent(value: "granted" | "denied") {
  try { localStorage.setItem(CONSENT_KEY, value); } catch { /* ignore */ }
  if (value === "granted") initAnalytics();
}

export function initAnalytics() {
  const id = site.analytics.ga4MeasurementId;
  if (!id || window.gtag || analyticsConsent() !== "granted") return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params -- gtag.js needs the Arguments object
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);
}

export type AnalyticsEvent =
  | "contact_cta_click" | "proposal_request_click" | "consultation_booking_click"
  | "generate_lead" | "phone_click" | "email_click";

/** Records a business event. Parameters must be non-personal (page, label, service category). */
export function track(event: AnalyticsEvent, params: Record<string, string> = {}) {
  window.gtag?.("event", event, params);
}
