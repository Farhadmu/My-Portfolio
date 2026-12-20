import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send, Check, Copy, Loader2 } from "lucide-react";
import { profile } from "@/data/portfolio";
import { track } from "./analytics";
import { sendDirectMessage } from "@/lib/supabase";
import { submitContactMessageFn } from "@/functions/public-actions";
import { contactMessageSchema } from "@/lib/validation/schemas";
import { toast } from "sonner";
import { SectionDivider, SectionEyebrow } from "./Section";

const intentPills = [
  "Software Engineering Role",
  "Full-Stack Contract",
  "Architecture Review",
  "General Inquiry",
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState<string | null>(null);
  const [selectedIntent, setSelectedIntent] = useState<string>("Software Engineering Role");
  const [message, setMessage] = useState<string>("");

  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const parsed = contactMessageSchema.safeParse({
      name: (fd.get("name") as string)?.trim() || "Visitor",
      email: (fd.get("email") as string)?.trim() || "",
      topic: selectedIntent,
      message: message.trim(),
      gotcha: (fd.get("_gotcha") as string) || "",
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || "Please check your form inputs.");
      return;
    }

    setStatus("sending");
    try {
      const result = await submitContactMessageFn({ data: parsed.data });

      if (result.persistedTo === "client-fallback") {
        await sendDirectMessage({
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          topic: parsed.data.topic,
        });
      }

      setStatus("sent");
      track("contact_form_submit", { method: result.persistedTo });
      toast.success("Message dispatched! Delivered directly to Farhad's dashboard.");
      form.reset();
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus("error");
      toast.error(err instanceof Error ? err.message : "Could not transmit message.");
    } finally {
      setTimeout(() => setStatus("idle"), 4500);
    }
  };

  return (
    <section id="contact" className="bg-ice-grid relative py-24 sm:py-32">
      <div className="absolute top-0 inset-x-0">
        <SectionDivider tone="light" />
      </div>
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow index="10" label="Direct Engineering Pipeline" tone="light" />
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Let&apos;s Build <span className="text-brand-gradient">Something Great</span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Available for full-time Software Engineering roles, contract builds, and technical collaboration.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: Direct Channels */}
          <div className="space-y-4">
            <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-white to-white dark:from-emerald-500/15 dark:via-[#140c26] dark:to-[#140c26] p-6 shadow-md">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Open for SWE Roles &amp; Contracts</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Based in Bangladesh (UTC+6), experienced in remote asynchronous engineering workflows. Typical response time: &lt; 4 hours.
              </p>
            </div>

            {[
              { key: "email", label: "Primary Email", value: profile.email, Icon: Mail },
              { key: "phone", label: "Phone / WhatsApp", value: profile.phone, Icon: Phone },
              { key: "location", label: "Location", value: profile.location, Icon: MapPin },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.key}
                  className="flex items-center justify-between rounded-2xl border border-purple-100 dark:border-white/10 bg-white/95 dark:bg-[#140c26]/90 p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-purple-100 dark:bg-purple-500/20 text-primary">
                      <Icon className="size-4" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold text-muted-foreground">{item.label}</div>
                      <div className="text-sm font-bold text-foreground">{item.value}</div>
                    </div>
                  </div>
                  {item.key !== "location" && (
                    <button
                      type="button"
                      onClick={() => copy(item.value, item.key)}
                      aria-label={`Copy ${item.label}`}
                      className="rounded-lg border border-purple-100 dark:border-white/10 p-2 text-muted-foreground hover:text-foreground"
                    >
                      {copied === item.key ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Validated Contact Form */}
          <form
            onSubmit={onSubmit}
            className="relative overflow-hidden rounded-3xl border border-purple-100 dark:border-white/10 bg-white/95 dark:bg-[#140c26]/95 p-6 sm:p-8 shadow-xl space-y-5"
          >
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400"
            />
            <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

            <div>
              <label className="block text-xs font-bold text-foreground mb-2">Inquiry Topic</label>
              <div className="flex flex-wrap gap-2">
                {intentPills.map((intent) => (
                  <button
                    key={intent}
                    type="button"
                    onClick={() => setSelectedIntent(intent)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      selectedIntent === intent
                        ? "btn-brand-gradient"
                        : "bg-purple-50 dark:bg-white/5 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {intent}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold text-foreground mb-1.5">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl border border-purple-100 dark:border-white/15 bg-purple-50/40 dark:bg-white/5 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold text-foreground mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-purple-100 dark:border-white/15 bg-purple-50/40 dark:bg-white/5 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold text-foreground mb-1.5">
                Message Brief *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project scope, or architecture challenge..."
                className="w-full rounded-xl border border-purple-100 dark:border-white/15 bg-purple-50/40 dark:bg-white/5 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-brand-gradient w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : status === "sent" ? (
                <>
                  <Check className="size-4" />
                  <span>Message Dispatched</span>
                </>
              ) : (
                <>
                  <Send className="size-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
