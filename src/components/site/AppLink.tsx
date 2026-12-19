import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";

/** Internal link for paths that come from the content registry (e.g. "/services/it-consulting/"). */
export function AppLink({ href, children, ...rest }: { href: string; children: ReactNode } & Omit<ComponentProps<"a">, "href">) {
  const [path, query] = href.split("?");
  const search = query ? Object.fromEntries(new URLSearchParams(query)) : undefined;
  return (
    <Link to={path as never} search={search as never} {...(rest as object)}>
      {children}
    </Link>
  );
}
