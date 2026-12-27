import { limitedText } from "../_shared/body.ts";
// Staff management for administrators: list staff, invite a person by email with a role,
// change a role or remove access. The caller must be signed in and hold the admin role;
// that is checked here on the server with the caller's own sign-in, never trusted from the browser.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const Role = z.enum(["admin", "sales"]);
const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("list") }),
  z.object({
    action: z.literal("invite"),
    email: z.string().trim().toLowerCase().email().max(255),
    role: Role,
    redirectTo: z.enum(["https://www.namtap.com/admin/", "https://namtap.com/admin/"]),
  }),
  z.object({ action: z.literal("set_role"), userId: z.string().uuid(), role: Role.nullable() }),
]);

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const authHeader = req.headers.get("Authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) return json({ ok: false, error: "Please sign in" }, 401);
  const asCaller = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: authHeader } } });
  const { data: claims, error: claimsError } = await asCaller.auth.getClaims(authHeader.slice(7));
  const callerId = claims?.claims?.sub;
  if (claimsError || !callerId) return json({ ok: false, error: "Please sign in" }, 401);
  if (claims.claims.aal !== "aal2") return json({ ok: false, error: "Verify your authenticator code first" }, 403);
  const { data: isAdmin, error: roleError } = await asCaller.rpc("has_role", { _user_id: callerId, _role: "admin" });
  if (roleError || isAdmin !== true) return json({ ok: false, error: "Only administrators can manage staff" }, 403);

  const input = await limitedText(req, 32768);
  if (input === null) return json({ ok: false, error: "Request too large" }, 413);
  let raw: unknown;
  try { raw = JSON.parse(input); } catch { return json({ ok: false, error: "Invalid request" }, 400); }
  const parsed = Body.safeParse(raw);
  if (!parsed.success) return json({ ok: false, error: "Invalid input", fields: parsed.error.flatten().fieldErrors }, 400);
  const body = parsed.data;

  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

  // One role per person: add the new role first, then remove any others, so access is never lost half-way.
  const setRole = async (userId: string, role: "admin" | "sales" | null) => {
    if (role) {
      const { error } = await admin.from("user_roles").upsert({ user_id: userId, role }, { onConflict: "user_id,role", ignoreDuplicates: true });
      if (error) throw new Error(error.message);
    }
    let removal = admin.from("user_roles").delete().eq("user_id", userId);
    if (role) removal = removal.neq("role", role);
    const { error } = await removal;
    if (error) throw new Error(error.message);
  };

  try {
    if (body.action === "list") {
      const { data: roles, error } = await admin.from("user_roles").select("user_id, role").order("created_at");
      if (error) throw new Error(error.message);
      const ids = [...new Set(roles.map((r) => r.user_id as string))];
      const { data: profiles, error: profileError } = await admin.from("profiles").select("id, display_name").in("id", ids);
      if (profileError) throw new Error("Could not load staff profiles");
      const staff = [];
      for (const id of ids) {
        const { data, error: accountError } = await admin.auth.admin.getUserById(id);
        if (accountError) throw new Error("Could not load staff account");
        staff.push({
          userId: id,
          email: data?.user?.email ?? "",
          displayName: profiles?.find((p) => p.id === id)?.display_name ?? "",
          roles: roles.filter((r) => r.user_id === id).map((r) => r.role),
          pending: !data?.user?.last_sign_in_at,
        });
      }
      // Only report whether each server credential is present. Never return keys or fragments.
      const mail = {
        RESEND_API_KEY: Boolean(Deno.env.get("RESEND_API_KEY")?.trim()),
        RESEND_INBOUND_API_KEY: Boolean(Deno.env.get("RESEND_INBOUND_API_KEY")?.trim()),
        RESEND_WEBHOOK_SECRET: Boolean(Deno.env.get("RESEND_WEBHOOK_SECRET")?.trim()),
      };
      return json({ ok: true, staff, mail });
    }

    if (body.action === "set_role") {
      if (body.userId === callerId && body.role !== "admin") {
        return json({ ok: false, error: "You cannot remove your own administrator access" }, 400);
      }
      const { data, error } = await admin.auth.admin.getUserById(body.userId);
      if (error || !data?.user) return json({ ok: false, error: "That person was not found" }, 404);
      await setRole(body.userId, body.role);
      return json({ ok: true });
    }

    // Invite: send the invitation email, or reuse the account when that address already has one.
    let userId: string | undefined;
    let invited = false;
    const { data: invite, error: inviteError } = await admin.auth.admin.inviteUserByEmail(body.email, { redirectTo: "https://www.namtap.com/admin/" });
    if (invite?.user) {
      userId = invite.user.id;
      invited = true;
    } else {
      // Never interpret a mail failure as authorization to attach staff access
      // to an unconfirmed account with a matching address.
      for (let page = 1; page <= 20 && !userId; page++) {
        const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
        if (error) throw new Error(error.message);
        userId = data.users.find((u) => u.email_confirmed_at && u.email?.toLowerCase() === body.email)?.id;
        if (data.users.length < 200) break;
      }
      if (!userId) {
        console.error("Invite failed:", inviteError?.status);
        return json({ ok: false, error: "The invitation email could not be sent. Please try again in a few minutes." }, 502);
      }
    }
    if (userId === callerId && body.role !== "admin") {
      return json({ ok: false, error: "You cannot remove your own administrator access" }, 400);
    }
    await setRole(userId, body.role);
    return json({ ok: true, invited });
  } catch (error) {
    console.error("manage-staff failed:", error instanceof Error ? error.message : error);
    return json({ ok: false, error: "The change could not be saved" }, 500);
  }
});
