import { limitedText } from "../_shared/body.ts";
// Receives Resend's "email received" notifications and files mail sent to sales@ or consultation@
// into the staff area's shared inboxes. Only correctly signed requests are accepted.
import { createClient } from "npm:@supabase/supabase-js@2";
import { bareAddress, mailboxFor } from "../_shared/email-identities.ts";
import { getReceivedEmail } from "../_shared/resend.ts";
import { verifyWebhook } from "../_shared/webhook-signature.ts";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const list = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : typeof v === "string" ? [v] : []);

/** Readable text from an HTML-only email. Messages are stored and shown as text, never as HTML. */
const htmlToText = (html: string) =>
  html.replace(/<(style|script)[\s\S]*?<\/\1>/gi, "").replace(/<br\s*\/?>|<\/(p|div|tr|h\d|li)>/gi, "\n").replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n").trim();

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);
  const raw = await limitedText(req, 262144);
  if (raw === null) return json({ ok: false, error: "Request too large" }, 413);
  const signed = await verifyWebhook(Deno.env.get("RESEND_WEBHOOK_SECRET"), {
    id: req.headers.get("svix-id"), timestamp: req.headers.get("svix-timestamp"), signature: req.headers.get("svix-signature"),
  }, raw);
  if (!signed) return json({ ok: false, error: "Invalid signature" }, 401);

  let event: { type?: string; data?: Record<string, unknown> };
  try { event = JSON.parse(raw); } catch { return json({ ok: false, error: "Invalid request" }, 400); }
  const emailId = event?.data?.email_id;
  if (event?.type !== "email.received" || typeof emailId !== "string") return json({ ok: true, ignored: true });

  const summary = event.data!;
  const envelope = list(summary.received_for);
  const mailbox = mailboxFor(envelope.length ? envelope : [...list(summary.to), ...list(summary.cc)]);
  // Mail for any other address (including noreply@) is not customer correspondence and is not stored.
  if (!mailbox) return json({ ok: true, ignored: true });

  const full = await getReceivedEmail(emailId);
  if (!full.ok) return json({ ok: false, error: "Could not read the email" }, 502); // Resend retries later.
  const mail = full.body;
  const from = bareAddress(String(mail.from ?? summary.from ?? ""));
  const replyTo = list(mail.reply_to).map(bareAddress)[0] ?? null;
  const text = (typeof mail.text === "string" && mail.text.trim() ? mail.text : htmlToText(String(mail.html ?? ""))).slice(0, 100000);

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  // Link to the sender's most recent enquiry, when there is one.
  const { data: lead } = await supabase.from("leads").select("id").eq("email", replyTo ?? from).order("created_at", { ascending: false }).limit(1).maybeSingle();

  // provider_id is unique, so a repeated notification for the same email is stored once.
  const { error } = await supabase.from("email_messages").upsert({
    direction: "inbound", mailbox, from_address: from, reply_to: replyTo, to_addresses: list(mail.to ?? summary.to).map(bareAddress),
    subject: String(mail.subject ?? summary.subject ?? "").slice(0, 500), body_text: text, provider_id: emailId,
    message_id: typeof mail.message_id === "string" ? mail.message_id : (summary.message_id ?? null),
    lead_id: lead?.id ?? null, status: "received",
  }, { onConflict: "provider_id", ignoreDuplicates: true });
  if (error) {
    console.error("Storing received email failed:", error.message);
    return json({ ok: false, error: "Could not store the email" }, 500);
  }
  return json({ ok: true });
});
