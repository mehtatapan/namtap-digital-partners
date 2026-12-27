import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { AppLink } from "@/components/site/AppLink";
import { site } from "@/config/site";
import { headFor } from "@/lib/seo";
import { analyticsConsent, track } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { budgetOptions, companySizes, contactMethods, engagementOptions, leadSchema, leadWasSaved, requestTypes, serviceOptions, timelineOptions } from "@/lib/lead";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { type?: string } => (typeof s.type === "string" ? { type: s.type } : {}),
  head: () => headFor("/contact/"),
  component: ContactPage,
});

const inputClass = "block w-full min-h-11 rounded-lg border border-input bg-background px-3 py-2 text-base text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/40 aria-[invalid=true]:border-destructive";

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label} {optional && <span className="font-normal text-muted-foreground">(optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

function ContactPage() {
  const { type } = Route.useSearch();
  const initialType = requestTypes.some((r) => r.value === type) ? type! : "consultation";
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const startedAt = useRef(0);
  const attempt = useRef({ payload: "", id: "" });
  const statusRef = useRef<HTMLDivElement>(null);
  useEffect(() => { startedAt.current = Date.now(); }, []);
  useEffect(() => { if (status === "sent" || status === "error") statusRef.current?.focus(); }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (import.meta.env.VITE_PREVIEW_ONLY === "true" || (import.meta.env.VITE_EXTERNAL_CRM === "true" && location.hostname !== "www.namtap.com")) {
      setStatus("error");
      setServerError("Preview only. Please use www.namtap.com to submit an enquiry.");
      return;
    }
    const data = new FormData(e.currentTarget);
    const values = Object.fromEntries(data) as Record<string, string>;
    const parsed = leadSchema.safeParse({ ...values, consent: data.get("consent") === "on" });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setServerError("");
    setStatus("sending");
    try {
      const payload = JSON.stringify(parsed.data);
      if (attempt.current.payload !== payload) attempt.current = { payload, id: crypto.randomUUID() };
      const res = await fetch(site.leadEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: site.publishableKey },
        body: JSON.stringify({ ...parsed.data, submissionId: attempt.current.id, analyticsConsent: analyticsConsent() === "granted", website: values.website ?? "", elapsedMs: Date.now() - startedAt.current, attribution: getAttribution() }),
      });
      const body = await res.json().catch(() => ({}));
      // Success is shown only when the database confirms a saved record.
      if (!res.ok || !leadWasSaved(body)) throw new Error(body?.error || "Enquiry was not saved");
      setStatus("sent");
      // Fires only after the enquiry has been saved. No personal details are sent.
      if (!body.repeated) track("generate_lead", { request_type: parsed.data.requestType, service: parsed.data.service });
    } catch {
      setStatus("error");
      setServerError(`Your message could not be sent. Please try again${site.email ? `, or email us at ${site.email}` : ""}.`);
    }
  }

  const err = (name: string) => ({ "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const a = site.address;

  return (
    <>
      <PageHero path="/contact/" eyebrow="Contact" title="Talk to Namtap about your project"
        intro="Book a free consultation, request a proposal or ask a question. Tell us what you are trying to achieve and we will reply with a clear next step." />
      <section className="container-x grid gap-10 py-12 md:py-16 lg:grid-cols-3">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant md:p-10 lg:col-span-2">
          {status === "sent" ? (
            <div ref={statusRef} tabIndex={-1} role="status" className="py-10 text-center focus:outline-none">
              <CheckCircle2 className="mx-auto h-14 w-14 text-primary" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-bold">Thank you. Your enquiry has been received.</h2>
              <p className="mt-2 text-muted-foreground">We have saved your details and will reply using your preferred contact method.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-6">
              <h2 className="text-2xl font-bold">Send an enquiry</h2>
              <fieldset>
                <legend className="mb-2 text-sm font-semibold">How can we help?</legend>
                <div className="flex flex-wrap gap-3">
                  {requestTypes.map((r) => (
                    <label key={r.value} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-input px-4 text-sm font-medium has-[:checked]:border-primary has-[:checked]:bg-secondary">
                      <input type="radio" name="requestType" value={r.value} defaultChecked={r.value === initialType} className="accent-[var(--primary)]" />
                      {r.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="fullName" label="Full name" error={errors.fullName}><input id="fullName" name="fullName" autoComplete="name" maxLength={100} className={inputClass} {...err("fullName")} /></Field>
                <Field id="email" label="Business email" error={errors.email}><input id="email" name="email" type="email" autoComplete="email" maxLength={255} className={inputClass} {...err("email")} /></Field>
                <Field id="phone" label="Phone" optional error={errors.phone}><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} className={inputClass} {...err("phone")} /></Field>
                <Field id="company" label="Company name" optional error={errors.company}><input id="company" name="company" autoComplete="organization" maxLength={120} className={inputClass} /></Field>
                <Field id="companySize" label="Company size" optional>
                  <select id="companySize" name="companySize" className={inputClass} defaultValue=""><option value="">Select</option>{companySizes.map((o) => (<option key={o}>{o}</option>))}</select>
                </Field>
                <Field id="country" label="Country" error={errors.country}><input id="country" name="country" autoComplete="country-name" defaultValue="Canada" maxLength={60} className={inputClass} {...err("country")} /></Field>
                <Field id="service" label="Service of interest" error={errors.service}>
                  <select id="service" name="service" className={inputClass} defaultValue="" {...err("service")}><option value="">Select a service</option>{serviceOptions.map((o) => (<option key={o}>{o}</option>))}</select>
                </Field>
                <Field id="timeline" label="Project timeline" error={errors.timeline}>
                  <select id="timeline" name="timeline" className={inputClass} defaultValue="" {...err("timeline")}><option value="">Select a timeline</option>{timelineOptions.map((o) => (<option key={o}>{o}</option>))}</select>
                </Field>
                <Field id="budget" label="Project budget" optional>
                  <select id="budget" name="budget" className={inputClass} defaultValue="Not sure about budget">{budgetOptions.map((o) => (<option key={o}>{o}</option>))}</select>
                </Field>
                <Field id="engagementModel" label="Preferred engagement model" optional>
                  <select id="engagementModel" name="engagementModel" className={inputClass} defaultValue="Not sure yet">{engagementOptions.map((o) => (<option key={o}>{o}</option>))}</select>
                </Field>
                <Field id="contactMethod" label="Preferred contact method">
                  <select id="contactMethod" name="contactMethod" className={inputClass} defaultValue="Email">{contactMethods.map((o) => (<option key={o}>{o}</option>))}</select>
                </Field>
              </div>
              <Field id="message" label="Project requirements" error={errors.message}>
                <textarea id="message" name="message" rows={6} maxLength={3000} className={inputClass} placeholder="What are you trying to achieve? What systems do you use today?" {...err("message")} />
              </Field>
              {/* Spam trap: hidden from people, left empty by real visitors. */}
              <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <div>
                <label className="flex items-start gap-3 text-sm">
                  <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-[var(--primary)]" {...err("consent")} />
                  <span>I agree that Namtap may store these details to respond to my enquiry, as described in the <AppLink href="/privacy-policy/" className="font-medium text-primary underline">Privacy Policy</AppLink>. This does not subscribe me to marketing email.</span>
                </label>
                {errors.consent && <p id="consent-error" className="mt-1 text-sm text-destructive">{errors.consent}</p>}
              </div>
              {status === "error" && <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-lg border border-destructive bg-destructive/10 p-4 text-sm text-foreground focus:outline-none">{serverError}</div>}
              <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 items-center gap-2 rounded-md bg-foreground px-6 text-sm font-semibold text-background shadow-card hover:opacity-90 disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send enquiry"} <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
        <aside className="space-y-6">
          <div className="rounded-2xl bg-hero p-7 text-white shadow-elegant">
            <h2 className="text-lg font-semibold">Contact details</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {site.email && <li><a href={`mailto:${site.email}`} onClick={() => track("email_click")} className="inline-flex min-h-9 items-center gap-3 break-all hover:underline"><Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" /><span>{site.email}</span></a></li>}
              {site.phone && <li><a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} onClick={() => track("phone_click")} className="inline-flex min-h-9 items-center gap-3 hover:underline"><Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" /><span>{site.phone}</span></a></li>}
              <li className="flex items-center gap-3"><MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" /><span>{[a.locality, a.region, a.country].filter(Boolean).join(", ")}</span></li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-7 shadow-card">
            <h2 className="text-lg font-semibold">What happens next</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
              <li>We read your enquiry and reply using your preferred contact method.</li>
              <li>A free first conversation to understand your goals and current systems.</li>
              <li>A written recommendation, and a proposal if you want one.</li>
            </ol>
            <p className="mt-4 text-sm text-muted-foreground">No budget in mind yet? That is fine: choose "Not sure about budget".</p>
          </div>
        </aside>
      </section>
    </>
  );
}
