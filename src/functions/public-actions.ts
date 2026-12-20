import { createServerFn } from "@tanstack/react-start";
import {
  contactMessageSchema,
  guestbookEntrySchema,
  adminPasscodeLoginSchema,
} from "@/lib/validation/schemas";
import { profile } from "@/data/portfolio";

async function getClientKey(): Promise<string> {
  try {
    const { getRequest } = await import("@tanstack/react-start/server");
    const req = getRequest();
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
    return ip;
  } catch {
    return "local";
  }
}

export const submitContactMessageFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => contactMessageSchema.parse(data))
  .handler(async ({ data }) => {
    const { checkRateLimit } = await import("../server/rate-limit.server");
    const { getServerSupabaseClient } = await import("../server/auth.server");

    const clientKey = `contact:${await getClientKey()}`;
    const limit = checkRateLimit(clientKey, 5, 10 * 60 * 1000);
    if (!limit.allowed) {
      throw new Error(
        `Too many contact requests. Please wait ${limit.retryAfterSeconds}s before trying again.`,
      );
    }

    const supabase = getServerSupabaseClient();
    let persistedTo: "supabase" | "client-fallback" = "client-fallback";

    if (supabase) {
      const { error } = await supabase.from("direct_messages").insert({
        name: data.name,
        email: data.email,
        topic: data.topic,
        message: data.message,
        read: false,
        replied: false,
      });
      if (error) {
        console.error("Server contact insert error:", error.message);
        throw new Error("Failed to save message. Please try again.");
      }
      persistedTo = "supabase";
    }

    const formspreeId = profile.formspreeId;
    if (formspreeId && formspreeId !== "YOUR_FORM_ID") {
      try {
        await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            topic: data.topic,
            message: data.message,
          }),
        });
      } catch (err) {
        console.warn("Formspree forward failed:", err);
      }
    }

    return { ok: true as const, persistedTo };
  });

export const submitGuestbookEntryFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => guestbookEntrySchema.parse(data))
  .handler(async ({ data }) => {
    const { checkRateLimit } = await import("../server/rate-limit.server");
    const { getServerSupabaseClient } = await import("../server/auth.server");

    const clientKey = `guestbook:${await getClientKey()}`;
    const limit = checkRateLimit(clientKey, 5, 15 * 60 * 1000);
    if (!limit.allowed) {
      throw new Error(
        `Rate limit reached. Please wait ${limit.retryAfterSeconds}s before posting again.`,
      );
    }

    const supabase = getServerSupabaseClient();
    let persistedTo: "supabase" | "client-fallback" = "client-fallback";

    if (supabase) {
      const { error } = await supabase.from("guestbook_entries").insert({
        name: data.name,
        role: data.role,
        message: data.message,
        avatar_color: data.avatarColor,
        approved: true,
      });
      if (error) {
        console.error("Server guestbook insert error:", error.message);
        throw new Error("Failed to save guestbook entry.");
      }
      persistedTo = "supabase";
    }

    return { ok: true as const, persistedTo };
  });

export const adminLoginFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => adminPasscodeLoginSchema.parse(data))
  .handler(async ({ data }) => {
    const { checkRateLimit } = await import("../server/rate-limit.server");
    const {
      buildAdminSessionCookie,
      createAdminSessionToken,
      verifyConfiguredAdminPasscode,
    } = await import("../server/auth.server");
    const { setResponseHeader } = await import("@tanstack/react-start/server");

    const clientKey = `admin-login:${await getClientKey()}`;
    const limit = checkRateLimit(clientKey, 5, 15 * 60 * 1000);
    if (!limit.allowed) {
      throw new Error(
        `Too many login attempts. Please wait ${limit.retryAfterSeconds}s before retrying.`,
      );
    }

    if (!verifyConfiguredAdminPasscode(data.passcode)) {
      throw new Error("Invalid passcode.");
    }

    const token = await createAdminSessionToken();
    setResponseHeader("Set-Cookie", buildAdminSessionCookie(token));
    return { authenticated: true as const };
  });

export const adminLogoutFn = createServerFn({ method: "POST" }).handler(async () => {
  const { buildClearAdminSessionCookie } = await import("../server/auth.server");
  const { setResponseHeader } = await import("@tanstack/react-start/server");
  setResponseHeader("Set-Cookie", buildClearAdminSessionCookie());
  return { authenticated: false as const };
});

export const checkAdminSessionFn = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const { getRequest } = await import("@tanstack/react-start/server");
    const { parseCookieValue, SESSION_COOKIE_NAME, verifyAdminSessionToken } = await import(
      "../server/auth.server"
    );
    const req = getRequest();
    const token = parseCookieValue(req.headers.get("cookie"), SESSION_COOKIE_NAME);
    const authenticated = await verifyAdminSessionToken(token);
    return { authenticated };
  } catch {
    return { authenticated: false };
  }
});
