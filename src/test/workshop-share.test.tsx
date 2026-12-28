import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { AnchorHTMLAttributes, ComponentType, ReactNode } from "react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { ShareButton } from "@/components/site/ShareButton";
import { SITE_URL } from "@/config";
import { WORKSHOPS, WORKSHOP_AGES, WORKSHOP_TIME } from "@/content/workshops";
import { shareMenuHrefs, workshopShareText, workshopShareUrl } from "@/lib/share";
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
const showWorkshops = () => {
  vi.spyOn(Workshops, "useSearch").mockReturnValue({});
  const Page = Workshops.options.component as ComponentType;
  return render(<Page />);
};

const careers = WORKSHOPS[0]!;
const careersUrl = workshopShareUrl(careers.id, SITE_URL);
const careersText = workshopShareText(careers.title, careers.date, WORKSHOP_AGES, WORKSHOP_TIME);

function mockClipboard(writeText: () => Promise<void>) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: vi.fn(writeText) },
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  });
  Reflect.deleteProperty(navigator, "share");
  Reflect.deleteProperty(navigator, "clipboard");
});

describe("workshop share buttons", () => {
  it("puts a Share button on each of the three existing cards with the shared URLs", () => {
    const page = showWorkshops().container;
    expect(page.querySelector("#careers")).not.toBeNull();
    expect(page.querySelector("#budgeting")).not.toBeNull();
    expect(page.querySelector("#first-paycheck")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Share What Careers Really Pay" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Share Budgeting and Setting Goals" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Share Your First Paycheck" })).toBeVisible();
    expect(screen.getAllByRole("button", { name: /^Share / })).toHaveLength(3);
    expect(page.querySelector('a[href="/workshops/careers"]')).toBeNull();
    expect(page.textContent).toContain("What Careers Really Pay");
    expect(page.textContent).toContain("Saturday, February 20, 2027");
    expect(page.textContent).toContain("10:00 AM to 12:30 PM");
  });

  it("keeps the sign-up form fields and wording", () => {
    showWorkshops();
    expect(screen.getByRole("heading", { name: "Workshop sign-up" })).toBeVisible();
    expect(screen.getByText("Which workshops? *")).toBeVisible();
    expect(screen.getByLabelText("Your name *")).toBeVisible();
    expect(screen.getByRole("button", { name: "Sign up" })).toBeVisible();
    expect(document.getElementById("signup")).toBeNull();
  });
});

describe("share menu", () => {
  beforeEach(() => {
    mockClipboard(async () => {});
  });

  it("opens from the keyboard and lists each encoded share URL", async () => {
    render(<ShareButton title={careers.title} text={careersText} url={careersUrl} />);
    const button = screen.getByRole("button", { name: "Share What Careers Really Pay" });
    button.focus();
    fireEvent.click(button);
    const menu = await screen.findByRole("menu", { name: "Share What Careers Really Pay" });
    const hrefs = shareMenuHrefs(careers.title, careersText, careersUrl);
    expect(within(menu).getByRole("menuitem", { name: "Facebook" })).toHaveAttribute(
      "href",
      hrefs.facebook,
    );
    expect(within(menu).getByRole("menuitem", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      hrefs.linkedin,
    );
    expect(within(menu).getByRole("menuitem", { name: "X" })).toHaveAttribute("href", hrefs.x);
    expect(within(menu).getByRole("menuitem", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      hrefs.whatsapp,
    );
    expect(within(menu).getByRole("menuitem", { name: "Email" })).toHaveAttribute("href", hrefs.email);
    for (const name of ["Facebook", "LinkedIn", "X", "WhatsApp"]) {
      const item = within(menu).getByRole("menuitem", { name });
      expect(item).toHaveAttribute("target", "_blank");
      expect(item).toHaveAttribute("rel", "noopener noreferrer");
    }
    expect(hrefs.facebook).toBe(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(careersUrl)}`,
    );
    expect(careersUrl).toBe("https://www.bgwyp.org/workshops#careers");
    expect(careersText).toBe(
      "Free workshop for Baltimore teens ages 14 to 18: What Careers Really Pay. Saturday, February 20, 2027, 10:00 AM to 12:30 PM.",
    );
  });

  it("uses each workshop hash URL on the three cards", async () => {
    showWorkshops();
    for (const workshop of WORKSHOPS) {
      const url = workshopShareUrl(workshop.id, SITE_URL);
      const text = workshopShareText(workshop.title, workshop.date, WORKSHOP_AGES, WORKSHOP_TIME);
      fireEvent.click(screen.getByRole("button", { name: `Share ${workshop.title}` }));
      const menu = await screen.findByRole("menu", { name: `Share ${workshop.title}` });
      const hrefs = shareMenuHrefs(workshop.title, text, url);
      expect(within(menu).getByRole("menuitem", { name: "Facebook" })).toHaveAttribute(
        "href",
        hrefs.facebook,
      );
      expect(url).toBe(`https://www.bgwyp.org/workshops#${workshop.id}`);
      fireEvent.keyDown(document, { key: "Escape" });
      await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    }
  });

  it("moves with the arrow keys, closes with Escape, and returns focus", async () => {
    render(<ShareButton title={careers.title} text={careersText} url={careersUrl} />);
    const button = screen.getByRole("button", { name: "Share What Careers Really Pay" });
    fireEvent.click(button);
    const menu = await screen.findByRole("menu");
    await waitFor(() => expect(within(menu).getByRole("menuitem", { name: "Facebook" })).toHaveFocus());
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(within(menu).getByRole("menuitem", { name: "LinkedIn" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowUp" });
    expect(within(menu).getByRole("menuitem", { name: "Facebook" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(button).toHaveFocus();
  });

  it("closes when clicking outside and returns focus", async () => {
    render(<ShareButton title={careers.title} text={careersText} url={careersUrl} />);
    const button = screen.getByRole("button", { name: "Share What Careers Really Pay" });
    fireEvent.click(button);
    await screen.findByRole("menu");
    fireEvent.mouseDown(document.body);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    expect(button).toHaveFocus();
  });

  it("announces Link copied after a successful copy", async () => {
    render(<ShareButton title={careers.title} text={careersText} url={careersUrl} />);
    fireEvent.click(screen.getByRole("button", { name: "Share What Careers Really Pay" }));
    fireEvent.click(await screen.findByRole("menuitem", { name: "Copy link" }));
    expect(await screen.findByText("Link copied", { selector: "p:not(.sr-only)" })).toBeVisible();
    expect(document.querySelector("[aria-live='polite']")).toHaveTextContent("Link copied");
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(careersUrl);
  });

  it("shows the link when copying fails", async () => {
    mockClipboard(async () => {
      throw new Error("denied");
    });
    document.execCommand = vi.fn(() => false);
    render(<ShareButton title={careers.title} text={careersText} url={careersUrl} />);
    fireEvent.click(screen.getByRole("button", { name: "Share What Careers Really Pay" }));
    fireEvent.click(await screen.findByRole("menuitem", { name: "Copy link" }));
    expect(await screen.findByText(careersUrl)).toBeVisible();
    expect(screen.queryByText("Link copied")).toBeNull();
  });
});

describe("desktop share", () => {
  it("uses the fallback menu even when navigator.share exists", async () => {
    const share = vi.fn(async () => {});
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    render(<ShareButton title={careers.title} text={careersText} url={careersUrl} />);
    fireEvent.click(screen.getByRole("button", { name: "Share What Careers Really Pay" }));
    expect(await screen.findByRole("menu")).toBeVisible();
    expect(share).not.toHaveBeenCalled();
  });
});

describe("native share on a phone", () => {
  it("opens the device share sheet and shows no error if it is cancelled", async () => {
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
    const share = vi.fn(async () => {
      const error = new Error("cancelled");
      error.name = "AbortError";
      throw error;
    });
    Object.defineProperty(navigator, "share", { configurable: true, value: share });
    render(<ShareButton title={careers.title} text={careersText} url={careersUrl} />);
    fireEvent.click(screen.getByRole("button", { name: "Share What Careers Really Pay" }));
    await waitFor(() =>
      expect(share).toHaveBeenCalledWith({
        title: careers.title,
        text: careersText,
        url: careersUrl,
      }),
    );
    expect(screen.queryByRole("menu")).toBeNull();
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByText(/error/i)).toBeNull();
  });
});
