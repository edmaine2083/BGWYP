import { fireEvent, render, screen, within } from "@testing-library/react";
import type { AnchorHTMLAttributes, ComponentType, ReactNode } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/site/Footer";
import { WORKSHOP_EVENTS } from "@/content/workshops";
import { Route as Root } from "@/routes/__root";
import { Route as About } from "@/routes/about";
import { Route as Contact } from "@/routes/contact";
import { Route as Partner } from "@/routes/partner";
import { Route as Privacy } from "@/routes/privacy";
import { Route as Terms } from "@/routes/terms";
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

type AnyRoute = { options: { component?: unknown }; useSearch: () => unknown };
const show = (route: AnyRoute) => {
  vi.spyOn(route, "useSearch").mockReturnValue({});
  const Page = route.options.component as ComponentType;
  return render(<Page />).container;
};

describe("About bios", () => {
  it("shows 2 or 3 sentences and keeps the rest behind Read full bio", () => {
    show(About);
    const buttons = screen.getAllByText(/^Read full bio/);
    expect(buttons).toHaveLength(7);
    for (const button of buttons) {
      const details = button.closest("details")!;
      const preview = details.previousElementSibling!.textContent!;
      const sentences = preview
        .replace(/\b(Dr|Jr|M|V|J)\./g, "$1")
        .split(/[.!?](?:\s|$)/)
        .filter(Boolean);
      expect(sentences.length, preview).toBeGreaterThanOrEqual(2);
      expect(sentences.length, preview).toBeLessThanOrEqual(3);
      expect(details.open).toBe(false);
      expect(details.querySelectorAll("p").length).toBeGreaterThanOrEqual(2);
    }
    fireEvent.click(buttons[0]!);
    expect(buttons[0]!.closest("details")!.open).toBe(true);
  });
});

describe("partnership levels", () => {
  it("shows only the price, name and Best for line until opened", () => {
    show(Partner);
    const section = screen.getByRole("region", { name: "Year-Round Program Partnerships" });
    const levels = [...section.querySelectorAll("details")];
    expect(levels.map((level) => level.open)).toEqual(Array(6).fill(false));
    expect(
      levels.map((level) => level.querySelector("summary > span")!.firstElementChild!.textContent),
    ).toEqual([
      "$25,000 Presenting Partner",
      "$15,000 Pillar Partner",
      "$7,500 Stage Partner",
      "$5,000 Mentor Circle Partner",
      "$2,500 Program Supporter",
      "$1,000 Neighborhood Partner",
    ]);
    expect(section).toHaveTextContent(/no more than \$50,000 in partnerships/);
    expect(section).not.toHaveTextContent(/Sponsor a Student/);
    for (const level of levels) {
      expect(level.querySelector("summary")).toHaveTextContent(/Best for: /);
      expect(within(level).getByText("Visibility").closest("summary")).toBeNull();
    }
  });

  it("uses the new workshop target", () => {
    const text = show(Partner).textContent;
    expect(text).toContain(
      "Each leaves with a simple budget, a money goal, and a clear comparison of career paths.",
    );
    expect(text).not.toContain("a business idea on paper");
  });
});

it("has no line under the Workshops heading", () => {
  const hero = show(Workshops).querySelector("header")!;
  expect(hero).toHaveTextContent(/^Free Money & Careers Workshops for Baltimore Teens$/);
});

describe("mailing address", () => {
  it.each([
    ["footer", () => render(<Footer />).container.querySelector("address")!],
    ["Privacy", () => show(Privacy)],
    ["Terms", () => show(Terms)],
  ])("is on two lines in the %s contact block", (_name, block) => {
    const { innerHTML } = block();
    expect(innerHTML).toContain("306 W Redwood St, #4192<br>Baltimore, MD 21201");
    expect(innerHTML).not.toContain("Baltimore, Maryland");
  });

  it("has its own row in the For Funders box", () => {
    show(Partner);
    const box = screen.getByRole("region", { name: "For Funders" });
    expect(within(box).getByText("Mailing address").nextElementSibling).toHaveTextContent(
      /^306 W Redwood St, #4192, Baltimore, MD 21201$/,
    );
  });

  it("sits apart from the Based in Baltimore line on Contact", () => {
    expect(show(Contact)).toHaveTextContent("Based in Baltimore, Maryland");
  });

  it("is on Contact and in the organization data, apart from the workshop location", () => {
    expect(show(Contact)).toHaveTextContent(
      "Mailing address: 306 W Redwood St, #4192, Baltimore, MD 21201",
    );
    const head = (Root.options.head as unknown as () => { scripts: { children: string }[] })();
    expect(JSON.parse(head.scripts[0]!.children).address).toEqual({
      "@type": "PostalAddress",
      streetAddress: "306 W Redwood St, #4192",
      addressLocality: "Baltimore",
      addressRegion: "MD",
      postalCode: "21201",
      addressCountry: "US",
    });
    for (const event of WORKSHOP_EVENTS) {
      expect(event.location.address.streetAddress).toBe("5210 York Road");
    }
  });
});
