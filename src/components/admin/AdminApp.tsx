import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { asset, site } from "@/config/site";
import { canOpenEnquiries } from "@/lib/admin/leads";
import { resetEmailError } from "@/lib/admin/reset-errors";
import { Workspace } from "./Workspace";

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-card">
        <img src={asset(site.logo)} alt={site.legalName} width={684} height={151} className="h-auto w-40" />
        <h1 className="mt-6 text-2xl font-bold">{title}</h1>
        {children}
      </div>
    </div>
  );
}

function SignIn({ resetLinkExpired = false }: { resetLinkExpired?: boolean }) {
  const [mode, setMode] = useState<"signin" | "forgot">(resetLinkExpired ? "forgot" : "signin");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(resetLinkExpired ? "This reset link is invalid or has expired. Request a new link below and open the newest email." : "");
  const [notice, setNotice] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    setBusy(true);
    setError("");
    setNotice("");
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password: String(data.get("password") ?? "") });
      if (error) setError("That email or password is not correct.");
    } else {
      const redirectTo = `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/+$/, "")}/reset-password/`;
      try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
        if (error) setError(resetEmailError(error));
        else setNotice("If that address belongs to a staff account, a reset link is on its way.");
      } catch {
        setError(resetEmailError({ name: "AuthRetryableFetchError" }));
      }
    }
    setBusy(false);
  }

  return (
    <Frame title={mode === "signin" ? "Staff sign in" : "Reset your password"}>
      <p className="mt-2 text-sm text-muted-foreground">
        {mode === "signin" ? "For Namtap staff only. Accounts are created by an administrator." : "Enter your staff email and we will send you a link to choose a new password."}
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="username" required />
        </div>
        {mode === "signin" && (
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
        )}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {notice && <p role="status" className="text-sm text-foreground">{notice}</p>}
        <Button type="submit" disabled={busy} className="w-full">
          {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Send reset link"}
        </Button>
      </form>
      <button type="button" onClick={() => { setMode(mode === "signin" ? "forgot" : "signin"); setError(""); setNotice(""); }}
        className="mt-4 text-sm font-medium text-primary underline">
        {mode === "signin" ? "Forgot your password?" : "Back to sign in"}
      </button>
    </Frame>
  );
}

function NewPassword({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const password = String(data.get("password") ?? "");
    if (password.length < 12) return setError("Please use at least 12 characters.");
    if (password !== String(data.get("confirm") ?? "")) return setError("The two passwords do not match.");
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setError("The password could not be changed. Request a new reset link and try again.");
    else onDone();
  }
  return (
    <Frame title="Choose a new password">
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="password">New password</Label>
          <Input id="password" name="password" type="password" autoComplete="new-password" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="confirm">Repeat new password</Label>
          <Input id="confirm" name="confirm" type="password" autoComplete="new-password" required />
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={busy} className="w-full">{busy ? "Saving…" : "Save password"}</Button>
      </form>
    </Frame>
  );
}

// Invitation and password-reset emails open this page with a marker in the address.
// Read it once, before the sign-in library tidies the address bar.
const arrivedFromEmailLink = typeof window !== "undefined" && (new URLSearchParams(window.location.search).get("flow") === "invite" || /[#&?]type=(invite|recovery)\b/.test(window.location.hash + window.location.search));

export function AdminApp({ resetPassword = false }: { resetPassword?: boolean }) {
  // undefined = still checking, null = signed out.
  const cache = useQueryClient();
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [recovery, setRecovery] = useState(resetPassword || arrivedFromEmailLink);
  const [passwordSaved, setPasswordSaved] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (!next || event === "SIGNED_OUT") cache.removeQueries({ queryKey: ["admin"] });
      setSession(next);
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
    });
    supabase.auth.getSession().then(({ data }) => setSession((current) => (current === undefined ? data.session : current)));
    return () => data.subscription.unsubscribe();
  }, [cache]);

  const userId = session?.user.id;
  // Shown-or-hidden only: the database itself refuses enquiry data to anyone without a staff role.
  const roles = useQuery({
    queryKey: ["admin", "roles", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId!);
      if (error) throw error;
      return data.map((r) => r.role as string);
    },
  });

  if (session === undefined) return <Frame title="Staff area"><p className="mt-3 text-sm text-muted-foreground">Checking your sign-in…</p></Frame>;
  if (passwordSaved) return <Frame title="Password changed"><p role="status" className="mt-3">Your new password has been saved.</p><Button className="mt-6" onClick={() => window.location.assign(`${import.meta.env.BASE_URL.replace(/\/+$/, "")}/admin/`)}>Continue to staff area</Button></Frame>;
  if (!session) return <SignIn resetLinkExpired={recovery} />;
  if (recovery) {
    const form = <NewPassword onDone={() => { setRecovery(false); setPasswordSaved(true); }} />;
    return import.meta.env.VITE_EXTERNAL_CRM === "true" ? <VerifyStaff key={userId} recovery>{form}</VerifyStaff> : form;
  }
  if (roles.isPending) return <Frame title="Staff area"><p className="mt-3 text-sm text-muted-foreground">Checking your access…</p></Frame>;

  const signOut = () => supabase.auth.signOut();
  if (roles.isError) {
    return (
      <Frame title="Something went wrong">
        <p role="alert" className="mt-3 text-sm text-muted-foreground">Your access could not be checked. Please try again.</p>
        <div className="mt-6 flex gap-3"><Button onClick={() => roles.refetch()}>Try again</Button><Button variant="outline" onClick={signOut}>Sign out</Button></div>
      </Frame>
    );
  }
  if (!canOpenEnquiries(roles.data)) {
    return (
      <Frame title="No access yet">
        <p className="mt-3 text-sm text-muted-foreground">You are signed in as {session.user.email}, but this account has not been given staff access. Ask an administrator to add it.</p>
        <Button variant="outline" onClick={signOut} className="mt-6">Sign out</Button>
      </Frame>
    );
  }
  const workspace = <Workspace session={session} isAdmin={roles.data.includes("admin")} onSignOut={signOut} />;
  return import.meta.env.VITE_EXTERNAL_CRM === "true" ? <VerifyStaff key={userId}>{workspace}</VerifyStaff> : workspace;
}

function VerifyStaff({ children, recovery = false }: { children: React.ReactNode; recovery?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [factor, setFactor] = useState("");
  const [qr, setQr] = useState("");
  const [error, setError] = useState("");
  const assurance = useQuery({
    queryKey: ["admin", "assurance", recovery],
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (error) throw error;
      if (data.currentLevel === "aal2" || (recovery && data.nextLevel !== "aal2")) return "verified";
      const factors = await supabase.auth.mfa.listFactors();
      if (factors.error) throw factors.error;
      return factors.data.totp[0]?.id ?? "";
    },
  });
  const current = factor || assurance.data;
  async function enroll() {
    setBusy(true);
    setError("");
    try {
      const result = await supabase.auth.mfa.enroll({ factorType: "totp", issuer: "Namtap", friendlyName: "Namtap " + Date.now() });
      if (result.error) throw result.error;
      setFactor(result.data.id);
      setQr(result.data.totp.qr_code);
    } catch {
      setError("Could not start setup. Check that authenticator sign-in is enabled in Supabase.");
    } finally { setBusy(false); }
  }
  async function verify(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!current) return;
    setError("");
    setBusy(true);
    try {
      const code = String(new FormData(e.currentTarget).get("code") ?? "").trim();
      const result = await supabase.auth.mfa.challengeAndVerify({ factorId: current, code });
      if (result.error) throw result.error;
      await assurance.refetch();
    } catch {
      setError("Verification failed. Try the next code in your authenticator.");
    } finally { setBusy(false); }
  }
  if (assurance.data === "verified" && !assurance.isFetching) return <>{children}</>;
  return <Frame title="Two-step verification">
    {assurance.isError ? <Button onClick={() => assurance.refetch()}>Retry verification</Button>
      : assurance.isPending || assurance.isFetching ? <p>Checking your sign-in…</p>
      : !current ? <>
        <p className="my-4">Set up an authenticator app to protect customer enquiries. Keep access to your authenticator when changing phones.</p>
        <Button onClick={enroll} disabled={busy}>Set up authenticator</Button>
      </> : <form className="mt-4 space-y-3" onSubmit={verify}>
        {qr && <><p>Scan this code in your authenticator app. Keep it private.</p><img className="mx-auto w-52" src={qr} alt="Authenticator setup QR code" /></>}
        <Label htmlFor="code">Six-digit authenticator code</Label>
        <Input id="code" name="code" inputMode="numeric" pattern="[0-9]{6}" autoComplete="one-time-code" required />
        <Button type="submit" disabled={busy}>Verify</Button>
      </form>}
    {error && <p role="alert" className="mt-3">{error}</p>}
    <p className="mt-4 text-sm">Lost your device? Contact the Namtap Supabase project owner for recovery.</p>
    <Button variant="outline" className="mt-4" onClick={() => supabase.auth.signOut()}>Sign out</Button>
  </Frame>;
}
