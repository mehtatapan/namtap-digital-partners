import { useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Mail, Phone } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { formatDateTime, leadStatuses, requestTypeLabel, statusLabel, type LeadStatus } from "@/lib/admin/leads";
import type { StaffNames } from "./Workspace";

const selectClass = "h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

function Row({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-3 gap-3 py-1.5 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="col-span-2 break-words">{value}</dd>
    </div>
  );
}

export function LeadDetail({ isAdmin, leadId, onClose, userId, names, timeZone }: { isAdmin: boolean; leadId: string | null; onClose: () => void; userId: string; names: StaffNames; timeZone: string }) {
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const lead = useQuery({
    queryKey: ["admin", "lead", leadId],
    enabled: Boolean(leadId),
    queryFn: async () => {
      const { data, error } = await supabase.from("leads").select("*").eq("id", leadId!).single();
      if (error) throw error;
      return data;
    },
  });
  const [notePage, setNotePage] = useState(0);
  const notes = useQuery({
    queryKey: ["admin", "lead-notes", leadId, notePage],
    enabled: Boolean(leadId),
    queryFn: async () => {
      const { data, error } = await supabase.from("lead_notes").select("*").eq("lead_id", leadId!).order("created_at", { ascending: false }).order("id").range(notePage * 20, notePage * 20 + 20);
      if (error) throw error;
      return data;
    },
  });

  const refresh = () => Promise.all([
    queryClient.invalidateQueries({ queryKey: ["admin", "leads"] }),
    queryClient.invalidateQueries({ queryKey: ["admin", "lead", leadId] }),
    queryClient.invalidateQueries({ queryKey: ["admin", "lead-notes", leadId] }),
  ]);

  /** Runs one change and reports a failure instead of pretending it worked. */
  async function change(action: () => Promise<void>, failure: string) {
    setBusy(true);
    setError("");
    try { await action(); } catch { setError(failure); }
    setNotePage(0);
    await refresh();
    setBusy(false);
  }

  const addNote = async (kind: string, body: string) => {
    const { error } = await supabase.from("lead_notes").insert({ lead_id: leadId!, kind, body }).select("id").single();
    if (error) throw error;
  };

  const setStatus = (next: LeadStatus) => change(async () => {
    const previous = lead.data!.status;
    if (next === previous) return;
    const { error } = await supabase.from("leads").update({ status: next }).eq("id", leadId!).select("id").single();
    if (error) throw error;
    if (import.meta.env.VITE_EXTERNAL_CRM !== "true") await addNote("status", `Status changed from ${statusLabel(previous)} to ${statusLabel(next)}.`);
  }, "The status could not be changed.");

  const assign = (to: string | null) => change(async () => {
    const { error } = await supabase.from("leads").update({ assigned_to: to }).eq("id", leadId!).select("id").single();
    if (error) throw error;
    if (import.meta.env.VITE_EXTERNAL_CRM !== "true") await addNote("assignment", to ? "Took ownership of this enquiry." : "Removed the owner of this enquiry.");
  }, "The assignment could not be changed.");

  function onNote(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = String(new FormData(form).get("note") ?? "").trim();
    if (!body) return;
    change(async () => { await addNote("note", body.slice(0, 4000)); form.reset(); }, "The note could not be saved.");
  }

  const l = lead.data;
  return (
    <Sheet open={Boolean(leadId)} onOpenChange={(open) => { if (!open) { setError(""); setNotePage(0); onClose(); } }}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>{l ? l.full_name : "Enquiry"}</SheetTitle>
          <SheetDescription>
            {l ? `${requestTypeLabel(l.request_type)} · received ${formatDateTime(l.created_at, timeZone)}` : lead.isError ? "This enquiry could not be loaded." : "Loading…"}
          </SheetDescription>
        </SheetHeader>
        {lead.isError && <Button className="mt-4" onClick={() => lead.refetch()}>Try again</Button>}
        {l && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm"><a href={`mailto:${l.email}`}><Mail className="h-4 w-4" aria-hidden="true" /> Email {l.email}</a></Button>
              {l.phone && <Button asChild size="sm" variant="outline"><a href={`tel:${l.phone.replace(/[^+\d]/g, "")}`}><Phone className="h-4 w-4" aria-hidden="true" /> {l.phone}</a></Button>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="detail-status">Status</Label>
                <select id="detail-status" className={selectClass} value={l.status} disabled={busy} onChange={(e) => setStatus(e.target.value as LeadStatus)}>
                  {leadStatuses.map((s) => (<option key={s.value} value={s.value}>{s.label}</option>))}
                </select>
              </div>
              <div className="space-y-1.5">
                <p className="text-sm font-medium">Owner</p>
                <div className="flex h-10 items-center gap-3 text-sm">
                  <span>{l.assigned_to ? (names[l.assigned_to] ?? "Staff member") : "Unassigned"}</span>
                  {isAdmin && <select aria-label="Assign enquiry" className={selectClass} value={l.assigned_to ?? ""} disabled={busy} onChange={(e) => assign(e.target.value || null)}>
                    <option value="">Unassigned</option>
                    <option value={userId}>Assign to me</option>
                    {Object.entries(names).filter(([id]) => id !== userId).map(([id,name]) => <option key={id} value={id}>{name}</option>)}
                  </select>}
                </div>
              </div>
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Message</h3>
              <p className="mt-2 whitespace-pre-wrap rounded-lg bg-muted p-4 text-sm">{l.message}</p>
            </section>

            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Details</h3>
              <dl className="mt-2 divide-y divide-border">
                {isAdmin && <Row label="Internal email alert" value={l.notification_status} />}
                <Row label="Company" value={l.company} /><Row label="Company size" value={l.company_size} />
                <Row label="Country" value={l.country} /><Row label="Service" value={l.service} />
                <Row label="Budget" value={l.budget} /><Row label="Timeline" value={l.timeline} />
                <Row label="Prefers" value={l.contact_method} /><Row label="Engagement" value={l.engagement_model} />
              </dl>
            </section>

            {(l.landing_page || l.referrer_domain || l.utm_source) && (
              <section>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">How they found us</h3>
                <dl className="mt-2 divide-y divide-border">
                  <Row label="First page" value={l.landing_page} /><Row label="Came from" value={l.referrer_domain} />
                  <Row label="Source" value={l.utm_source} /><Row label="Medium" value={l.utm_medium} /><Row label="Campaign" value={l.utm_campaign} />
                </dl>
              </section>
            )}

            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Notes and history</h3>
              <form onSubmit={onNote} className="mt-2 space-y-2">
                <Label htmlFor="note" className="sr-only">Add a note</Label>
                <Textarea id="note" name="note" rows={3} maxLength={4000} placeholder="Add a note for your colleagues" />
                <Button type="submit" size="sm" disabled={busy}>Add note</Button>
              </form>
              {notes.isError && <p role="alert" className="mt-3 text-sm text-destructive">Notes could not be loaded.</p>}
              {notes.data?.length === 0 && <p className="mt-3 text-sm text-muted-foreground">No notes yet.</p>}
              <ul className="mt-4 space-y-3">
                {notes.data?.slice(0, 20).map((n) => (
                  <li key={n.id} className="rounded-lg border border-border p-3 text-sm">
                    <p className={n.kind === "note" ? "whitespace-pre-wrap" : "text-muted-foreground"}>{n.body}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{names[n.author_id] ?? "Staff member"} · {formatDateTime(n.created_at, timeZone)}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex gap-3">
                {notePage > 0 && <Button variant="outline" onClick={() => setNotePage(notePage - 1)}>Newer</Button>}
                {(notes.data?.length ?? 0) > 20 && <Button variant="outline" onClick={() => setNotePage(notePage + 1)}>Older</Button>}
              </div>
            </section>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
