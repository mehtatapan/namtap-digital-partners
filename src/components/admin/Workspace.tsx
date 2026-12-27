import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, LogOut, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { asset, site } from "@/config/site";
import { DEFAULT_TIMEZONE, PAGE_SIZE, cleanSearch, formatDateTime, leadStatuses, leadsToCsv, requestTypeLabel, statusLabel, type Lead } from "@/lib/admin/leads";
import { LeadDetail } from "./LeadDetail";
import { StaffPanel } from "./StaffPanel";
import { Traffic } from "./Traffic";
import { Communications } from "./Communications";

const selectClass = "h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

type Filters = { status: string; search: string; mine: boolean };

function leadQuery(filters: Filters, userId: string) {
  let q = supabase.from("leads").select("*", { count: "exact" });
  if (filters.status !== "all") q = q.eq("status", filters.status as Lead["status"]);
  if (filters.mine) q = q.eq("assigned_to", userId);
  const s = cleanSearch(filters.search);
  if (s) q = q.or(`full_name.ilike.%${s}%,email.ilike.%${s}%,company.ilike.%${s}%`);
  return q.order("created_at", { ascending: false }).order("id");
}

export type StaffNames = Record<string, string>;

export function Workspace({ session, isAdmin, onSignOut }: { session: Session; isAdmin: boolean; onSignOut: () => void }) {
  const userId = session.user.id;
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<Filters>({ status: "all", search: "", mine: false });
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState("");
  const [nameSaved, setNameSaved] = useState("");
  const [view, setView] = useState<"enquiries" | "communications" | "staff" | "analytics">("enquiries");

  // Staff names for notes and assignments. If profiles are not set up yet, the workspace still works.
  const profiles = useQuery({
    queryKey: ["admin", "profiles"],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("id, display_name, timezone");
      if (error) throw error;
      return data;
    },
  });
  const me = profiles.data?.find((p) => p.id === userId);
  const timeZone = me?.timezone || DEFAULT_TIMEZONE;
  const names: StaffNames = Object.fromEntries((profiles.data ?? []).map((p) => [p.id, p.display_name || "Staff member"]));

  // First sign-in: create this person's profile from the start of their email address.
  useEffect(() => {
    if (!profiles.isSuccess || me) return;
    const display_name = (session.user.email ?? "").split("@")[0].slice(0, 80);
    supabase.from("profiles").insert({ id: userId, display_name }).then(({ error }) => {
      if (!error) queryClient.invalidateQueries({ queryKey: ["admin", "profiles"] });
    });
  }, [profiles.isSuccess, me, userId, session.user.email, queryClient]);

  const leads = useQuery({
    queryKey: ["admin", "leads", filters, page, userId],
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const { data, error, count } = await leadQuery(filters, userId).range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE - 1);
      if (error) throw error;
      return { rows: data, total: count ?? 0 };
    },
  });
  const total = leads.data?.total ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  function applySearch(e: FormEvent) {
    e.preventDefault();
    setPage(0);
    setFilters((f) => ({ ...f, search: searchText }));
  }

  async function exportCsv() {
    if (!isAdmin) return;
    setExporting(true);
    setExportError("");
    try {
      const all: Lead[] = [];
      for (let from = 0; ; ) {
        const { data, error } = await leadQuery(filters, userId).range(from, from + 499);
        if (error) throw error;
        all.push(...data);
        if (all.length > 20000) {
          setExportError("More than 20,000 matches. Narrow the filters before exporting.");
          setExporting(false);
          return;
        }
        if (data.length === 0) break;
        from += data.length;
      }
      // The byte-order mark makes spreadsheet apps read accented names correctly.
      const blob = new Blob(["\ufeff" + leadsToCsv(all)], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `namtap-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setExportError("The export could not be completed. Nothing was downloaded; please try again.");
    }
    setExporting(false);
  }

  async function saveName(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const display_name = String(new FormData(e.currentTarget).get("displayName") ?? "").trim().slice(0, 80);
    const { error } = await supabase.from("profiles").upsert({ id: userId, display_name }).select("id").single();
    setNameSaved(error ? "Your name could not be saved." : "Saved.");
    if (!error) queryClient.invalidateQueries({ queryKey: ["admin", "profiles"] });
  }

  return (
    <div className="min-h-screen bg-muted">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-4">
            <img src={asset(site.logo)} alt={site.legalName} width={684} height={151} className="h-auto w-32" />
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary-foreground">Staff area</span>
          </div>
          {(
            <nav aria-label="Staff area sections" className="flex flex-wrap gap-1">
              {(isAdmin ? (["enquiries", "analytics", "communications", "staff"] as const) : (["enquiries"] as const)).map((v) => (
                <button key={v} type="button" onClick={() => setView(v)} aria-current={view === v ? "page" : undefined}
                  className="rounded-md px-3 py-2 text-sm font-semibold capitalize text-muted-foreground aria-[current=page]:bg-secondary aria-[current=page]:text-foreground">
                  {v}
                </button>
              ))}
            </nav>
          )}
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">{me?.display_name || session.user.email} · {isAdmin ? "Administrator" : "Sales"}</span>
            <Button variant="outline" size="sm" onClick={onSignOut}><LogOut className="h-4 w-4" aria-hidden="true" /> Sign out</Button>
          </div>
        </div>
      </header>

      {view === "analytics" && isAdmin && <Traffic />}
      {view === "communications" && isAdmin && <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6"><Communications timeZone={timeZone} /></div>}
      {view === "staff" && isAdmin && <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6"><StaffPanel userId={userId} /></div>}
      <div className={view === "enquiries" ? "mx-auto max-w-7xl px-4 py-8 sm:px-6" : "hidden"}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Enquiries</h1>
            <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
              {leads.isPending ? "Loading…" : `${total} ${total === 1 ? "enquiry" : "enquiries"} match`} · times shown in {timeZone}
            </p>
          </div>
          {isAdmin && <Button variant="outline" onClick={exportCsv} disabled={exporting || total === 0}>
            <Download className="h-4 w-4" aria-hidden="true" /> {exporting ? "Preparing…" : "Export to spreadsheet"}
          </Button>}
        </div>
        {profiles.isError && <p role="alert">Could not load staff profiles.</p>}
        {exportError && <p role="alert" className="mt-2 text-sm text-destructive">{exportError}</p>}

        <div className="mt-6 flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-4">
          <form onSubmit={applySearch} className="flex min-w-64 flex-1 items-end gap-2">
            <div className="flex-1 space-y-1.5">
              <Label htmlFor="lead-search">Search name, email or company</Label>
              <Input id="lead-search" value={searchText} onChange={(e) => setSearchText(e.target.value)} maxLength={80} />
            </div>
            <Button type="submit" variant="secondary"><Search className="h-4 w-4" aria-hidden="true" /> Search</Button>
          </form>
          <div className="space-y-1.5">
            <Label htmlFor="lead-status" className="block">Status</Label>
            <select id="lead-status" className={selectClass} value={filters.status}
              onChange={(e) => { setPage(0); setFilters((f) => ({ ...f, status: e.target.value })); }}>
              <option value="all">All statuses</option>
              {leadStatuses.map((s) => (<option key={s.value} value={s.value}>{s.label}</option>))}
            </select>
          </div>
          <label className="flex h-10 items-center gap-2 text-sm font-medium">
            <input type="checkbox" className="h-4 w-4 accent-[var(--primary)]" checked={filters.mine}
              onChange={(e) => { setPage(0); setFilters((f) => ({ ...f, mine: e.target.checked })); }} />
            Assigned to me
          </label>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-card">
          {leads.isError ? (
            <div role="alert" className="p-8 text-center text-sm">
              <p>The enquiries could not be loaded.</p>
              <Button className="mt-4" onClick={() => leads.refetch()}>Try again</Button>
            </div>
          ) : leads.isPending ? (
            <p className="p-8 text-center text-sm text-muted-foreground">Loading enquiries…</p>
          ) : leads.data.rows.length === 0 ? (
            <p className="p-8 text-center text-sm text-muted-foreground">
              {filters.status === "all" && !filters.search && !filters.mine ? "No enquiries have been received yet." : "No enquiries match these filters."}
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Received</TableHead><TableHead>Name</TableHead><TableHead>Request</TableHead>
                  <TableHead>Service</TableHead><TableHead>Status</TableHead><TableHead>Assigned to</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.data.rows.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDateTime(lead.created_at, timeZone)}</TableCell>
                    <TableCell>
                      <button type="button" onClick={() => setOpenId(lead.id)} className="text-left font-semibold text-primary underline-offset-2 hover:underline">
                        {lead.full_name}
                      </button>
                      <div className="text-xs text-muted-foreground">{[lead.company, lead.email].filter(Boolean).join(" · ")}</div>
                    </TableCell>
                    <TableCell>{requestTypeLabel(lead.request_type)}</TableCell>
                    <TableCell>{lead.service}</TableCell>
                    <TableCell><Badge variant={lead.status === "new" ? "default" : "secondary"}>{statusLabel(lead.status)}</Badge></TableCell>
                    <TableCell className="text-muted-foreground">{lead.assigned_to ? (names[lead.assigned_to] ?? "Staff member") : "Unassigned"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        {total > PAGE_SIZE && (
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Page {page + 1} of {pages}</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
              <Button variant="outline" size="sm" disabled={page + 1 >= pages} onClick={() => setPage(page + 1)}>Next</Button>
            </div>
          </div>
        )}

        <form onSubmit={saveName} className="mt-10 flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-4">
          <div className="space-y-1.5">
            <Label htmlFor="displayName">Your name, as shown to other staff</Label>
            <Input id="displayName" name="displayName" key={me?.display_name ?? ""} defaultValue={me?.display_name ?? ""} maxLength={80} className="w-72" />
          </div>
          <Button type="submit" variant="secondary">Save name</Button>
          {nameSaved && <span role="status" className="pb-2 text-sm text-muted-foreground">{nameSaved}</span>}
        </form>
      </div>

      <LeadDetail isAdmin={isAdmin} leadId={openId} onClose={() => setOpenId(null)} userId={userId} names={names} timeZone={timeZone} />
    </div>
  );
}
