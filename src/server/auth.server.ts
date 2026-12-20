import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SESSION_COOKIE_NAME = "farhad_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getEnv(name: string): string {
  if (typeof process !== "undefined" && process.env) {
    return process.env[name] ?? "";
  }
  return "";
}

export function getServerSupabaseClient(): SupabaseClient | null {
  const url = getEnv("VITE_SUPABASE_URL") || getEnv("SUPABASE_URL");
  const serviceKey = getEnv("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey || !url.startsWith("http")) {
    return null;
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function getSessionSecret(): string {
  return (
    getEnv("ADMIN_SESSION_SECRET") ||
    getEnv("SUPABASE_SERVICE_ROLE_KEY") ||
    "dev-only-insecure-fallback-secret-change-in-prod"
  );
}

async function signPayload(payload: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

export async function createAdminSessionToken(now = Date.now()): Promise<string> {
  const expiresAt = now + SESSION_TTL_MS;
  const payload = `admin.${expiresAt}`;
  const sig = await signPayload(payload, getSessionSecret());
  return `${payload}.${sig}`;
}

export async function verifyAdminSessionToken(
  token: string | undefined | null,
  now = Date.now(),
): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expStr, sig] = parts;
  if (role !== "admin" || !expStr || !sig) return false;

  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < now) return false;

  const expectedSig = await signPayload(`${role}.${expStr}`, getSessionSecret());
  return timingSafeEqual(sig, expectedSig);
}

export function parseCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const k = pair.slice(0, idx).trim();
    if (k === name) {
      return decodeURIComponent(pair.slice(idx + 1).trim());
    }
  }
  return null;
}

export function buildAdminSessionCookie(token: string, maxAgeSeconds = 60 * 60 * 12): string {
  const isProd = getEnv("NODE_ENV") === "production";
  const secure = isProd ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}${secure}`;
}

export function buildClearAdminSessionCookie(): string {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function verifyConfiguredAdminPasscode(passcode: string): boolean {
  const configured = getEnv("ADMIN_PASSCODE") || "farhad2026";
  return timingSafeEqual(passcode, configured);
}

export { SESSION_COOKIE_NAME };
