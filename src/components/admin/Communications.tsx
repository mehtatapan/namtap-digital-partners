import { useState, type FormEvent } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { PenLine, Reply } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { site } from "@/config/site";
import { PAGE_SIZE, formatDateTime } from "@/lib/admin/leads";

type Message = Database["public"]["Tables"]["email_messages"]["Row"];
type Mailbox = "sales" | "consultation";
type Draft = { to: string; subject: string; replyToMessageId?: string };

const inboxes: { value: Mailbox; label: string }[] = [
  { value: "sales", label: "Sales" },
  { value: "consultation", label: "Consultation" },
];

/** Shared inboxes: mail received at and sent from sales@ and consultation@. */
export function Communications({ timeZone }: { timeZone: string }) {
  const queryClient = useQueryClient();
  const [mailbox, setMailbox] = useState<Mailbox>("sales");
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState<Message | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const address = site.emails[mailbox].address;

  const messages = useQuery({
    queryKey: ["admin", "email", mailbox, page],
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const { data, error, count } = await supabase.from("email_messages").select("*", { count: "exact" }).eq("mailbox", mailbox)
        .order("created_at", { ascending: false }).order("id").range(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE - 1);
      if (error) throw error;
      return { rows: data, total: count ?? 0 };
    },
  });
  const total = messages.data?.total ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["admin", "email"] });

  async function openMessage(m: Message) {
    setOpen(m);
    setDraft(null);
    setNotice(null);
    if (m.direction === "inbound" && !m.is_read) {
      const { error } = await supabase.from("email_messages").update({ is_read: true }).eq("id", m.id);
      if (!error) refresh();
    }
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setSending(true);
    setNotice(null);
    const { data, error } = await supabase.functions.invoke("send-email", {
      body: { mailbox, to: String(form.get("to")), subject: String(form.get("subject")), text: String(form.get("text")), replyToMessageId: draft?.replyToMessageId },
    });
    let failure = "";
    if (error) {
      const detail = await (error as { context?: Response }).context?.json?.().catch(() => null);
      failure = detail?.error || "The email could not be sent.";
    } else if (!data || data.ok !== true) failure = data?.error || "The email could not be sent.";
    setSending(false);
    refresh();
    if (failure) return setNotice({ kind: "error", text: failure });
    setDraft(null);
    setOpen(null);
    setNotice({ kind: "ok", text: `Email sent from ${address}.` });
  }

  const closeSheet = () => { setOpen(null); setDraft(null); };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Communications</h1>
          <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
            {messages.isPending ? "Loading…" : `${total} ${total === 1 ? "message" : "messages"}`} in {address} · times shown in {timeZone}
          </p>
        </div>
        <Button onClick={() => { setOpen(null); setNotice(null); setDraft({ to: "", subject: "" }); }}>
          <PenLine className="h-4 w-4" aria-hidden="true" /> New message
        </Button>
      </div>

      <div role="tablist" aria-label="Shared inboxes" className="mt-6 flex gap-1">
        {inboxes.map((i) => (
          <button key={i.value} type="button" role="tab" aria-selected={mailbox === i.value} onClick={() => { setMailbox(i.value); setPage(0); }}
            className="rounded-md px-4 py-2 text-sm font-semibold text-muted-foreground aria-selected:bg-card aria-selected:text-foreground aria-selected:shadow-sm">
            {i.label} <span className="font-normal">({site.emails[i.value].address})</span>
          </button>
        ))}
      </div>
      {notice && !draft && <p role={notice.kind === "error" ? "alert" : "status"} className={`mt-3 text-sm ${notice.kind === "error" ? "text-destructive" : "text-muted-foreground"}`}>{notice.text}</p>}

      <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-card">
        {messages.isError ? (
          <div role="alert" className="p-8 text-center text-sm">
            <p>The messages could not be loaded.</p>
            <Button className="mt-4" onClick={() => messages.refetch()}>Try again</Button>
          </div>
        ) : messages.isPending ? (
          <p className="p-8 text-center text-sm text-muted-foreground">Loading messages…</p>
        ) : messages.data.rows.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">No messages in this inbox yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow><TableHead>Date</TableHead><TableHead>Type</TableHead><TableHead>From / To</TableHead><TableHead>Subject</TableHead></TableRow>
            </TableHeader>
            <TableBody>
              {messages.data.rows.map((m) => {
                const unread = m.direction === "inbound" && !m.is_read;
                return (
                  <TableRow key={m.id} className={unread ? "font-semibold" : undefined}>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{formatDateTime(m.created_at, timeZone)}</TableCell>
                    <TableCell>
                      {m.status === "failed" ? <Badge variant="destructive">Not sent</Badge>
                        : m.direction === "inbound" ? <Badge variant={unread ? "default" : "secondary"}>{unread ? "New" : "Received"}</Badge>
                        : <Badge variant="outline">Sent</Badge>}
                    </TableCell>
                    <TableCell className="break-all">{m.direction === "inbound" ? m.from_address : `To ${m.to_addresses.join(", ")}`}</TableCell>
                    <TableCell>
                      <button type="button" onClick={() => openMessage(m)} className="text-left text-primary underline-offset-2 hover:underline">
                        {m.subject || "(no subject)"}
                      </button>
                    </TableCell>
                  </TableRow>
                );
              })}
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

      <Sheet open={Boolean(open || draft)} onOpenChange={(o) => { if (!o) closeSheet(); }}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
          {draft ? (
            <>
              <SheetHeader>
                <SheetTitle>{draft.replyToMessageId ? "Reply" : "New message"}</SheetTitle>
                <SheetDescription>Sent from {address}. Replies come back to this inbox.</SheetDescription>
              </SheetHeader>
              <form onSubmit={send} className="mt-6 space-y-4">
                <div className="space-y-1.5"><Label htmlFor="mail-to">To</Label><Input id="mail-to" name="to" type="email" required maxLength={255} defaultValue={draft.to} /></div>
                <div className="space-y-1.5"><Label htmlFor="mail-subject">Subject</Label><Input id="mail-subject" name="subject" required maxLength={200} defaultValue={draft.subject} /></div>
                <div className="space-y-1.5"><Label htmlFor="mail-text">Message</Label><Textarea id="mail-text" name="text" required rows={12} maxLength={20000} /></div>
                {notice?.kind === "error" && <p role="alert" className="text-sm text-destructive">{notice.text}</p>}
                <div className="flex gap-2">
                  <Button type="submit" disabled={sending}>{sending ? "Sending…" : "Send email"}</Button>
                  <Button type="button" variant="outline" onClick={closeSheet}>Cancel</Button>
                </div>
              </form>
            </>
          ) : open ? (
            <>
              <SheetHeader>
                <SheetTitle>{open.subject || "(no subject)"}</SheetTitle>
                <SheetDescription>
                  {open.direction === "inbound" ? `From ${open.from_address}` : `To ${open.to_addresses.join(", ")}`} · {formatDateTime(open.created_at, timeZone)}
                  {open.status === "failed" ? " · This message was not sent." : ""}
                </SheetDescription>
              </SheetHeader>
              <p className="mt-6 whitespace-pre-wrap break-words text-sm">{open.body_text || "(no text content)"}</p>
              {open.direction === "inbound" && (
                <Button className="mt-6" onClick={() => setDraft({ to: open.reply_to || open.from_address, subject: /^re:/i.test(open.subject) ? open.subject : `Re: ${open.subject}`, replyToMessageId: open.id })}>
                  <Reply className="h-4 w-4" aria-hidden="true" /> Reply
                </Button>
              )}
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
