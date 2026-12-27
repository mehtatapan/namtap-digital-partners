// The only official Namtap email identities. Every sender, reply address and inbox in the website,
// the staff area and the server functions comes from this file. It holds no credentials.
export const emailIdentities = {
  /** Sales, general enquiries, proposals, client correspondence and internal lead notifications. */
  sales: { address: "sales@namtap.com", name: "Namtap Sales" },
  /** Consultation requests, enquiry confirmations and meeting confirmations. */
  consultation: { address: "consultation@namtap.com", name: "Namtap Consultations" },
  /** Sign-in emails only (password resets, staff invitations, verification). Never used for customer mail. */
  noreply: { address: "noreply@namtap.com", name: "Namtap Consultancy Inc." },
} as const;

/** Shared inboxes staff can read and send from. noreply is deliberately not one of them. */
export type Mailbox = "sales" | "consultation";
export const mailboxes: Mailbox[] = ["sales", "consultation"];
export const isMailbox = (value: unknown): value is Mailbox => value === "sales" || value === "consultation";

/** "Namtap Sales <sales@namtap.com>" */
export const sender = (key: keyof typeof emailIdentities) => `${emailIdentities[key].name} <${emailIdentities[key].address}>`;

/** "Jane <Jane@Example.com>" -> "jane@example.com" */
export const bareAddress = (value: string) => (value.match(/<([^>]+)>/)?.[1] ?? value).trim().toLowerCase();

/** Which shared inbox an incoming message belongs to, or null when it was not sent to one. */
export function mailboxFor(recipients: string[]): Mailbox | null {
  const bare = recipients.map(bareAddress);
  return mailboxes.find((m) => bare.includes(emailIdentities[m].address)) ?? null;
}

/** Where a visitor's reply to their enquiry confirmation goes: consultations to consultation@, everything else to sales@. */
export const enquiryReplyMailbox = (requestType: string): Mailbox => (requestType === "consultation" ? "consultation" : "sales");
