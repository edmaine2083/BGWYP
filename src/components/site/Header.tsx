import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { LOGO_SRC, MATERIALS, SUPPORT_HREF } from "@/config";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/workshops", label: "Upcoming Workshops" },
  { to: "/get-involved", label: "Get Involved" },
  { to: "/surveys", label: "Surveys" },
  { to: "/safety", label: "Safety" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

/** Kept in the footer. Partner is also linked from Get Involved. */
export const MORE_LINKS = [{ to: "/partner", label: "Partner" }] as const;

function MaterialsMenu({
  layout,
  onNavigate,
}: {
  layout: "bar" | "panel";
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const openedAt = useRef(0);
  const bar = layout === "bar";

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (Date.now() - openedAt.current < 500) return;
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function show() {
    openedAt.current = Date.now();
    setOpen(true);
  }

  function toggle() {
    setOpen((value) => {
      const next = !value;
      if (next) openedAt.current = Date.now();
      return next;
    });
  }

  function pick() {
    setOpen(false);
    onNavigate?.();
  }

  return (
    <div
      ref={rootRef}
      className={bar ? "group relative" : undefined}
      onMouseEnter={bar ? show : undefined}
      onMouseLeave={bar ? () => setOpen(false) : undefined}
      onBlur={
        bar
          ? (event) => {
              const next = event.relatedTarget;
              if (!(next instanceof Node) || !rootRef.current?.contains(next)) setOpen(false);
            }
          : undefined
      }
    >
      <button
        type="button"
        className={
          bar
            ? "inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-sm text-ink-foreground hover:text-gold-light"
            : "flex w-full items-center justify-between py-3 text-left text-lg text-ink-foreground hover:text-gold-light"
        }
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        onClick={bar ? show : toggle}
      >
        Download our materials
        <ChevronDown aria-hidden className={open ? "size-4 rotate-180" : "size-4"} />
      </button>
      <div className={bar ? "absolute top-full right-0 z-50 min-w-56 pt-1" : undefined}>
        <ul
          id={menuId}
          hidden={bar ? undefined : !open}
          className={
            bar
              ? `rounded-md border border-gold/30 bg-ink py-2 shadow-card ${
                  open ? "block" : "hidden group-hover:block group-focus-within:block"
                }`
              : "pb-2 pl-3"
          }
        >
          {MATERIALS.map((file) => (
            <li key={file.href}>
              <a
                href={file.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={pick}
                className={
                  bar
                    ? "block px-4 py-2 text-sm text-ink-foreground hover:text-gold-light"
                    : "block py-2 text-base text-ink-muted hover:text-gold-light"
                }
              >
                {file.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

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
          <img
            src={LOGO_SRC}
            alt="BGWYP logo: gold tree and open book above youth silhouettes, Building Generational Wealth Youth Program"
            width={80}
            height={80}
            className="h-20 w-20 shrink-0"
          />
          <span className="truncate font-display text-sm font-semibold leading-tight text-gold sm:text-base">
            BGWYP
            <span className="hidden text-xs font-normal text-ink-muted sm:block">
              Building Generational Wealth Youth Program
            </span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="whitespace-nowrap rounded-md px-2.5 py-2 text-sm text-ink-foreground hover:text-gold-light"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
          <MaterialsMenu layout="bar" />
          <a href={SUPPORT_HREF} className="btn btn-gold ml-2 whitespace-nowrap text-sm">
            Get Notified
          </a>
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
          <li>
            <MaterialsMenu layout="panel" onNavigate={() => setOpen(false)} />
          </li>
        </ul>
        <a href={SUPPORT_HREF} className="btn btn-gold w-full" onClick={() => setOpen(false)}>
          Get Notified
        </a>
      </nav>
    </header>
  );
}
