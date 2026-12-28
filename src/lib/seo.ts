import { LOGO_SRC, SITE_URL } from "@/config";

/** Shown when a page is shared. Link previews need the full address. */
export const SHARE_IMAGE_URL = `${SITE_URL}${LOGO_SRC}`;

export type ShareImage = {
  url: string;
  alt: string;
};

export function seo(path: string, title: string, description: string, image?: ShareImage) {
  const url = `${SITE_URL}${path}`;
  const full = path === "/" ? title : `${title} | BGWYP`;
  const shareImage = image?.url ?? SHARE_IMAGE_URL;
  const meta = [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: shareImage },
    { name: "twitter:title", content: full },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: shareImage },
  ];
  if (image) {
    meta.push(
      { property: "og:image:alt", content: image.alt },
      { name: "twitter:image:alt", content: image.alt },
    );
  }
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}
