import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  FACEBOOK_URL,
  LINKEDIN_URL,
  LOGO_SRC,
  MAILING_ADDRESS,
  ORG,
  SITE_URL,
} from "@/config";
import { ChatWidget } from "@/components/site/ChatWidget";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SHARE_IMAGE_URL } from "@/lib/seo";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Building Generational Wealth Youth Program",
  legalName: ORG.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}${LOGO_SRC}`,
  email: CONTACT_EMAIL,
  telephone: `+1-${CONTACT_PHONE}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: MAILING_ADDRESS.street,
    addressLocality: MAILING_ADDRESS.city,
    addressRegion: MAILING_ADDRESS.state,
    postalCode: MAILING_ADDRESS.zip,
    addressCountry: "US",
  },
  foundingDate: ORG.incorporatedISO,
  sameAs: [FACEBOOK_URL, LINKEDIN_URL],
};

function NotFoundComponent() {
  return (
    <div className="band-dark flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-6xl text-gold">404</h1>
        <p className="mt-4 text-ink-muted">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn btn-gold mt-6">
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl text-foreground">This page didn't load</h1>
        <p className="mt-2 text-muted-foreground">
          Something went wrong. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn btn-gold"
          >
            Try again
          </button>
          <a href="/" className="btn btn-outline-deep">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#000000" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Building Generational Wealth Youth Program" },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(organizationJsonLd) }],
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
      <body>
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
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </QueryClientProvider>
  );
}
