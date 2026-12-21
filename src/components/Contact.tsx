import { useState, type FormEvent } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Check,
  Copy,
  Loader2,
  User,
  MessageSquare,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { profile } from "@/data/portfolio";
import { track } from "./analytics";
import { sendDirectMessage } from "@/lib/supabase";
import { submitContactMessageFn } from "@/functions/public-actions";
import { contactMessageSchema } from "@/lib/validation/schemas";
import { sound } from "@/lib/sound";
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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const copy = async (value: string, key: string) => {
    try {
      sound.click();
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
      name: name.trim() || "Visitor",
      email: email.trim(),
      topic: selectedIntent,
      message: message.trim(),
      gotcha: (fd.get("_gotcha") as string) || "",
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || "Please check your form inputs.");
      return;
    }

    setStatus("sending");
    sound.click();
    try {
      const result = await submitContactMessageFn({ data: parsed.data });

      // Mirror locally for instant offline/dev feedback alongside server persistence
      await sendDirectMessage({
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
        topic: parsed.data.topic,
      }).catch(() => {});

      setStatus("sent");
      sound.success();
      track("contact_form_submit", { method: result.persistedTo });
      toast.success("Message sent! Delivered directly to Farhad's Admin Dashboard.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus("error");
      toast.error(err instanceof Error ? err.message : "Could not transmit message.");
    } finally {
      setTimeout(() => setStatus("idle"), 4500);
    }
  };

  const channels = [
    {
      key: "email",
      label: "Primary Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
      copyable: true,
    },
    {
      key: "phone",
      label: "Phone / WhatsApp",
      value: profile.phone,
      href: profile.whatsapp,
      Icon: Phone,
      copyable: true,
    },
    {
      key: "location",
      label: "Location & Timezone",
      value: `${profile.location} (UTC+6)`,
      href: undefined,
      Icon: MapPin,
      copyable: false,
    },
  ];

  return (
    <section id="contact" className="bg-ice-grid relative overflow-hidden py-24 sm:py-32">
      <div className="absolute top-0 inset-x-0">
        <SectionDivider tone="light" />
      </div>

      {/* Subtle ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 size-[520px] rounded-full bg-fuchsia-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <SectionEyebrow index="10" label="Direct Engineering Pipeline" tone="light" />
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Let&apos;s Build <span className="text-brand-gradient">Something Great</span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Available for full-time Software Engineering roles, contract builds, and technical
            collaboration.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-[0.88fr_1.12fr]">
          {/* Left: Premium Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between space-y-4"
          >
            {/* Availability Spotlight Card */}
            <div className="relative overflow-hidden rounded-3xl border border-emerald-500/35 bg-gradient-to-br from-emerald-500/15 via-white/95 to-purple-50/80 dark:from-emerald-500/15 dark:via-[#140c26]/95 dark:to-[#1d1035]/95 p-6 shadow-xl backdrop-blur-xl">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-emerald-400/20 blur-2xl"
              />
              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>Open for SWE Roles &amp; Contracts</span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-muted-foreground">
                  <Clock className="size-3 text-emerald-500" /> &lt; 4h reply
                </span>
              </div>

              <h3 className="mt-4 text-lg font-extrabold text-foreground">
                Ready for Remote &amp; Product-Focused Teams
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Experienced in asynchronous engineering workflows, clean TypeScript/Next.js systems,
                and fast iteration cycles across global timezones.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 dark:border-white/15 bg-white/80 dark:bg-white/10 px-3.5 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-fuchsia-400"
                >
                  <Mail className="size-3.5 text-fuchsia-500" />
                  <span>Email Directly</span>
                  <ArrowUpRight className="size-3" />
                </a>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 transition-colors hover:bg-emerald-500/20"
                >
                  <Phone className="size-3.5" />
                  <span>WhatsApp Chat</span>
                  <ArrowUpRight className="size-3" />
                </a>
              </div>
            </div>

            {/* Contact Channel Cards */}
            <div className="space-y-3">
              {channels.map((item) => {
                const Icon = item.Icon;
                return (
                  <div
                    key={item.key}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-purple-200/80 dark:border-white/10 bg-white/95 dark:bg-[#140c26]/90 p-4 shadow-md backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-fuchsia-400/50 hover:shadow-lg"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-600/15 via-fuchsia-500/15 to-amber-500/15 border border-purple-200/60 dark:border-white/10 text-primary">
                        <Icon className="size-4.5" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          {item.label}
                        </div>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                            className="block truncate text-sm font-bold text-foreground hover:text-fuchsia-500 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <div className="truncate text-sm font-bold text-foreground">
                            {item.value}
                          </div>
                        )}
                      </div>
                    </div>

                    {item.copyable && (
                      <button
                        type="button"
                        onClick={() => copy(item.value, item.key)}
                        aria-label={`Copy ${item.label}`}
                        className="shrink-0 rounded-xl border border-purple-200/80 dark:border-white/10 bg-purple-50/70 dark:bg-white/5 p-2.5 text-muted-foreground transition-colors hover:border-fuchsia-400/60 hover:text-foreground"
                      >
                        {copied === item.key ? (
                          <Check className="size-4 text-emerald-500" />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Premium Direct-to-Admin Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            onSubmit={onSubmit}
            className="relative overflow-hidden rounded-3xl border border-purple-200/80 dark:border-white/15 bg-white/95 dark:bg-gradient-to-br dark:from-[#160d2c] dark:via-[#120922] dark:to-[#1a0f33] p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-5"
          >
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400"
            />
            <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

            {/* Form Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 dark:border-white/10 pb-4">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-extrabold text-foreground">
                  <Sparkles className="size-4 text-fuchsia-500" />
                  Send a Direct Message
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Delivered straight to Farhad&apos;s Admin Dashboard inbox.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="size-3" />
                Live Sync
              </span>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                Inquiry Topic
              </label>
              <div className="flex flex-wrap gap-2">
                {intentPills.map((intent) => (
                  <button
                    key={intent}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setSelectedIntent(intent);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      selectedIntent === intent
                        ? "btn-brand-gradient shadow-md shadow-fuchsia-500/25"
                        : "border border-purple-200/70 dark:border-white/10 bg-purple-50/60 dark:bg-white/5 text-muted-foreground hover:border-fuchsia-400/50 hover:text-foreground"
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
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-purple-50/40 dark:bg-white/5 pl-10 pr-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 focus:outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold text-foreground mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-purple-50/40 dark:bg-white/5 pl-10 pr-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 focus:outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="contact-message" className="block text-xs font-bold text-foreground">
                  Message Brief *
                </label>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {message.length} chars
                </span>
              </div>
              <div className="relative">
                <MessageSquare className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-muted-foreground" />
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project scope, or architecture challenge..."
                  className="w-full rounded-xl border border-purple-200/80 dark:border-white/15 bg-purple-50/40 dark:bg-white/5 pl-10 pr-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 focus:outline-none resize-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-brand-gradient w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold shadow-lg shadow-fuchsia-500/25 transition-transform hover:scale-[1.01] disabled:opacity-60 disabled:hover:scale-100"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Sending to Admin Dashboard...</span>
                </>
              ) : status === "sent" ? (
                <>
                  <Check className="size-4" />
                  <span>Delivered to Admin Dashboard!</span>
                </>
              ) : (
                <>
                  <Send className="size-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
