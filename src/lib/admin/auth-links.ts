// Preserve email-link intent before the auth client removes its token fragment.
export function authLandingUrl(href: string, base = "/"): string | null {
  const url = new URL(href);
  const hash = new URLSearchParams(url.hash.slice(1));
  const type = hash.get("type") ?? url.searchParams.get("type");
  const prefix = base.replace(/\/+$/, "");
  if (type === "recovery") {
    const path = `${prefix}/reset-password/`;
    if (url.pathname === path) return null;
    url.pathname = path;
    return url.href;
  }
  if (type === "invite" && url.searchParams.get("flow") !== "invite") {
    url.pathname = `${prefix}/admin/`;
    url.searchParams.set("flow", "invite");
    return url.href;
  }
  return null;
}