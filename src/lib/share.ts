/** Share helpers for the workshop cards. */

export function isAbortError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    (error as { name: unknown }).name === "AbortError"
  );
}

/** Phones and tablets: coarse pointer, no hover, or a viewport at most 767px wide. */
export function isPhoneOrTablet(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(hover: none)").matches ||
    window.matchMedia("(max-width: 767px)").matches
  );
}

export function canNativeShare(): boolean {
  return (
    isPhoneOrTablet() &&
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function"
  );
}

export function shareMenuHrefs(title: string, text: string, url: string) {
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(text);
  const encodedTitle = encodeURIComponent(title);
  const textAndUrl = encodeURIComponent(`${text} ${url}`);
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    x: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${textAndUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${textAndUrl}`,
  } as const;
}

export function workshopShareUrl(anchor: string, siteUrl: string): string {
  return `${siteUrl}/workshops#${anchor}`;
}

export function workshopShareText(title: string, date: string, ages: string, time: string): string {
  return `Free workshop for Baltimore teens ages ${ages}: ${title}. ${date}, ${time}.`;
}

export async function copyText(value: string): Promise<boolean> {
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall through to the older copy path, then to showing the link.
  }
  try {
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.left = "-9999px";
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    return ok;
  } catch {
    return false;
  }
}
