import type { Database } from "@/integrations/supabase/types";

export type Lead = Database["public"]["Tables"]["leads"]["Row"];
export type LeadStatus = Database["public"]["Enums"]["lead_status"];
export type LeadNote = Database["public"]["Tables"]["lead_notes"]["Row"];

export const leadStatuses: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "discovery_scheduled", label: "Discovery scheduled" },
  { value: "proposal_sent", label: "Proposal sent" },
  { value: "negotiation", label: "Negotiation" },
  { value: "won", label: "Won" },
  { value: "lost", label: "Lost" },
  { value: "archived", label: "Archived" },
];
export const statusLabel = (status: string) => leadStatuses.find((s) => s.value === status)?.label ?? status;

export const requestTypeLabel = (type: string) =>
  ({ consultation: "Consultation", proposal: "Proposal", question: "Question" })[type] ?? type;

export const PAGE_SIZE = 25;
export const DEFAULT_TIMEZONE = "America/Toronto";

/** Search text made safe for a database filter: filter syntax and wildcard characters are removed. */
export function cleanSearch(text: string): string {
  return text.replace(/[,()%*\\"'_]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

/** Staff permissions: only admin and sales roles may open enquiries. */
export const canOpenEnquiries = (roles: string[]) => roles.includes("admin") || roles.includes("sales");

/** One spreadsheet cell. Text that a spreadsheet would run as a formula is neutralised. */
export function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

const csvColumns: { header: string; get: (l: Lead) => unknown }[] = [
  { header: "Received (UTC)", get: (l) => l.created_at },
  { header: "Status", get: (l) => statusLabel(l.status) },
  { header: "Request", get: (l) => requestTypeLabel(l.request_type) },
  { header: "Name", get: (l) => l.full_name },
  { header: "Email", get: (l) => l.email },
  { header: "Phone", get: (l) => l.phone },
  { header: "Company", get: (l) => l.company },
  { header: "Company size", get: (l) => l.company_size },
  { header: "Country", get: (l) => l.country },
  { header: "Service", get: (l) => l.service },
  { header: "Budget", get: (l) => l.budget },
  { header: "Timeline", get: (l) => l.timeline },
  { header: "Contact method", get: (l) => l.contact_method },
  { header: "Engagement model", get: (l) => l.engagement_model },
  { header: "Message", get: (l) => l.message },
  { header: "Landing page", get: (l) => l.landing_page },
  { header: "Referrer", get: (l) => l.referrer_domain },
  { header: "Source", get: (l) => l.utm_source },
  { header: "Medium", get: (l) => l.utm_medium },
  { header: "Campaign", get: (l) => l.utm_campaign },
];

export function leadsToCsv(leads: Lead[]): string {
  const rows = [csvColumns.map((c) => csvCell(c.header)).join(",")];
  for (const lead of leads) rows.push(csvColumns.map((c) => csvCell(c.get(lead))).join(","));
  return rows.join("\r\n") + "\r\n";
}

export function formatDateTime(iso: string, timeZone: string = DEFAULT_TIMEZONE): string {
  const options: Intl.DateTimeFormatOptions = { dateStyle: "medium", timeStyle: "short" };
  try {
    return new Intl.DateTimeFormat("en-CA", { ...options, timeZone }).format(new Date(iso));
  } catch {
    return new Intl.DateTimeFormat("en-CA", { ...options, timeZone: DEFAULT_TIMEZONE }).format(new Date(iso));
  }
}
