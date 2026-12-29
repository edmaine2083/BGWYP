import { describe, expect, it } from "vitest";
import { DONATIONS_ENABLED, SHOW_DONATE, SUPPORT_HREF } from "@/config";

describe("donate flag", () => {
  it("support buttons skip the donate page while it is hidden", () => {
    expect(SHOW_DONATE).toBe(false);
    expect(DONATIONS_ENABLED).toBe(false);
    expect(SUPPORT_HREF).toBe("/get-involved#updates");
  });
});
