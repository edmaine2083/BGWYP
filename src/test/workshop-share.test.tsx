import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { AnchorHTMLAttributes, ComponentType, ReactNode } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { ShareButton } from "@/components/site/ShareButton";
import { WorkshopForm } from "@/components/site/site-forms";
import {
  WORKSHOPS,
  workshopBySlug,
  workshopPageUrl,
  workshopPreviewDescription,
  workshopShareText,
} from "@/content/workshops";
import { Route as Workshops } from "@/routes/workshops";
import { Route as Careers } from "@/routes/workshops_.careers";
import { Route as Budgeting } from "@/routes/workshops_.budgeting";
import { Route as FirstPaycheck } from "@/routes/workshops_.first-paycheck";
import { readFileSync } from "node:fs";
import path from "node:path";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { routeTree } from "@/routeTree.gen";

vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  Link: ({
    to,
    hash,
    search: _search,
    children,
    ...rest
  }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    to: string;
    hash?: string;
    search?: unknown;
    children: ReactNode;
  }) => (
    <a href={hash ? `${to}#${hash}` : to} {...rest}>
      {children}
    </a>
  ),
}));

beforeAll(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});

type AnyRoute = { options: { component?: unknown; head?: unknown }; useSearch: () => unknown };
type Tag = { title?: string; property?: string; name?: string; content?: string };
type Head = {
  meta: Tag[];
  links?: { rel: string; href: string }[];
};

const headOf = (route: AnyRoute) => (route.options.head as () => Head)();
const show = (route: AnyRoute) => {
  vi.spyOn(route, "useSearch").mockReturnValue({});
  const Page = route.options.component as ComponentType;
  return render(<Page />).container;
};
const meta = (head: Head, key: string) =>
  head.meta.find((tag) => tag.property === key || tag.name === key)?.content;

const DETAIL_ROUTES = [
  [Careers, "careers"],
  [Budgeting, "budgeting"],
  [FirstPaycheck, "first-paycheck"],
] as const;

describe("shared workshop data", () => {
  it("drives the same titles, dates, and copy on /workshops and the detail pages", () => {
    const listing = show(Workshops).textContent ?? "";
    for (const workshop of WORKSHOPS) {
      expect(listing).toContain(workshop.title);
      expect(listing).toContain(workshop.date);
      expect(listing).toContain(workshop.text);
    }

    for (const [route, slug] of DETAIL_ROUTES) {
      const workshop = workshopBySlug(slug);
      expect(workshop).toBeDefined();
      const page = show(route).textContent ?? "";
      expect(page).toContain(workshop!.title);
      expect(page).toContain(workshop!.date);
      expect(page).toContain(workshop!.text);
      expect(page).toContain("Under 18? A parent or guardian signs up.");
      expect(page).toContain("Sign up free");
      expect(page).toContain("All workshops");
    }
  });
});

describe("workshop routes and meta tags", () => {
  it.each(DETAIL_ROUTES)("matches %s", (_route, slug) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(`/workshops/${slug}`);
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.pathname).toBe(`/workshops/${slug}`);
  });

  it.each(DETAIL_ROUTES)(
    "gives %s its own title, description, and flyer preview",
    (route, slug) => {
      const workshop = workshopBySlug(slug)!;
      const head = headOf(route);
      const title = `${workshop.title} | BGWYP`;
      const description = workshopPreviewDescription(workshop);
      const url = workshopPageUrl(workshop);
      const image = `https://www.bgwyp.org${workshop.image}`;

      expect(head.meta.find((tag) => tag.title)?.title).toBe(title);
      expect(meta(head, "description")).toBe(description);
      expect(meta(head, "og:title")).toBe(title);
      expect(meta(head, "og:description")).toBe(description);
      expect(meta(head, "og:url")).toBe(url);
      expect(meta(head, "og:image")).toBe(image);
      expect(meta(head, "og:image:alt")).toBe(workshop.alt);
      expect(meta(head, "twitter:card")).toBe("summary_large_image");
      expect(meta(head, "twitter:title")).toBe(title);
      expect(meta(head, "twitter:description")).toBe(description);
      expect(meta(head, "twitter:image")).toBe(image);
      expect(head.links).toEqual([{ rel: "canonical", href: url }]);
    },
  );

  it("uses the careers flyer for /workshops previews", () => {
    const head = headOf(Workshops);
    expect(meta(head, "og:image")).toBe("https://www.bgwyp.org/workshops/careers.jpg");
    expect(meta(head, "twitter:image")).toBe("https://www.bgwyp.org/workshops/careers.jpg");
  });
});

describe("sitemap", () => {
  it("lists the three workshop pages", () => {
    const sitemap = readFileSync(path.resolve("public/sitemap.xml"), "utf8");
    expect(sitemap).toContain("https://www.bgwyp.org/workshops/careers");
    expect(sitemap).toContain("https://www.bgwyp.org/workshops/budgeting");
    expect(sitemap).toContain("https://www.bgwyp.org/workshops/first-paycheck");
    const route = readFileSync(path.resolve("src/routes/sitemap[.]xml.ts"), "utf8");
    expect(route).toContain('"/workshops/careers"');
    expect(route).toContain('"/workshops/budgeting"');
    expect(route).toContain('"/workshops/first-paycheck"');
  });
});

describe("ShareButton", () => {
  const workshop = workshopBySlug("careers")!;
  const props = {
    title: workshop.title,
    text: workshopShareText(workshop),
    url: workshopPageUrl(workshop),
  };

  it("opens a keyboard menu, closes with Escape, and returns focus", async () => {
    render(<ShareButton {...props} />);
    const button = screen.getByRole("button", { name: `Share ${workshop.title}` });
    expect(button).toHaveTextContent("Share");
    fireEvent.click(button);
    const menu = await screen.findByRole("menu");
    expect(within(menu).getByRole("menuitem", { name: "Facebook" })).toHaveAttribute(
      "href",
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(props.url)}`,
    );
    expect(within(menu).getByRole("menuitem", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(props.url)}`,
    );
    expect(within(menu).getByRole("menuitem", { name: "X" })).toHaveAttribute(
      "href",
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(props.text)}&url=${encodeURIComponent(props.url)}`,
    );
    expect(within(menu).getByRole("menuitem", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      `https://wa.me/?text=${encodeURIComponent(`${props.text} ${props.url}`)}`,
    );
    expect(within(menu).getByRole("menuitem", { name: "Email" })).toHaveAttribute(
      "href",
      `mailto:?subject=${encodeURIComponent(props.title)}&body=${encodeURIComponent(`${props.text} ${props.url}`)}`,
    );
    for (const name of ["Facebook", "LinkedIn", "X", "WhatsApp", "Email"]) {
      const item = within(menu).getByRole("menuitem", { name });
      expect(item).toHaveAttribute("target", "_blank");
      expect(item).toHaveAttribute("rel", "noopener noreferrer");
    }
    fireEvent.keyDown(document, { key: "ArrowDown" });
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(button).toHaveFocus();
  });

  it("announces Link copied after a successful copy", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    render(<ShareButton {...props} />);
    fireEvent.click(screen.getByRole("button", { name: `Share ${workshop.title}` }));
    fireEvent.click(await screen.findByRole("menuitem", { name: "Copy link" }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(props.url));
    expect(screen.getAllByText("Link copied").length).toBeGreaterThan(0);
  });

  it("shows the link when copying fails", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
    });
    render(<ShareButton {...props} />);
    fireEvent.click(screen.getByRole("button", { name: `Share ${workshop.title}` }));
    fireEvent.click(await screen.findByRole("menuitem", { name: "Copy link" }));
    const field = await screen.findByDisplayValue(props.url);
    expect(field).toHaveAttribute("readonly");
  });

  it("does not show an error when native share is cancelled", async () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("max-width: 767px") || query.includes("pointer: coarse"),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }));
    const share = vi.fn().mockRejectedValue(new DOMException("cancelled", "AbortError"));
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    render(<ShareButton {...props} />);
    fireEvent.click(screen.getByRole("button", { name: `Share ${workshop.title}` }));
    await waitFor(() => expect(share).toHaveBeenCalled());
    expect(screen.queryByRole("menu")).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
    vi.unstubAllGlobals();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        disconnect() {}
      },
    );
  });
});

describe("workshop sign-up form", () => {
  it("keeps the same fields and submit control", () => {
    const { container } = render(<WorkshopForm />);
    const form = container.querySelector("form");
    expect(form).toHaveAttribute("id", "signup");
    expect(form).toHaveClass("scroll-mt-32");
    expect(screen.getByRole("heading", { name: "Workshop sign-up" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Which workshops? *" })).toBeInTheDocument();
    expect(screen.getByLabelText("Who is signing up? *")).toBeInTheDocument();
    expect(screen.getByLabelText("How many teens, ages 14 to 18? *")).toBeInTheDocument();
    expect(screen.getByLabelText("Your name *")).toBeInTheDocument();
    expect(screen.getByLabelText("Email *")).toBeInTheDocument();
    expect(screen.getByLabelText("Phone (optional)")).toBeInTheDocument();
    expect(screen.getByLabelText("Questions or anything we should know?")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign up" })).toHaveAttribute("type", "submit");
  });

  it("puts id signup on the workshops page form", () => {
    show(Workshops);
    expect(document.getElementById("signup")).not.toBeNull();
    expect(screen.getAllByRole("button", { name: /^Share / })).toHaveLength(3);
  });
});
