import { describe, expect, it } from "vitest";
import { emailIdentities, enquiryReplyMailbox, isMailbox, mailboxFor, mailboxes } from "../../supabase/functions/_shared/email-identities";
import { signWebhook, verifyWebhook } from "../../supabase/functions/_shared/webhook-signature";
import { site } from "@/config/site";

describe("official email identities", () => {
  it("uses only the three company addresses", () => {
    expect(Object.values(emailIdentities).map((i) => i.address)).toEqual(["sales@namtap.com", "consultation@namtap.com", "noreply@namtap.com"]);
  });
  it("shows sales@namtap.com as the public contact email", () => {
    expect(site.email).toBe("sales@namtap.com");
  });
  it("keeps noreply out of the shared inboxes", () => {
    expect(mailboxes).toEqual(["sales", "consultation"]);
    expect(isMailbox("noreply")).toBe(false);
    expect(mailboxFor(["noreply@namtap.com"])).toBeNull();
  });
  it("files incoming mail under the inbox it was sent to", () => {
    expect(mailboxFor(["Namtap <Sales@namtap.com>"])).toBe("sales");
    expect(mailboxFor(["someone@example.com", "consultation@namtap.com"])).toBe("consultation");
    expect(mailboxFor(["someone@example.com"])).toBeNull();
  });
  it("sends replies about consultations to consultation@ and everything else to sales@", () => {
    expect(enquiryReplyMailbox("consultation")).toBe("consultation");
    expect(enquiryReplyMailbox("proposal")).toBe("sales");
    expect(enquiryReplyMailbox("question")).toBe("sales");
  });
});

describe("incoming-mail notifications", () => {
  const secret = "whsec_" + btoa("namtap-test-signing-secret");
  const body = '{"type":"email.received"}';
  const now = 1_800_000_000;
  const headers = async (b = body, ts = String(now)) => ({ id: "msg_1", timestamp: ts, signature: `v1,${await signWebhook(secret, "msg_1", ts, b)}` });

  it("accepts a correctly signed request", async () => {
    expect(await verifyWebhook(secret, await headers(), body, now)).toBe(true);
  });
  it("refuses a changed body, a wrong secret, a missing secret and an old request", async () => {
    expect(await verifyWebhook(secret, await headers(), body + " ", now)).toBe(false);
    expect(await verifyWebhook("whsec_" + btoa("other"), await headers(), body, now)).toBe(false);
    expect(await verifyWebhook(undefined, await headers(), body, now)).toBe(false);
    expect(await verifyWebhook(secret, await headers(body, String(now - 301)), body, now)).toBe(false);
    expect(await verifyWebhook(secret, { id: "msg_1", timestamp: String(now), signature: null }, body, now)).toBe(false);
  });
});
