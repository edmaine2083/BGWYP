import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Picture } from "@/components/site/Picture";
import { LOGO_SRC } from "@/config";
import { PHOTOS } from "@/content/photos";
import { routeTree } from "@/routeTree.gen";

type Head = {
  meta?: { property?: string; name?: string; content?: string }[];
  links?: { rel: string; href: string }[];
};
type PageRoute = { options: { path?: string; component?: unknown; head?: () => Head } };

const pages = (Object.values(routeTree.children ?? {}) as unknown as PageRoute[]).filter(
  (route) => route.options.component,
);

const noindex = (route: PageRoute) =>
  (route.options.head?.().meta ?? []).some(
    (tag) => tag.name === "robots" && tag.content === "noindex",
  );

describe("noindex", () => {
  it("applies only to the thank-you page", () => {
    expect(pages.filter(noindex).map((route) => route.options.path)).toEqual(["/thank-you"]);
  });
});

describe("canonical links", () => {
  it("lists every page in the sitemap except those search engines should skip", () => {
    const sitemap = readFileSync(path.resolve("public/sitemap.xml"), "utf8");
    const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    const canonicals = pages
      .filter((route) => !noindex(route))
      .flatMap((route) =>
        (route.options.head?.().links ?? [])
          .filter((link) => link.rel === "canonical")
          .map((link) => link.href),
      );
    expect(canonicals.sort()).toEqual(listed.sort());
  });

  it.each(pages.map((route) => [route.options.path ?? "", route] as const))(
    "gives %s one full address, matching its share link",
    (routePath, route) => {
      const head = route.options.head?.();
      const url = `https://www.bgwyp.org${routePath}`;
      expect(head?.links?.filter((link) => link.rel === "canonical")).toEqual([
        { rel: "canonical", href: url },
      ]);
      expect(head?.meta?.find((tag) => tag.property === "og:url")?.content).toBe(url);
    },
  );
});

describe("share images", () => {
  const root = routeTree as unknown as PageRoute;
  const routes: [string, PageRoute][] = [
    ["site-wide defaults", root],
    ...pages.map((route): [string, PageRoute] => [route.options.path ?? "", route]),
  ];

  it.each(routes)("gives %s a full share-image address", (name, route) => {
    const images = (route.options.head?.().meta ?? [])
      .map((tag) => [tag.property ?? tag.name ?? "", tag.content] as const)
      .filter(([key]) => key === "og:image" || key === "twitter:image");
    const workshopImages: Record<string, string> = {
      "/workshops": "https://www.bgwyp.org/workshops/careers.jpg",
      "/workshops/careers": "https://www.bgwyp.org/workshops/careers.jpg",
      "/workshops/budgeting": "https://www.bgwyp.org/workshops/budgeting.jpg",
      "/workshops/first-paycheck": "https://www.bgwyp.org/workshops/first-paycheck.jpg",
    };
    const expected = workshopImages[name] ?? "https://www.bgwyp.org/bgwyp-logo.jpg";
    expect(images).toEqual([
      ["og:image", expected],
      ["twitter:image", expected],
    ]);
  });

  it("points to a JPG that exists", () => {
    const file = readFileSync(path.resolve("public/bgwyp-logo.jpg"));
    expect([...file.subarray(0, 3)]).toEqual([0xff, 0xd8, 0xff]);
  });
});

describe("gold text on light backgrounds", () => {
  const css = readFileSync(path.resolve("src/styles.css"), "utf8");
  const [l, c, h] = (/--gold-deep: oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)/.exec(css) ?? [])
    .slice(1)
    .map(Number) as [number, number, number];

  const channel = (value: number) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  const luminance = ([r, g, b]: [number, number, number]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const goldLuminance = () => {
    const a = c * Math.cos((h * Math.PI) / 180);
    const b = c * Math.sin((h * Math.PI) / 180);
    const x = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const y = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const z = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    return luminance([
      clamp(4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z),
      clamp(-1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z),
      clamp(-0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z),
    ]);
  };

  it.each([
    ["white", [255, 255, 255]],
    ["paper", [250, 247, 240]],
    ["10% gold tint", [252, 247, 235]],
    ["15% gold tint", [251, 243, 226]],
    ["15% gold tint on paper", [247, 236, 213]],
  ] as [string, [number, number, number]][])("reaches 4.5:1 on %s", (_name, rgb) => {
    const light = luminance(rgb.map((value) => channel(value / 255)) as [number, number, number]);
    expect((light + 0.05) / (goldLuminance() + 0.05)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("AVIF copies", () => {
  it("exist for every width the pages ask for", () => {
    const sources = [
      "src/routes/index.tsx",
      "src/components/site/Header.tsx",
      "src/components/site/Footer.tsx",
      "src/components/site/ChatWidget.tsx",
    ]
      .map((file) => readFileSync(path.resolve(file), "utf8"))
      .join("\n");
    const widths = [
      ...sources.matchAll(/src=(?:"([^"]+)"|\{LOGO_SRC\})[^>]*?widths=\{\[([\d, ]+)\]\}/g),
    ].map((match) => [match[1] ?? LOGO_SRC, (match[2] ?? "").split(",").map(Number)] as const);
    expect(widths).toHaveLength(4);
    const photos = Object.values(PHOTOS).flatMap((photo) =>
      "widths" in photo ? [[photo.src, photo.widths] as const] : [],
    );
    expect(photos).toHaveLength(2);
    for (const [src, list] of [...widths, ...photos]) {
      expect(existsSync(path.resolve(`public${src}`))).toBe(true);
      for (const width of list) {
        const copy = `public${src.replace(/\.\w+$/, "")}-${width}.avif`;
        expect(existsSync(path.resolve(copy)), copy).toBe(true);
      }
    }
  });

  it("falls back to the original", () => {
    const { container } = render(
      <Picture src="/photo.jpg" widths={[100, 200]} sizes="100px" alt="A photo" width={100} />,
    );
    expect(container.querySelector("source")).toHaveAttribute(
      "srcset",
      "/photo-100.avif 100w, /photo-200.avif 200w",
    );
    expect(container.querySelector("img")).toHaveAttribute("src", "/photo.jpg");
    expect(container.querySelector("picture")).toHaveClass("contents");
    expect(container.querySelector("source")).toHaveClass("hidden");
  });
});
