import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  contactMessageSchema,
  guestbookEntrySchema,
  adminPasscodeLoginSchema,
} from "@/lib/validation/schemas";
import { profile } from "@/data/portfolio";

const messageIdSchema = z.object({ id: z.string().min(1).max(200) });

async function requireAdminSession(): Promise<boolean> {
  try {
    const { getRequest } = await import("@tanstack/react-start/server");
    const { parseCookieValue, SESSION_COOKIE_NAME, verifyAdminSessionToken } = await import(
      "../server/auth.server"
    );
    const req = getRequest();
    const token = parseCookieValue(req.headers.get("cookie"), SESSION_COOKIE_NAME);
    return await verifyAdminSessionToken(token);
  } catch {
    return false;
  }
}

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
    let persistedTo: "supabase" | "server" = "server";
    let savedId = "";

    if (supabase) {
      const { data: inserted, error } = await supabase
        .from("direct_messages")
        .insert({
          name: data.name,
          email: data.email,
          topic: data.topic,
          message: data.message,
          read: false,
          replied: false,
        })
        .select("id")
        .single();
      if (error) {
        console.error("Server contact insert error:", error.message);
        throw new Error("Failed to save message. Please try again.");
      }
      persistedTo = "supabase";
      savedId = String(inserted?.id || "");
    } else {
      const { addServerMessage } = await import("../server/messages.server");
      const saved = await addServerMessage({
        name: data.name,
        email: data.email,
        topic: data.topic,
        message: data.message,
      });
      savedId = saved.id;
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

    return { ok: true as const, persistedTo, savedId };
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
  const authenticated = await requireAdminSession();
  return { authenticated };
});

export const getAdminMessagesFn = createServerFn({ method: "GET" }).handler(async () => {
  const ok = await requireAdminSession();
  if (!ok) {
    throw new Error("Unauthorized");
  }

  const { getServerSupabaseClient } = await import("../server/auth.server");
  const supabase = getServerSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("direct_messages")
      .select("id, name, email, topic, message, read, replied, created_at")
      .order("created_at", { ascending: false });

    if (!error && Array.isArray(data)) {
      return data.map((row) => ({
        id: String(row.id),
        name: String(row.name ?? ""),
        email: String(row.email ?? ""),
        topic: String(row.topic ?? "General Inquiry"),
        message: String(row.message ?? ""),
        read: Boolean(row.read),
        replied: Boolean(row.replied),
        createdAt: String(row.created_at ?? new Date().toISOString()),
      }));
    }
  }

  const { listServerMessages } = await import("../server/messages.server");
  return listServerMessages();
});

export const markAdminMessageReadFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => messageIdSchema.parse(data))
  .handler(async ({ data }) => {
    const ok = await requireAdminSession();
    if (!ok) throw new Error("Unauthorized");

    const { getServerSupabaseClient } = await import("../server/auth.server");
    const supabase = getServerSupabaseClient();
    if (supabase) {
      await supabase.from("direct_messages").update({ read: true }).eq("id", data.id);
      return { ok: true as const };
    }

    const { markServerMessageRead } = await import("../server/messages.server");
    await markServerMessageRead(data.id);
    return { ok: true as const };
  });

export const markAdminMessageRepliedFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => messageIdSchema.parse(data))
  .handler(async ({ data }) => {
    const ok = await requireAdminSession();
    if (!ok) throw new Error("Unauthorized");

    const { getServerSupabaseClient } = await import("../server/auth.server");
    const supabase = getServerSupabaseClient();
    if (supabase) {
      await supabase.from("direct_messages").update({ read: true, replied: true }).eq("id", data.id);
      return { ok: true as const };
    }

    const { markServerMessageReplied } = await import("../server/messages.server");
    await markServerMessageReplied(data.id);
    return { ok: true as const };
  });

export const deleteAdminMessageFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => messageIdSchema.parse(data))
  .handler(async ({ data }) => {
    const ok = await requireAdminSession();
    if (!ok) throw new Error("Unauthorized");

    const { getServerSupabaseClient } = await import("../server/auth.server");
    const supabase = getServerSupabaseClient();
    if (supabase) {
      await supabase.from("direct_messages").delete().eq("id", data.id);
      return { ok: true as const };
    }

    const { deleteServerMessage } = await import("../server/messages.server");
    await deleteServerMessage(data.id);
    return { ok: true as const };
  });

export const recordPortfolioVisitFn = createServerFn({ method: "POST" }).handler(async () => {
  const { recordPortfolioVisit } = await import("../server/visits.server");
  return recordPortfolioVisit();
});

export const getPortfolioVisitStatsFn = createServerFn({ method: "GET" }).handler(async () => {
  const { getPortfolioVisitStats } = await import("../server/visits.server");
  return getPortfolioVisitStats();
});
