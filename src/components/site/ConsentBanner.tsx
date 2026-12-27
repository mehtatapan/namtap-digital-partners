import { useEffect, useState } from "react";
import { analyticsConfigured, analyticsConsent, setAnalyticsConsent } from "@/lib/analytics";
import { AppLink } from "./AppLink";

/** Shown only when analytics is configured and the visitor has not chosen yet. */
export function ConsentBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const open = () => setShow(true);
    setShow(analyticsConfigured() && analyticsConsent() === null);
    window.addEventListener("namtap-preferences", open);
    return () => window.removeEventListener("namtap-preferences", open);
  }, []);
  if (!show) return null;
  const choose = (v: "granted" | "denied") => { setAnalyticsConsent(v); setShow(false); };
  return (
    <div role="region" aria-label="Analytics consent" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-2xl border border-border bg-card p-5 shadow-elegant">
      <p className="text-sm text-muted-foreground">
        May we count visits, page views, visible time and actions, and save how you found us with your enquiry? You can change this in Privacy settings.{" "}
        <AppLink href="/privacy-policy/" className="font-medium text-primary underline">Privacy policy</AppLink>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose("granted")} className="min-h-11 rounded-md bg-foreground px-4 text-sm font-semibold text-background">Accept analytics</button>
        <button type="button" onClick={() => choose("denied")} className="min-h-11 rounded-md border border-border px-4 text-sm font-semibold">Decline</button>
      </div>
    </div>
  );
}
