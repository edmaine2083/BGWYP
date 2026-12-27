import { SITE_URL } from "@/config";

export function seo(path: string, title: string, description: string) {
  const url = `${SITE_URL}${path}`;
  const full = path === "/" ? title : `${title} | BGWYP`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "/bgwyp-logo.jpg" },
      { name: "twitter:title", content: full },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "/bgwyp-logo.jpg" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
