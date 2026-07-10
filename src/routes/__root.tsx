import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import siteCss from "../site.css?url";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

function NotFoundComponent() {
  return (
    <div className="sgx">
      <SiteHeader />
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">404</span>
          <h1>Page not found</h1>
          <p>The page you're looking for isn't here. Try one of the links below.</p>
          <div className="hero-ctas" style={{ marginTop: 28 }}>
            <Link to="/" className="btn btn-primary">Go home</Link>
            <Link to="/products" className="btn btn-outline">View products</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
  }, [error]);
  return (
    <div className="sgx">
      <SiteHeader />
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Something went wrong</span>
          <h1>This page didn't load</h1>
          <p>Please try again, or head back home.</p>
          <div className="hero-ctas" style={{ marginTop: 28 }}>
            <button
              onClick={() => { router.invalidate(); reset(); }}
              className="btn btn-primary"
            >
              Try again
            </button>
            <a href="/" className="btn btn-outline">Go home</a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sri Ganesh X-Ray & Allied Products — Guntur" },
      {
        name: "description",
        content:
          "Distributors of medical X-ray & CT/MRI films, contrast media, lab kits, ECG rolls, SpO2 probes, NIBP cuffs and ultrasound consumables in Guntur, Andhra Pradesh.",
      },
      { name: "author", content: "Sri Ganesh X-Ray & Allied Products" },
      { property: "og:title", content: "Sri Ganesh X-Ray & Allied Products — Guntur" },
      {
        property: "og:description",
        content:
          "Family-run supplier of medical imaging and diagnostic consumables in Guntur. Quality supplies, fast local delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: siteCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700&family=Cinzel:wght@500;600&display=swap",
      },
      { rel: "icon", href: "/SRIGANESH.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="sgx">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </QueryClientProvider>
  );
}
