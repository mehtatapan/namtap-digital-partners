import { createFileRoute } from "@tanstack/react-router";
import { AdminApp } from "@/components/admin/AdminApp";

// Private staff area. Never pre-rendered, never indexed; the database enforces who can read enquiries.
export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Staff area | Namtap Consultancy Inc." }, { name: "robots", content: "noindex, nofollow" }] }),
  component: AdminApp,
});
