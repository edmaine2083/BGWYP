import { createFileRoute } from "@tanstack/react-router";
import { SHOW_DONATE } from "@/config";

const PATHS = [
  "/",
  "/about",
  "/programs",
  "/workshops",
  "/why-it-matters",
  "/safety",
  "/get-involved",
  "/surveys",
  "/partner",
  "/news",
  ...(SHOW_DONATE ? ["/donate"] : []),
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PATHS.map((p) => `<url><loc>${origin}${p}</loc></url>`).join("")}</urlset>`;
        return new Response(body, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
