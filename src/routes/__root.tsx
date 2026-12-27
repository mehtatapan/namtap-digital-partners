import { QueryClient } from "@tanstack/react-query";
import { Outlet, createRootRouteWithContext, useRouter, useRouterState, HeadContent } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ConsentBanner } from "@/components/site/ConsentBanner";
import { AppLink } from "@/components/site/AppLink";
import { buildHeadTags } from "@/lib/seo";

const button = "inline-flex min-h-11 items-center justify-center rounded-md px-5 text-sm font-semibold";

function Shell({ children }: { children: React.ReactNode }) {
  // The private staff area has its own layout: no public navigation, footer or analytics banner.
  const isAdmin = useRouterState({ select: (s) => /\/(admin|reset-password)(\/|$)/.test(s.location.pathname) });
  if (isAdmin) return <>{typeof document !== "undefined" && <HeadContent />}<main id="main">{children}</main></>;
  return (
    <>
      {/* In the browser the router owns the <head>; in the pre-rendered HTML the build script writes it. */}
      {typeof document !== "undefined" && <HeadContent />}
      <div className="flex min-h-screen flex-col">
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </div>
      <ConsentBanner />
    </>
  );
}

function NotFoundComponent() {
  const title = buildHeadTags("/404/")[0];
  return (
    <div className="container-x py-24 text-center">
      {typeof document !== "undefined" && (
        <>
          <title>{title.t === "title" ? title.text : ""}</title>
          <meta name="robots" content="noindex, follow" />
        </>
      )}
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">Error 404</p>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">The page you are looking for does not exist or has moved. These links may help:</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <AppLink href="/" className={`${button} bg-foreground text-background`}>Home</AppLink>
        <AppLink href="/services/" className={`${button} border border-border`}>Services</AppLink>
        <AppLink href="/contact/" className={`${button} border border-border`}>Contact</AppLink>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="container-x py-24 text-center">
      <h1 className="text-2xl font-bold">This page didn't load</h1>
      <p className="mt-2 text-muted-foreground">Something went wrong. You can try again or head back home.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button onClick={() => { router.invalidate(); reset(); }} className={`${button} bg-foreground text-background`}>Try again</button>
        <AppLink href="/" className={`${button} border border-border`}>Home</AppLink>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: () => <Shell><Outlet /></Shell>,
  notFoundComponent: () => <NotFoundComponent />,
  errorComponent: ErrorComponent,
});
