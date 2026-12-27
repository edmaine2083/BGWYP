import { render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes, ComponentType, ReactNode } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { IN_KIND } from "@/config";
import { WORKSHOP_EVENTS, WORKSHOP_HOST } from "@/content/workshops";
import { money } from "@/lib/format";
import { Route as About } from "@/routes/about";
import { Route as Faq } from "@/routes/faq";
import { Route as Partner } from "@/routes/partner";
import { Route as Programs } from "@/routes/programs";
import { Route as Workshops } from "@/routes/workshops";

vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  Link: ({
    to,
    hash: _hash,
    search: _search,
    children,
    ...rest
  }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    to: string;
    hash?: string;
    search?: unknown;
    children: ReactNode;
  }) => (
    <a href={to} {...rest}>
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
type Head = { meta: Tag[]; scripts?: { children: string }[] };

const headOf = (route: AnyRoute) => (route.options.head as () => Head)();
const show = (route: AnyRoute) => {
  vi.spyOn(route, "useSearch").mockReturnValue({});
  const Page = route.options.component as ComponentType;
  return render(<Page />).container;
};
const flat = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();

describe("page titles", () => {
  it.each([
    [Workshops, "Free Financial Literacy Workshops for Baltimore Teens | BGWYP"],
    [Programs, "Youth Money & Career Programs in Baltimore, Ages 11–24 | BGWYP"],
    [Faq, "Baltimore Youth Program Questions for Families | BGWYP"],
  ] as [AnyRoute, string][])("uses the approved title everywhere", (route, title) => {
    const { meta } = headOf(route);
    expect(meta.find((tag) => tag.title)?.title).toBe(title);
    expect(meta.find((tag) => tag.property === "og:title")?.content).toBe(title);
    expect(meta.find((tag) => tag.name === "twitter:title")?.content).toBe(title);
  });
});

describe("placeholders", () => {
  it.each([
    ["About", About],
    ["Programs", Programs],
  ] as [string, AnyRoute][])("shows none on %s", (_name, route) => {
    expect(show(route).textContent).not.toMatch(/\[[A-Za-z ]+\]/);
  });

  it("keeps the status labels on About, with no stray punctuation", () => {
    const items = [...show(About).querySelectorAll("ol li")].map((item) => flat(item.textContent));
    expect(items.filter((item) => /Done$/.test(item))).toHaveLength(3);
    expect(items.filter((item) => /In progress$/.test(item))).toHaveLength(2);
  });
});

describe("workshops page", () => {
  it("has the approved heading", () => {
    show(Workshops);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Free Money & Careers Workshops for Baltimore Teens",
    );
  });

  it("publishes one event per date in Eastern time", () => {
    expect(JSON.parse(headOf(Workshops).scripts?.[0]?.children ?? "")).toEqual(WORKSHOP_EVENTS);
    expect(WORKSHOP_EVENTS.map((event) => [event.startDate, event.endDate])).toEqual([
      ["2027-02-20T10:00:00-05:00", "2027-02-20T12:30:00-05:00"],
      ["2027-03-06T10:00:00-05:00", "2027-03-06T12:30:00-05:00"],
      ["2027-03-13T10:00:00-05:00", "2027-03-13T12:30:00-05:00"],
    ]);
    for (const event of WORKSHOP_EVENTS) {
      const start = new Date(event.startDate);
      const eastern = start.toLocaleTimeString("en-US", { timeZone: "America/New_York" });
      expect(flat(eastern)).toBe("10:00:00 AM");
      expect(event.offers.price).toBe(0);
      expect(event.location.name).toBe(WORKSHOP_HOST);
    }
  });
});

describe("FAQ structured data", () => {
  it("matches the answers on the page", () => {
    const page = flat(show(Faq).textContent).replace(/\s/g, "");
    const data = JSON.parse(headOf(Faq).scripts?.[0]?.children ?? "");
    for (const item of data.mainEntity) {
      expect(page).toContain(item.acceptedAnswer.text.replace(/\s|\.$/g, ""));
    }
  });
});

describe("partner page", () => {
  it("gives the in-kind total once, including to screen readers", () => {
    expect(show(Partner).innerHTML.split(money(IN_KIND.pledged))).toHaveLength(2);
  });
});
