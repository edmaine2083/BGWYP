export const money = (amount: number) => `$${amount.toLocaleString("en-US")}`;

export const share = (part: number, whole: number) => (whole > 0 ? (part / whole) * 100 : 0);

/** "2026-12-26" becomes "Dec 26, 2026". */
export const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
