import { limitedText } from "../_shared/body.ts";
// Lets verified administrators send or reply from the shared inboxes (sales@ or consultation@).
// The sender address is chosen here on the server from the fixed list; noreply@ can never be used.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { emailIdentities, sender } from "../_shared/email-identities.ts";
import { sendEmail } from "../_shared/resend.ts";

const Body = z.object({
  mailbox: z.enum(["sales", "consultation"]),
  to: z.string().trim().toLowerCase().email().max(255),
  subject: z.string().trim().min(1).max(200),
  text: z.string().trim().min(1).max(20000),
  replyToMessageId: z.string().uuid().optional(),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const authHeader = req.headers.get("Authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) return json({ ok: false, error: "Please sign in" }, 401);
  const asCaller = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: authHeader } } });
  const { data: claims, error: claimsError } = await asCaller.auth.getClaims(authHeader.slice(7));
  const callerId = claims?.claims?.sub;
  if (claimsError || !callerId) return json({ ok: false, error: "Please sign in" }, 401);
  if (claims.claims.aal !== "aal2") return json({ ok: false, error: "Verify your authenticator code first" }, 403);
  const { data: isStaff, error: roleError } = await asCaller.rpc("has_role", { _user_id: callerId, _role: "admin" });
  if (roleError || isStaff !== true) return json({ ok: false, error: "Only administrators can send email" }, 403);

  const input = await limitedText(req, 98304);
  if (input === null) return json({ ok: false, error: "Request too large" }, 413);
  let raw: unknown;
  try { raw = JSON.parse(input); } catch { return json({ ok: false, error: "Invalid request" }, 400); }
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return json({ ok: false, error: "Invalid input", fields: parsed.error.flatten().fieldErrors }, 400);
  const d = parsed.data;

  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  let original: { message_id: string | null; lead_id: string | null } | null = null;
  if (d.replyToMessageId) {
    const { data } = await admin.from("email_messages").select("message_id, lead_id").eq("id", d.replyToMessageId).eq("mailbox", d.mailbox).maybeSingle();
    if (!data) return json({ ok: false, error: "Message unavailable" }, 404);
    original = data;
  }

  const address = emailIdentities[d.mailbox].address;
  const sent = await sendEmail({ from: sender(d.mailbox), to: d.to, subject: d.subject, text: d.text, replyTo: address, inReplyTo: original?.message_id });

  // Failed attempts are kept too, so staff can see that a message did not go out.
  const { error: logError } = await admin.from("email_messages").insert({
    direction: "outbound", mailbox: d.mailbox, from_address: address, reply_to: address, to_addresses: [d.to], subject: d.subject,
    body_text: d.text, provider_id: sent.id, in_reply_to: original?.message_id ?? null, lead_id: original?.lead_id ?? null,
    sent_by: callerId, status: sent.id ? "sent" : "failed", is_read: true,
  });
  if (logError) console.error("Recording sent email failed:", logError.message);

  if (!sent.id) return json({ ok: false, error: "The email could not be sent. Check the mail service." }, 502);
  return json({ ok: true });
});
