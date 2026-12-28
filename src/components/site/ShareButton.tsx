import { Share2 } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { canNativeShare, copyText, isAbortError, shareMenuHrefs } from "@/lib/share";

const MENU_ITEMS = [
  { key: "facebook", label: "Facebook" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "x", label: "X" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "email", label: "Email" },
  { key: "copy", label: "Copy link" },
] as const;

function placeMenu(menu: HTMLDivElement, button: HTMLButtonElement) {
  const pad = 8;
  const btn = button.getBoundingClientRect();
  menu.style.position = "fixed";
  menu.style.visibility = "hidden";
  menu.style.left = "0px";
  menu.style.top = "0px";
  const width = menu.offsetWidth;
  const height = menu.offsetHeight;
  let left = btn.left;
  let top = btn.bottom + 8;
  if (left + width > window.innerWidth - pad) left = window.innerWidth - pad - width;
  if (left < pad) left = pad;
  if (top + height > window.innerHeight - pad) top = btn.top - 8 - height;
  if (top < pad) top = pad;
  menu.style.left = `${left}px`;
  menu.style.top = `${top}px`;
  menu.style.visibility = "visible";
}

export function ShareButton({ title, text, url }: { title: string; text: string; url: string }) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [live, setLive] = useState("");
  const [nativeShare, setNativeShare] = useState(false);
  const hrefs = shareMenuHrefs(title, text, url);

  useEffect(() => {
    function update() {
      setNativeShare(canNativeShare());
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  function closeMenu(returnFocus: boolean) {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }

  async function onShareClick() {
    setCopied(false);
    setCopyFailed(false);
    setLive("");
    if (canNativeShare()) {
      try {
        await navigator.share({ title, text, url });
      } catch (error) {
        if (isAbortError(error)) return;
      }
      return;
    }
    setOpen((wasOpen) => !wasOpen);
  }

  async function onCopy() {
    const ok = await copyText(url);
    if (ok) {
      setCopied(true);
      setCopyFailed(false);
      setLive("Link copied");
      closeMenu(true);
      return;
    }
    setCopied(false);
    setCopyFailed(true);
    setLive("");
    closeMenu(true);
  }

  useLayoutEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const button = buttonRef.current;
    if (!menu || !button) return;
    placeMenu(menu, button);
    itemRefs.current[0]?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      closeMenu(true);
    }
    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      }
    }
    function onReposition() {
      const menu = menuRef.current;
      const button = buttonRef.current;
      if (menu && button) placeMenu(menu, button);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [open]);

  function onMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    const items = itemRefs.current.filter((item): item is HTMLElement => item !== null);
    if (items.length === 0) return;
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(index + 1 + items.length) % items.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(index - 1 + items.length) % items.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1]?.focus();
    } else if (event.key === "Tab") {
      closeMenu(false);
    }
  }

  const itemClass =
    "flex min-h-11 w-full items-center rounded-md px-3 text-left text-foreground hover:bg-paper focus:bg-paper";

  const menu =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="menu"
            aria-label={`Share ${title}`}
            className="z-40 max-w-[min(18rem,calc(100vw-1rem))] min-w-48 rounded-xl border bg-card p-1 shadow-card"
            onKeyDown={onMenuKey}
          >
            {MENU_ITEMS.map((item, index) => {
              if (item.key === "copy") {
                return (
                  <button
                    key={item.key}
                    ref={(node) => {
                      itemRefs.current[index] = node;
                    }}
                    type="button"
                    role="menuitem"
                    className={itemClass}
                    onClick={() => {
                      void onCopy();
                    }}
                  >
                    {item.label}
                  </button>
                );
              }
              const href = hrefs[item.key];
              const external = item.key !== "email";
              return (
                <a
                  key={item.key}
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  role="menuitem"
                  href={href}
                  className={itemClass}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.label}
                </a>
              );
            })}
          </div>,
          document.body,
        )
      : null;

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        className="btn btn-outline-deep"
        aria-label={`Share ${title}`}
        aria-haspopup={nativeShare ? undefined : "menu"}
        aria-expanded={nativeShare ? undefined : open}
        aria-controls={nativeShare ? undefined : menuId}
        onClick={() => {
          void onShareClick();
        }}
      >
        <Share2 className="h-5 w-5" aria-hidden />
        Share
      </button>
      {menu}
      {copied ? <p className="mt-2 text-sm font-semibold text-gold-deep">Link copied</p> : null}
      {copyFailed ? (
        <p className="mt-2 break-all text-sm">
          Copy this link: <span className="select-all font-semibold">{url}</span>
        </p>
      ) : null}
      <p className="sr-only" aria-live="polite">
        {live}
      </p>
    </div>
  );
}
