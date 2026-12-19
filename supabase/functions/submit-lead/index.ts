// Receives website enquiries: validates them, filters obvious spam and saves the lead.
// Runs on the server so visitors never get database access.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const opt = (max: number) => z.string().trim().max(max).optional().transform((v) => v || null);
const schema = z.object({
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

  let raw: unknown;
  try { raw = await req.json(); } catch { return json({ ok: false, error: "Invalid request" }, 400); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return json({ ok: false, error: "Invalid input", fields: parsed.error.flatten().fieldErrors }, 400);
  const d = parsed.data;

  // Spam: a filled hidden field or an instant submission is a bot. Accept quietly, store nothing.
  if (d.website || (typeof d.elapsedMs === "number" && d.elapsedMs < 2500)) return json({ ok: true });

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const a = d.attribution ?? {};
  const { data, error } = await supabase.from("leads").insert({
    request_type: d.requestType, full_name: d.fullName, email: d.email.toLowerCase(), phone: d.phone, company: d.company,
    company_size: d.companySize, country: d.country, service: d.service, message: d.message, budget: d.budget,
    timeline: d.timeline, contact_method: d.contactMethod, engagement_model: d.engagementModel, privacy_consent: true,
    landing_page: a.landing_page ?? null, referrer: a.referrer ?? null, referrer_domain: a.referrer_domain ?? null,
    utm_source: a.utm_source ?? null, utm_medium: a.utm_medium ?? null, utm_campaign: a.utm_campaign ?? null,
    utm_content: a.utm_content ?? null, utm_term: a.utm_term ?? null,
    // Owner email notification is sent by a later step once an email domain is set up; until then it stays "pending".
    notification_status: "pending",
  }).select("id").single();

  if (error) {
    console.error("Lead insert failed:", error.message);
    return json({ ok: false, error: "Could not save your enquiry" }, 500);
  }
  return json({ ok: true, id: data.id });
});
