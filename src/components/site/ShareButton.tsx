import { Share2 } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

const MENU_ITEMS = ["Facebook", "LinkedIn", "X", "WhatsApp", "Email", "Copy link"] as const;

function isPhoneOrTablet() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(hover: none)").matches ||
    window.matchMedia("(max-width: 767px)").matches
  );
}

function canNativeShare() {
  return (
    typeof navigator !== "undefined" && typeof navigator.share === "function" && isPhoneOrTablet()
  );
}

function shareLinks(title: string, text: string, url: string) {
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(text);
  const encodedTitle = encodeURIComponent(title);
  const encodedTextAndUrl = encodeURIComponent(`${text} ${url}`);
  return {
    Facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    LinkedIn: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    X: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    WhatsApp: `https://wa.me/?text=${encodedTextAndUrl}`,
    Email: `mailto:?subject=${encodedTitle}&body=${encodedTextAndUrl}`,
  };
}

export function ShareButton({ title, text, url }: { title: string; text: string; url: string }) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [menuBox, setMenuBox] = useState({ top: 0, left: 0 });

  const links = shareLinks(title, text, url);

  function closeMenu() {
    setOpen(false);
    setCopied(false);
    setCopyFailed(false);
    buttonRef.current?.focus();
  }

  async function onShareClick() {
    if (canNativeShare()) {
      try {
        await navigator.share({ title, text, url });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        if (error instanceof Error && error.name === "AbortError") return;
        setOpen(true);
      }
      return;
    }
    setOpen((value) => !value);
  }

  async function copyLink() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  }

  useLayoutEffect(() => {
    if (!open || !buttonRef.current || !menuRef.current) return;
    const button = buttonRef.current.getBoundingClientRect();
    const menu = menuRef.current.getBoundingClientRect();
    const gap = 8;
    const pad = 8;
    let top = button.bottom + gap;
    if (top + menu.height > window.innerHeight - pad) {
      top = Math.max(pad, button.top - menu.height - gap);
    }
    let left = button.left;
    if (left + menu.width > window.innerWidth - pad) {
      left = window.innerWidth - menu.width - pad;
    }
    left = Math.max(pad, left);
    setMenuBox({ top, left });
  }, [open, copyFailed]);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const items = () =>
      [...(menu?.querySelectorAll<HTMLElement>("[role='menuitem']") ?? [])].filter(Boolean);
    items()[0]?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      const list = items();
      if (list.length === 0) return;
      const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const index = active ? list.indexOf(active) : -1;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        list[(index + 1) % list.length]?.focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        list[(index - 1 + list.length) % list.length]?.focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        list[0]?.focus();
      } else if (event.key === "End") {
        event.preventDefault();
        list[list.length - 1]?.focus();
      } else if (event.key === "Tab") {
        closeMenu();
      }
    }

    function onPointer(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      closeMenu();
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        className="btn btn-outline-deep"
        aria-label={`Share ${title}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
          void onShareClick();
        }}
      >
        <Share2 className="h-5 w-5" aria-hidden />
        Share
      </button>
      {open ? (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={`Share ${title}`}
          className="fixed z-50 min-w-48 rounded-xl border bg-card p-1 shadow-card"
          style={{ top: menuBox.top, left: menuBox.left }}
        >
          {MENU_ITEMS.map((item) =>
            item === "Copy link" ? (
              <button
                key={item}
                type="button"
                role="menuitem"
                className="flex min-h-11 w-full items-center rounded-lg px-3 text-left font-semibold text-foreground hover:bg-paper"
                onClick={() => {
                  void copyLink();
                }}
              >
                {copied ? "Link copied" : "Copy link"}
              </button>
            ) : (
              <a
                key={item}
                role="menuitem"
                href={links[item]}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center rounded-lg px-3 font-semibold text-foreground hover:bg-paper"
              >
                {item}
              </a>
            ),
          )}
          {copyFailed ? (
            <label className="block px-3 py-2 text-sm">
              Copy this link
              <input
                className="mt-1 w-full rounded-lg border border-input bg-background px-2 py-2"
                readOnly
                value={url}
                onFocus={(event) => event.currentTarget.select()}
              />
            </label>
          ) : null}
        </div>
      ) : null}
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
