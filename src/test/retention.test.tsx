import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import type { AnchorHTMLAttributes } from "react";
import { describe, expect, it, vi } from "vitest";
import { FORM_TABLES } from "@/lib/public-form";
import { Route } from "@/routes/privacy";

vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  Link: ({ to, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) => (
    <a href={to} {...rest} />
  ),
}));

const sql = readFileSync("drizzle/migrations/0005_retention_cleanup.sql", "utf8");
const deletes = Object.fromEntries(
  [
    ...sql.matchAll(/delete from public\.(\w+) where created_at < now\(\) - interval '([^']+)'/g),
  ].map(([, table, period]) => [table, period]),
);

/** Each form table, its row on /privacy, and how long the row says it is kept. */
const PERIODS: Record<string, [row: string, period: string]> = {
  contact_messages: ["Contact messages", "2 years"],
  interest_list: ["Interest list", "2 years"],
  program_updates: ["Get updates sign-ups", "2 years"],
  volunteer_applications: ["Volunteer applications", "2 years"],
  partner_inquiries: ["Partner inquiries", "3 years"],
  donation_notify_list: ["Giving-notification list", "3 years"],
};

describe("form retention", () => {
  it("cleans up every form table except safety reports", () => {
    expect(Object.keys(deletes).sort()).toEqual(
      FORM_TABLES.filter((table) => table !== "safety_reports").sort(),
    );
  });

  it("deletes on the schedule the privacy page states", () => {
    const Privacy = Route.options.component!;
    render(<Privacy />);
    for (const [table, [row, period]] of Object.entries(PERIODS)) {
      const cells = within(screen.getByRole("cell", { name: row }).closest("tr")!);
      expect(cells.getByText(/deleted automatically/i)).toHaveTextContent(period);
      expect(deletes[table]).toBe(period);
    }
  });

  it("says the emailed copies are not deleted automatically", () => {
    const Privacy = Route.options.component!;
    render(<Privacy />);
    expect(screen.getByText(/those emails are not deleted automatically/)).toBeInTheDocument();
  });
});
