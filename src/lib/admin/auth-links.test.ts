import { describe, expect, it } from "vitest";
import { authLandingUrl } from "./auth-links";

describe("email-link destinations", () => {
  it("sends a legacy recovery link to the reset page without losing its fragment", () => {
    expect(authLandingUrl("https://namtap.com/admin/#type=recovery&access_token=test"))
      .toBe("https://namtap.com/reset-password/#type=recovery&access_token=test");
  });
  it("handles the auth site's homepage fallback", () => {
    expect(authLandingUrl("https://namtap.com/#type=recovery"))
      .toBe("https://namtap.com/reset-password/#type=recovery");
  });
  it("keeps invitation intent after auth removes the fragment", () => {
    expect(authLandingUrl("https://namtap.com/admin/#type=invite"))
      .toBe("https://namtap.com/admin/?flow=invite#type=invite");
  });
  it("does not redirect ordinary visits or loop on the reset page", () => {
    expect(authLandingUrl("https://namtap.com/admin/")).toBeNull();
    expect(authLandingUrl("https://namtap.com/reset-password/#type=recovery")).toBeNull();
  });
  it("supports a configured hosting subfolder", () => {
    expect(authLandingUrl("https://namtap.com/site/#type=recovery", "/site/"))
      .toBe("https://namtap.com/site/reset-password/#type=recovery");
  });
});