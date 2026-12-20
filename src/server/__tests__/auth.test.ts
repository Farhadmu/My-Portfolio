import { describe, it, expect } from "vitest";
import {
  buildAdminSessionCookie,
  createAdminSessionToken,
  parseCookieValue,
  SESSION_COOKIE_NAME,
  verifyAdminSessionToken,
} from "../auth.server";

describe("Admin Session Auth", () => {
  it("creates and verifies a valid HMAC-signed session token", async () => {
    const now = 1_700_000_000_000;
    const token = await createAdminSessionToken(now);
    expect(await verifyAdminSessionToken(token, now + 1000)).toBe(true);
  });

  it("rejects tampered or expired tokens", async () => {
    const now = 1_700_000_000_000;
    const token = await createAdminSessionToken(now);
    const tampered = token.slice(0, -1) + (token.endsWith("a") ? "b" : "a");

    expect(await verifyAdminSessionToken(tampered, now + 1000)).toBe(false);
    expect(await verifyAdminSessionToken(token, now + 1000 * 60 * 60 * 24)).toBe(false);
    expect(await verifyAdminSessionToken(undefined, now)).toBe(false);
  });

  it("builds HttpOnly SameSite=Lax cookies and parses them", () => {
    const cookie = buildAdminSessionCookie("abc.123.sig");
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("SameSite=Lax");

    const parsed = parseCookieValue(`other=1; ${SESSION_COOKIE_NAME}=abc.123.sig`, SESSION_COOKIE_NAME);
    expect(parsed).toBe("abc.123.sig");
  });
});
