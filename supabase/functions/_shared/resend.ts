// Sends and reads email through the Namtap Resend account. The key is a server secret (RESEND_API_KEY)
// and never reaches the browser. In production the function calls Resend directly; the editor preview,
// which has no key of its own, goes through its connector gateway instead.
const key = () => Deno.env.get("RESEND_API_KEY");
const gatewayKey = () => Deno.env.get("LOVABLE_API_KEY");

async function resend(path: string, init: RequestInit = {}): Promise<{ ok: boolean; status: number; body: any }> {
  const inbound = path.startsWith("/emails/receiving/");
  const apiKey = inbound ? Deno.env.get("RESEND_INBOUND_API_KEY") : key();
  if (!apiKey) return { ok: false, status: 0, body: { message: "Email credential is not configured" } };
  const gateway = inbound ? undefined : gatewayKey();
  const res = await fetch(`${gateway ? "https://connector-gateway.lovable.dev/resend" : "https://api.resend.com"}${path}`, {
    ...init,
    signal: AbortSignal.timeout(7500),
    headers: {
      "Content-Type": "application/json",
      ...(gateway ? { Authorization: `Bearer ${gateway}`, "X-Connection-Api-Key": apiKey } : { Authorization: `Bearer ${apiKey}` }),
    },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) console.error("Mail provider error", res.status);
  return { ok: res.ok, status: res.status, body };
}

export const emailConfigured = () => Boolean(key());

export type Outgoing = { from: string; to: string; subject: string; text: string; replyTo: string; inReplyTo?: string | null };

/** Sends one plain-text email. Returns Resend's id, or an error message; never throws. */
export async function sendEmail(m: Outgoing): Promise<{ id: string | null; error: string | null }> {
  try {
    const r = await resend("/emails", {
      method: "POST",
      body: JSON.stringify({
        from: m.from, to: [m.to], subject: m.subject.replace(/[\r\n]+/g, " ").slice(0, 200), text: m.text, reply_to: m.replyTo,
        ...(m.inReplyTo ? { headers: { "In-Reply-To": m.inReplyTo, References: m.inReplyTo } } : {}),
      }),
    });
    if (r.ok && typeof r.body?.id === "string") return { id: r.body.id, error: null };
    return { id: null, error: String(r.body?.message || r.body?.error || `Email service returned ${r.status}`) };
  } catch (e) {
    return { id: null, error: e instanceof Error ? e.message : "Email service unreachable" };
  }
}

/** Full content of a received email (the incoming-mail notification only carries a summary). */
export const getReceivedEmail = (id: string) => resend(`/emails/receiving/${encodeURIComponent(id)}`);
