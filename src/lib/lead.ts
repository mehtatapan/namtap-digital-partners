import { z } from "zod";

export const requestTypes = [
  { value: "consultation", label: "Book a free consultation" },
  { value: "proposal", label: "Request a proposal" },
  { value: "question", label: "Ask a question" },
] as const;
export const companySizes = ["Just me", "2–10 employees", "11–50 employees", "51–250 employees", "251–1,000 employees", "More than 1,000 employees"];
export const serviceOptions = [
  "IT consulting & strategy", "Custom software development", "Web application, SaaS or MVP", "Application modernization",
  "AI & automation", "Cloud, database & DevOps", "APIs & system integration", "Website or ecommerce", "SEO & search visibility",
  "Maintenance & support", "Dedicated developers", "Not sure yet",
];
export const budgetOptions = ["Not sure about budget", "Need a consultation first", "Under $5,000", "$5,000 – $25,000", "$25,000 – $100,000", "More than $100,000"];
export const timelineOptions = ["As soon as possible", "Within 1–3 months", "Within 3–6 months", "More than 6 months", "Just exploring"];
export const contactMethods = ["Email", "Phone", "Video call"];
export const engagementOptions = ["Not sure yet", "Fixed-price project", "Hourly consulting", "Monthly retainer", "Dedicated developer or team"];

const optional = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

/** Rules for an enquiry. The server function applies the same rules again. */
export const leadSchema = z.object({
  requestType: z.enum(["consultation", "proposal", "question"]),
  fullName: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: optional(30),
  company: optional(120),
  companySize: optional(40),
  country: z.string().trim().min(2, "Please enter your country").max(60),
  service: z.string().trim().min(1, "Please choose a service").max(80),
  message: z.string().trim().min(20, "Please describe your requirements in a sentence or two").max(3000),
  budget: optional(40),
  timeline: z.string().trim().min(1, "Please choose a timeline").max(40),
  contactMethod: z.string().trim().min(1).max(20),
  engagementModel: optional(40),
  consent: z.literal(true, { errorMap: () => ({ message: "Please confirm you agree to the privacy policy" }) }),
});

export type LeadInput = z.infer<typeof leadSchema>;

/** True only when the server confirms the enquiry was stored: it must return the saved record's id. */
export function leadWasSaved(body: unknown): boolean {
  const b = body as { ok?: unknown; id?: unknown } | null;
  return Boolean(b && b.ok === true && typeof b.id === "string" && b.id.length > 0);
}
