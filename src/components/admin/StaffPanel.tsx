import { useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type StaffMember = { userId: string; email: string; displayName: string; roles: string[]; pending: boolean };
const roleOptions = [
  { value: "admin", label: "Administrator" },
  { value: "sales", label: "Sales" },
];
const selectClass = "h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

/** Calls the server, which checks again that the caller is an administrator. */
async function manageStaff<T = { ok: true }>(body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke("manage-staff", { body });
  if (error) {
    const detail = await (error as { context?: Response }).context?.json?.().catch(() => null);
    throw new Error(detail?.error || "The request could not be completed.");
  }
  if (!data || data.ok !== true) throw new Error(data?.error || "The request could not be completed.");
  return data as T;
}

export function StaffPanel({ userId }: { userId: string }) {
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const staff = useQuery({
    queryKey: ["admin", "staff"],
    queryFn: async () => manageStaff<{ staff: StaffMember[]; mail?: Record<string, boolean> }>({ action: "list" }),
  });

  async function run(body: Record<string, unknown>, success: string) {
    setBusy(true);
    setMessage(null);
    try {
      await manageStaff(body);
      setMessage({ kind: "ok", text: success });
    } catch (e) {
      setMessage({ kind: "error", text: e instanceof Error ? e.message : "The request could not be completed." });
    }
    await queryClient.invalidateQueries({ queryKey: ["admin", "staff"] });
    setBusy(false);
  }

  function onInvite(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/+$/, "")}/admin/`;
    run({ action: "invite", email, role: data.get("role"), redirectTo }, `${email} now has access. If they are new, an invitation email is on its way.`).then(() => form.reset());
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Staff</h1>
      <p className="mt-1 text-sm text-muted-foreground">Administrators manage staff, inboxes and analytics. Sales staff can work only on enquiries assigned to them.</p>

      {staff.data?.mail && (
        <section className="mt-6 rounded-xl border bg-card p-4">
          <h2 className="font-semibold">Email setup</h2>
          <p className="mt-1 text-sm text-muted-foreground">These checks show which Supabase secrets are present. Delivery and inbound webhooks need a separate test.</p>
          <dl className="my-3 space-y-2 text-sm">
            {Object.entries(staff.data.mail).map(([name,present]) => (
              <div key={name} className="flex flex-wrap justify-between gap-2">
                <dt className="break-all font-mono">{name}</dt>
                <dd className={present ? "font-medium" : "font-semibold text-destructive"}>{present ? "Present" : "Missing"}</dd>
              </div>
            ))}
          </dl>
          <Button variant="outline" size="sm" disabled={staff.isFetching} onClick={() => staff.refetch()}>Check again</Button>
        </section>
      )}

      <form onSubmit={onInvite} className="mt-6 flex flex-wrap items-end gap-3 rounded-xl border border-border bg-card p-4">
        <div className="min-w-64 flex-1 space-y-1.5">
          <Label htmlFor="invite-email">Invite by email</Label>
          <Input id="invite-email" name="email" type="email" required maxLength={255} autoComplete="off" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="invite-role" className="block">Role</Label>
          <select id="invite-role" name="role" defaultValue="sales" className={selectClass}>
            {roleOptions.map((r) => (<option key={r.value} value={r.value}>{r.label}</option>))}
          </select>
        </div>
        <Button type="submit" disabled={busy}>{busy ? "Please wait…" : "Send invitation"}</Button>
      </form>
      {message && <p role={message.kind === "error" ? "alert" : "status"} className={`mt-3 text-sm ${message.kind === "error" ? "text-destructive" : "text-foreground"}`}>{message.text}</p>}

      <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-card">
        {staff.isError ? (
          <div role="alert" className="p-8 text-center text-sm">
            <p>The staff list could not be loaded.</p>
            <Button className="mt-4" onClick={() => staff.refetch()}>Try again</Button>
          </div>
        ) : staff.isPending ? (
          <p className="p-8 text-center text-sm text-muted-foreground">Loading staff…</p>
        ) : (
          <Table>
            <TableHeader><TableRow><TableHead>Person</TableHead><TableHead>Role</TableHead><TableHead className="text-right">Access</TableHead></TableRow></TableHeader>
            <TableBody>
              {staff.data.staff.map((m) => {
                const role = m.roles.includes("admin") ? "admin" : m.roles.includes("sales") ? "sales" : "";
                const self = m.userId === userId;
                return (
                  <TableRow key={m.userId}>
                    <TableCell>
                      <div className="font-semibold">{m.displayName || m.email}{self && " (you)"}</div>
                      <div className="text-xs text-muted-foreground">{m.email} {m.pending && <Badge variant="secondary" className="ml-1">Invitation not accepted yet</Badge>}</div>
                    </TableCell>
                    <TableCell>
                      <select aria-label={`Role for ${m.email}`} className={selectClass} value={role} disabled={busy || self}
                        onChange={(e) => run({ action: "set_role", userId: m.userId, role: e.target.value }, `Role updated for ${m.email}.`)}>
                        {!role && <option value="">Other</option>}
                        {roleOptions.map((r) => (<option key={r.value} value={r.value}>{r.label}</option>))}
                      </select>
                    </TableCell>
                    <TableCell className="text-right">
                      {!self && <Button variant="outline" size="sm" disabled={busy} onClick={() => run({ action: "set_role", userId: m.userId, role: null }, `Access removed for ${m.email}.`)}>Remove access</Button>}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
