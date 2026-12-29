import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { APP_URL, LOGO_SRC, SHOW_FINANCIALS } from "@/config";
import { Picture } from "./Picture";

export const NAV = [
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/workshops", label: "Workshops" },
  { to: "/get-involved", label: "Get Involved" },
  { to: "/partner", label: "Partner With Us" },
  { to: "/contact", label: "Contact" },
] as const;

/** Kept in the footer. */
export const MORE_LINKS = [
  { to: "/partner", hash: "funders", label: "For Funders" },
  ...(SHOW_FINANCIALS ? [{ to: "/about", hash: "financials", label: "Financials" } as const] : []),
  { to: "/news", label: "News" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const opened = useRef(false);

  useEffect(() => {
    if (!open) {
      if (opened.current) toggleRef.current?.focus();
      return;
    }
    opened.current = true;
    const menu = menuRef.current;
    const toggle = toggleRef.current;
    const items = () =>
      [toggle, ...(menu ? [...menu.querySelectorAll<HTMLElement>("a, button")] : [])].filter(
        (item): item is HTMLElement =>
          item instanceof HTMLElement &&
          !item.hasAttribute("disabled") &&
          !item.closest("[hidden]"),
      );
    items()[1]?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = items();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const index = active ? focusable.indexOf(active) : -1;
      if (index === -1) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && index === 0) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && index === focusable.length - 1) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="band-dark sticky top-0 z-50 border-b border-gold/30">
      <a
        href="#main"
        className="btn btn-gold absolute left-3 top-3 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <Picture
            src={LOGO_SRC}
            widths={[80, 160, 240]}
            sizes="80px"
            alt="BGWYP logo: gold tree and open book above youth silhouettes, Building Generational Wealth Youth Program"
            width={80}
            height={80}
            className="h-20 w-20 shrink-0"
          />
          <span className="min-w-0 font-display text-sm font-semibold leading-tight text-gold sm:text-base">
            BGWYP
            <span className="hidden text-xs font-normal leading-tight text-ink-muted xl:block">
              Building Generational Wealth Youth Program
            </span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="whitespace-nowrap rounded-md px-1.5 py-2 text-sm text-ink-foreground hover:text-gold-light"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
          {APP_URL && (
            <a
              href={APP_URL}
              className="whitespace-nowrap rounded-md px-1.5 py-2 text-sm text-ink-foreground hover:text-gold-light"
            >
              Money App
            </a>
          )}
          <Link
            to="/get-involved"
            hash="updates"
            className="btn btn-gold ml-2 whitespace-nowrap text-sm"
          >
            Get updates
          </Link>
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="inline-grid h-11 w-11 place-items-center rounded-md text-gold xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav
        ref={menuRef}
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-gold/30 px-5 pb-6 xl:hidden"
      >
        <ul className="flex flex-col py-2">
          {NAV.map((n) => (
            <li key={n.to}>
              <Link
                to={n.to}
                onClick={() => setOpen(false)}
                className="block py-3 text-lg text-ink-foreground hover:text-gold-light"
                activeProps={{ className: "text-gold" }}
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
            </li>
          ))}
          {APP_URL && (
            <li>
              <a
                href={APP_URL}
                onClick={() => setOpen(false)}
                className="block py-3 text-lg text-ink-foreground hover:text-gold-light"
              >
                Money App
              </a>
            </li>
          )}
        </ul>
        <Link
          to="/get-involved"
          hash="updates"
          className="btn btn-gold w-full"
          onClick={() => setOpen(false)}
        >
          Get updates
        </Link>
      </nav>
    </header>
  );
}
