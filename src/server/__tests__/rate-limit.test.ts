import { describe, it, expect, beforeEach } from "vitest";
import { checkRateLimit, resetRateLimitBuckets } from "../rate-limit.server";

describe("checkRateLimit", () => {
  beforeEach(() => {
    resetRateLimitBuckets();
  });

  it("allows requests up to maxRequests within window", () => {
    const t0 = 1_000_000;
    expect(checkRateLimit("ip:1", 3, 60_000, t0).allowed).toBe(true);
    expect(checkRateLimit("ip:1", 3, 60_000, t0 + 100).allowed).toBe(true);
    const third = checkRateLimit("ip:1", 3, 60_000, t0 + 200);
    expect(third.allowed).toBe(true);
    expect(third.remaining).toBe(0);

    const fourth = checkRateLimit("ip:1", 3, 60_000, t0 + 300);
    expect(fourth.allowed).toBe(false);
    expect(fourth.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("resets allowance after window expires", () => {
    const t0 = 1_000_000;
    checkRateLimit("ip:2", 1, 10_000, t0);
    expect(checkRateLimit("ip:2", 1, 10_000, t0 + 5_000).allowed).toBe(false);
    expect(checkRateLimit("ip:2", 1, 10_000, t0 + 10_001).allowed).toBe(true);
  });
});
