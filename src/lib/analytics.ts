import { site } from "@/config/site";
import { getPage } from "@/content/pages";
import { analyticsConsent, production, remember, clearAttribution } from "./consent";
import { captureAttribution } from "./attribution";
export { analyticsConsent };
export const analyticsConfigured = production;

export type AnalyticsEvent =
  | "contact_cta_click" | "proposal_request_click" | "consultation_booking_click"
  | "generate_lead" | "phone_click" | "email_click";


type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }
const measurement = site.analytics.ga4MeasurementId;
function google(metric: string) {
  if (!/^G-[A-Z0-9]+$/.test(measurement) || metric === "visit" || metric === "seconds") return;
  Reflect.set(window, "ga-disable-" + measurement, false);
  const page = { page_location: location.origin + current, page_title: getPage(current)?.name, page_referrer: "" };
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params -- gtag.js requires Arguments
      window.dataLayer!.push(arguments);
    };
    window.gtag("js",new Date());
    window.gtag("config",measurement,{...page,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurement;
    document.head.appendChild(script);
  }
  window.gtag("event",metric === "view" ? "page_view" : metric,page);
}
let current = "";
let since = 0;
let timer: number | undefined;
const eligible = () => production() && analyticsConsent() === "granted";
function record(metric: AnalyticsEvent | "visit" | "view" | "seconds", amount = 1) {
  if (!current || !eligible()) return;
  try {
    sessionStorage.setItem("namtap_last_seen", String(Date.now()));
    google(metric);
    void fetch(import.meta.env.VITE_SUPABASE_URL + "/functions/v1/record-visit", {
      method: "POST", keepalive: true, credentials: "omit", referrerPolicy: "no-referrer",
      headers: { "Content-Type": "text/plain", apikey: site.publishableKey },
      body: JSON.stringify({ page: current, metric, amount, consent: true }),
    }).catch(() => {});
  } catch { /* Blocking tracking cannot interfere with form submissions. */ }
}
function flush() {
  if (!since) return;
  const seconds = Math.min(60, Math.floor((Date.now() - since) / 1000));
  since = 0;
  if (seconds > 0) record("seconds", seconds);
}
function visible() {
  flush();
  if (current && document.visibilityState === "visible" && eligible()) since = Date.now();
}
export function initAnalytics() {
  if (!eligible()) {
    if (measurement) Reflect.set(window, "ga-disable-" + measurement, true);
    current = "";
    since = 0;
    clearAttribution();
    if (timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
      document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("pagehide", flush);
      window.removeEventListener("pageshow", visible);
    }
    return;
  }
  const next = getPage(location.pathname)?.path ?? "";
  if (current === next) return;
  flush();
  current = next;
  if (!current) {
    if (measurement) Reflect.set(window,"ga-disable-" + measurement,true);
    return;
  }
  try {
    if (Date.now() - Number(sessionStorage.getItem("namtap_last_seen") || 0) >= 1800000) {
      clearAttribution();
      record("visit");
    }
  } catch { return; }
  captureAttribution();
  record("view");
  visible();
  if (timer === undefined) {
    timer = window.setInterval(visible, 30000);
    document.addEventListener("visibilitychange", visible);
    window.addEventListener("pagehide", flush);
    window.addEventListener("pageshow", visible);
  }
}
export function setAnalyticsConsent(value: "granted" | "denied") {
  remember(value);
  initAnalytics();
}
export function track(event: AnalyticsEvent, _params: Record<string,string> = {}) {
  if (location.pathname === current) record(event);
}
