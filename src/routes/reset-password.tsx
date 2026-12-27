import { createFileRoute } from "@tanstack/react-router";
import { AdminApp } from "@/components/admin/AdminApp";

// Public email-link destination: no staff-role check before choosing a password.
export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [{ title: "Reset password | Namtap Consultancy Inc." }, { name: "robots", content: "noindex, nofollow" }] }),
  component: () => <AdminApp resetPassword />,
});