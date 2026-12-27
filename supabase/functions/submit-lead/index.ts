import { limitedText } from "../_shared/body.ts";
// Receives website enquiries: validates them, filters obvious spam and saves the lead.
// Runs on the server so visitors never get database access.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { emailIdentities, enquiryReplyMailbox, sender } from "../_shared/email-identities.ts";
import { emailConfigured, sendEmail } from "../_shared/resend.ts";

const opt = (max: number) => z.string().trim().max(max).optional().transform((v) => v || null);
const schema = z.object({
  submissionId: z.string().uuid().optional(),
  analyticsConsent: z.boolean().optional(),
  requestType: z.enum(["consultation", "proposal", "question"]),
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: opt(30), company: opt(120), companySize: opt(40),
  country: z.string().trim().min(2).max(60),
  service: z.string().trim().min(1).max(80),
  message: z.string().trim().min(20).max(3000),
  budget: opt(40),
  timeline: z.string().trim().min(1).max(40),
  contactMethod: z.string().trim().min(1).max(20),
  engagementModel: opt(40),
  consent: z.literal(true),
  website: z.string().max(200).optional(),
  elapsedMs: z.number().optional(),
  attribution: z.object({
    landing_page: opt(300), referrer: opt(300), referrer_domain: opt(150),
    utm_source: opt(150), utm_medium: opt(150), utm_campaign: opt(150), utm_content: opt(150), utm_term: opt(150),
  }).partial().optional(),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  const origin = req.headers.get("origin");
  if (origin && !["https://www.namtap.com","https://namtap.com"].includes(origin)) return json({ ok: false }, 403);
  const input = await limitedText(req, 32768);
  if (input === null) return json({ ok: false, error: "Request too large" }, 413);
  let raw: unknown;
  try { raw = JSON.parse(input); } catch { return json({ ok: false, error: "Invalid request" }, 400); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return json({ ok: false, error: "Invalid input", fields: parsed.error.flatten().fieldErrors }, 400);
  const d = parsed.data;

  // Spam: a filled hidden field or an instant submission is a bot. Accept quietly, store nothing.
  if (d.website || (typeof d.elapsedMs === "number" && d.elapsedMs < 2500)) return json({ ok: true });

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const submissionId = d.submissionId ?? crypto.randomUUID();
  const a = d.analyticsConsent ? d.attribution ?? {} : {};
  const tag = (s?: string | null) => s && /^[a-z][a-z0-9_-]{0,63}$/i.test(s) && !/\d{7}/.test(s) ? s : null;
  const { data, error } = await supabase.from("leads").insert({
    submission_id: submissionId, request_type: d.requestType, full_name: d.fullName, email: d.email.toLowerCase(), phone: d.phone, company: d.company,
    company_size: d.companySize, country: d.country, service: d.service, message: d.message, budget: d.budget,
    timeline: d.timeline, contact_method: d.contactMethod, engagement_model: d.engagementModel, privacy_consent: true,
    landing_page: a.landing_page && /^\/(?:[a-z-]+\/){0,3}$/.test(a.landing_page) ? a.landing_page : null,
    referrer: null, referrer_domain: a.referrer_domain && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(a.referrer_domain) ? a.referrer_domain : null,
    utm_source: tag(a.utm_source), utm_medium: tag(a.utm_medium), utm_campaign: tag(a.utm_campaign),
    utm_content: tag(a.utm_content), utm_term: tag(a.utm_term),
    notification_status: "pending",
  }).select("id").single();

  if (error) {
    if (error.code === "23505" && d.submissionId) {
      const prior = await supabase.from("leads").select("id").eq("submission_id", submissionId)
        .eq("email", d.email.toLowerCase()).eq("message",d.message).eq("request_type",d.requestType).maybeSingle();
      if (prior.data) return json({ ok:true, id:prior.data.id, repeated:true });
      return json({ ok:false, error:"Conflicting request" },409);
    }
    if (error.code === "PT429") return json({ok:false, error:"Please try again later"},429);
    console.error("Lead insert failed:", error.code);
    return json({ ok: false, error: "Could not save your enquiry" }, 500);
  }
  // The enquiry is saved. Emails are a best effort on top: a sending problem never turns a saved enquiry into an error.
  const delivery = sendEnquiryEmails(supabase, d, data.id).catch(() => console.error("Enquiry email processing failed"));
  if (typeof EdgeRuntime !== "undefined") EdgeRuntime.waitUntil(delivery);
  else await delivery;
  return json({ ok: true, id: data.id });
});

const oneLine = (text: string) => text.replace(/[\r\n]+/g, " ").trim();
const requestLabel: Record<string, string> = { consultation: "consultation request", proposal: "proposal request", question: "question" };

async function sendEnquiryEmails(supabase: ReturnType<typeof createClient>, d: z.infer<typeof schema>, leadId: string) {
  if (!emailConfigured()) return; // No email key in this project: the enquiry stays "pending".
  const label = requestLabel[d.requestType];
  const replyMailbox = enquiryReplyMailbox(d.requestType);
  const replyAddress = emailIdentities[replyMailbox].address;
  const email = d.email.toLowerCase();

  const details = [
    ["Name", d.fullName], ["Email", email], ["Phone", d.phone], ["Company", d.company], ["Company size", d.companySize],
    ["Country", d.country], ["Service", d.service], ["Timeline", d.timeline], ["Budget", d.budget],
    ["Engagement model", d.engagementModel], ["Preferred contact", d.contactMethod],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${oneLine(String(v))}`).join("\n");

  const [internal, confirmation] = await Promise.all([
    // Staff alert: from sales@, and replying goes straight to the person who enquired.
    sendEmail({
      from: sender("sales"), to: Deno.env.get("LEAD_NOTIFICATION_EMAIL") || emailIdentities.sales.address, replyTo: email,
      subject: `New ${label}: ${oneLine(d.fullName)}`,
      text: `A new ${label} was submitted on the website.\n\n${details}\n\nMessage:\n${d.message}\n\nOpen the staff area: https://www.namtap.com/admin/`,
    }),
    // Visitor confirmation: from consultation@, with fixed wording only (nothing the visitor typed is repeated back).
    sendEmail({
      from: sender("consultation"), to: email, replyTo: replyAddress,
      subject: "We received your enquiry | Namtap Consultancy Inc.",
      text: `Hello,\n\nThank you for contacting Namtap Consultancy Inc. We have received your ${label} and will reply using your preferred contact method.\n\nIf you would like to add anything, reply to this email.\n\nNamtap Consultancy Inc.\nhttps://www.namtap.com`,
    }),
  ]);

  const result = await supabase.from("leads").update({ notification_status: internal.id ? "sent" : "failed", notification_attempts: 1, notified_at: internal.id ? new Date().toISOString() : null }).eq("id", leadId);
  if (result.error) console.error("Notification status update failed",result.error.code);
  {
    const { error } = await supabase.from("email_messages").insert({
      direction: "outbound", mailbox: replyMailbox, from_address: emailIdentities.consultation.address, reply_to: replyAddress,
      to_addresses: [email], subject: "We received your enquiry | Namtap Consultancy Inc.", body_text: `Automatic confirmation of a ${label}.`,
      provider_id: confirmation.id, lead_id: leadId, status: confirmation.id ? "sent" : "failed", is_read: true,
    });
    if (error) console.error("Recording confirmation failed:", error.message);
  }
}
