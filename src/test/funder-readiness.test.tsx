import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Downloads } from "@/components/funders/DocLinks";
import { FunderSnapshot } from "@/components/funders/FunderSnapshot";
import { MORE_LINKS } from "@/components/site/Header";
import { InKindThermometer } from "@/components/site/InKindThermometer";
import { IN_KIND_OFFER, PartnerForm } from "@/components/site/site-forms";
import { CONTACT_PHONE_HREF, FUNDING, IN_KIND } from "@/config";
import { NEWS, publishedNews } from "@/content/news";
import { money } from "@/lib/format";

vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  Link: ({
    to,
    hash,
    search,
    children,
    ...rest
  }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    to: string;
    hash?: string;
    search?: Record<string, string>;
    children: ReactNode;
  }) => (
    <a
      href={`${to}${search ? `?${new URLSearchParams(search)}` : ""}${hash ? `#${hash}` : ""}`}
      {...rest}
    >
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
afterEach(() => vi.restoreAllMocks());

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

describe("funding figures", () => {
  it("adds up", () => {
    expect(sum(FUNDING.budget.map((line) => line.amount))).toBe(FUNDING.operating);
    expect(FUNDING.operating + FUNDING.reserve).toBe(FUNDING.goal);
    expect(sum(FUNDING.plan.map((line) => line.target))).toBe(FUNDING.goal);
    expect(sum(IN_KIND.categories.map((item) => item.pledged))).toBe(IN_KIND.pledged);
    expect(sum(IN_KIND.categories.map((item) => item.goal))).toBe(IN_KIND.goal);
  });
});

describe("in-kind thermometer", () => {
  it("shows the config totals, every category, and the needs list", () => {
    render(<InKindThermometer />);
    const bars = screen.getAllByRole("progressbar");
    expect(bars).toHaveLength(1 + IN_KIND.categories.length);
    expect(bars[0]).toHaveAttribute("aria-valuemin", "0");
    expect(bars[0]).toHaveAttribute("aria-valuemax", "100");
    expect(bars[0]).toHaveAttribute(
      "aria-valuenow",
      String(Math.round((IN_KIND.pledged / IN_KIND.goal) * 100)),
    );
    expect(screen.getByText(money(IN_KIND.pledged), { exact: false })).toBeInTheDocument();
    for (const item of IN_KIND.categories) {
      expect(screen.getByText(`${money(item.pledged)} of ${money(item.goal)}`)).toBeInTheDocument();
    }
    for (const need of IN_KIND.needs) expect(screen.getByText(need)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Offer in-kind support" })).toHaveAttribute(
      "href",
      "/partner?offer=in-kind#inquiry",
    );
  });

  it("links the compact version to the full one", () => {
    render(<InKindThermometer variant="compact" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      String(IN_KIND.pledged),
    );
    expect(screen.getByRole("link", { name: /See how/ })).toHaveAttribute(
      "href",
      "/partner#in-kind",
    );
  });
});

describe("partner form", () => {
  it("starts with nothing checked", () => {
    render(<PartnerForm />);
    expect(screen.getByRole("checkbox", { name: IN_KIND_OFFER })).not.toBeChecked();
  });

  it("adds the in-kind choice without clearing others, and lets the visitor undo it", () => {
    const { rerender } = render(<PartnerForm />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Guest session" }));
    rerender(<PartnerForm presetOffer={IN_KIND_OFFER} />);
    const inKind = screen.getByRole("checkbox", { name: IN_KIND_OFFER });
    expect(inKind).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Guest session" })).toBeChecked();
    fireEvent.click(inKind);
    expect(inKind).not.toBeChecked();
  });

  it("saves first, then emails, with the same table and title as before", async () => {
    const fetchMock = vi.fn(async (url: string, _init: RequestInit) =>
      Response.json(url === "/api/forms" ? { ok: true } : { success: true }),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<PartnerForm presetOffer={IN_KIND_OFFER} />);
    const fill = (name: RegExp, value: string) =>
      fireEvent.change(screen.getByLabelText(name), { target: { value } });
    fill(/^Organization/, "Test Org");
    fill(/^Contact name/, "Test Person");
    fill(/^Email/, "test@example.com");
    fill(/^Partner type/, "Employer");
    fireEvent.click(screen.getByRole("button", { name: "Send introduction" }));
    await waitFor(() => expect(screen.getByRole("status")).toBeInTheDocument());
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      "/api/forms",
      "https://api.web3forms.com/submit",
    ]);
    const saved = JSON.parse(String(fetchMock.mock.calls[0]?.[1].body));
    expect(saved).toMatchObject({
      table: "partner_inquiries",
      title: "Partner Inquiry",
      row: { organization: "Test Org", offers: [IN_KIND_OFFER] },
    });
  });
});

describe("downloads", () => {
  const hrefs = () => screen.queryAllByRole("link").map((link) => link.getAttribute("href"));

  it("links only the PDFs that have been added", () => {
    render(<Downloads />);
    expect(hrefs()).toEqual([]);
  });

  it("keeps the budget off the funder snapshot and footer while financials are hidden", () => {
    const { container } = render(<FunderSnapshot />);
    expect(container.textContent).not.toMatch(/460,097|418,197|41,900|6,970/);
    expect(MORE_LINKS.map((link) => link.label)).not.toContain("Financials");
  });
});

describe("news", () => {
  it("keeps drafts off the page", () => {
    expect(NEWS.some((entry) => entry.draft)).toBe(true);
    expect(publishedNews()).toHaveLength(4);
    expect(JSON.stringify(publishedNews())).not.toContain("Board approves");
  });
});

describe("site copy", () => {
  const root = path.resolve(__dirname, "..");
  const files = readdirSync(root, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.(ts|tsx)$/.test(file) && !file.startsWith("test"))
    .map((file) => ({ file, text: readFileSync(path.join(root, file), "utf8") }));

  it("has no announcement filler or old program length", () => {
    const filler = /to be announced|\bTB[DA]\b|\b(6|six)-week|\b24 days|\b96 hours/i;
    expect(files.filter(({ text }) => filler.test(text)).map(({ file }) => file)).toEqual([]);
  });

  it("shows one BGWYP phone number, plus the state child-abuse line", () => {
    expect(CONTACT_PHONE_HREF).toBe("tel:+12402487658");
    const numbers = files.flatMap(
      ({ text }) => text.match(/(?:\b1-)?\(?\b\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b/g) ?? [],
    );
    expect([...new Set(numbers)].sort()).toEqual(["1-800-917-7383", "240-248-7658"]);
  });

  it("names the workshop host only in the workshop content", () => {
    expect(files.filter(({ text }) => text.includes("Govans")).map(({ file }) => file)).toEqual([
      path.join("content", "workshops.ts"),
    ]);
  });
});
