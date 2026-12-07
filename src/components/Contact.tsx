import { useState, type FormEvent } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Check,
  Copy,
  Loader2,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import { Magnetic } from "./Magnetic";
import { GithubIcon, LinkedinIcon, FacebookIcon, WhatsappIcon } from "./BrandIcons";
import { track } from "./analytics";
import { sendDirectMessage } from "@/lib/supabase";
import { toast } from "sonner";
import { sound } from "@/lib/sound";

const socials = [
  { href: profile.github, label: "GitHub", Icon: GithubIcon },
  { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: profile.whatsapp, label: "WhatsApp", Icon: WhatsappIcon },
  { href: profile.facebook, label: "Facebook", Icon: FacebookIcon },
];

const topicPills = [
  "Internship / Junior SWE Role",
  "Web Project Collaboration",
  "Hackathon & Problem Solving",
  "General Inquiry",
];

const FORMSPREE_READY = profile.formspreeId && profile.formspreeId !== "YOUR_FORM_ID";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>("Internship / Junior SWE Role");
  const [message, setMessage] = useState<string>("");

  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      sound.click();
      setCopied(key);
      toast.success(`Copied ${key} to clipboard!`);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
    } catch {
      // clipboard API unavailable
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot
    if (fd.get("_gotcha")) return;

    const senderName = (fd.get("name") as string)?.trim() || "Visitor";
    const senderEmail = (fd.get("email") as string)?.trim() || "";
    const brief = message.trim();

    if (!senderEmail || !brief) {
      toast.error("Please provide both your email address and message.");
      return;
    }

    setStatus("sending");
    sound.click();

    try {
      // 1. Save directly into message storage (works local + remote)
      await sendDirectMessage({
        name: senderName,
        email: senderEmail,
        message: brief,
        topic: selectedTopic,
      });

      // 2. Dispatch to Formspree if configured
      if (FORMSPREE_READY) {
        try {
          await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: fd,
          });
        } catch (err) {
          console.warn("Formspree notification notice:", err);
        }
      }

      setStatus("sent");
      sound.success();
      track("contact_form_submit", { method: "direct" });
      toast.success("Thank you! Your message has been sent directly to Farhad.");
      form.reset();
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus("error");
      toast.error("Could not send message. Please reach out directly via email.");
    } finally {
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <Section id="contact">
      <SectionHeading
        number="09"
        eyebrow="Direct Connection"
        title="Let's connect & collaborate."
        desc="Whether you're looking for an enthusiastic frontend/full-stack engineer, have a project in mind, or just want to say hi, my inbox is always open."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr] items-start">
        {/* Left Column: Direct Info & Channels */}
        <Reveal className="space-y-4">
          {/* Availability Card */}
          <div className="rounded-3xl border border-border/80 bg-card/60 p-6 backdrop-blur-sm space-y-3">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="mono text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                Current Status
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-foreground">
              Open to Software Engineering Roles &amp; Projects
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Based in Comilla, Bangladesh (UTC+6). Actively interested in full-stack web developer
              internships, junior roles, competitive hackathons, and open-source collaborations.
            </p>
          </div>

          {/* Contact Methods */}
          {[
            {
              Icon: Mail,
              label: "Email Address",
              value: profile.email,
              href: `mailto:${profile.email}`,
              copyKey: "email",
            },
            {
              Icon: Phone,
              label: "Phone / WhatsApp",
              value: profile.phone,
              href: profile.whatsapp,
              copyKey: "phone",
            },
            {
              Icon: MapPin,
              label: "Location",
              value: profile.location,
            },
          ].map(({ Icon: I, label, value, href, copyKey }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card/60 p-4 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-card/90"
            >
              <a
                href={href}
                className={`flex min-w-0 flex-1 items-center gap-3.5 ${
                  href ? "" : "pointer-events-none"
                }`}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-secondary text-primary">
                  <I className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="mono text-[10px] uppercase font-bold text-muted-foreground">
                    {label}
                  </p>
                  <p className="truncate text-xs sm:text-sm font-semibold text-foreground mt-0.5">
                    {value}
                  </p>
                </div>
              </a>

              {copyKey && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    copy(value, copyKey);
                  }}
                  aria-label={`Copy ${label.toLowerCase()}`}
                  className="mono grid shrink-0 size-8 place-items-center rounded-lg border border-border bg-secondary/50 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {copied === copyKey ? (
                    <Check className="size-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </button>
              )}
            </div>
          ))}

          {/* Social Profiles */}
          <div className="rounded-2xl border border-border/70 bg-card/60 p-5 backdrop-blur-sm">
            <p className="mono mb-3 text-[10px] uppercase tracking-wider font-bold text-muted-foreground">
              Social Profiles &amp; Repositories
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socials.map(({ href, label, Icon: I }) => (
                <Magnetic key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-secondary/40 px-3.5 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary/50 hover:bg-secondary hover:text-primary"
                  >
                    <I className="size-3.5" />
                    <span>{label}</span>
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right Column: Approachable Contact Form */}
        <Reveal delay={0.08}>
          <div className="rounded-3xl border border-border/80 bg-card/70 p-6 sm:p-8 backdrop-blur-sm shadow-xl">
            <h3 className="text-xl font-bold text-foreground sm:text-2xl mb-1">
              Send a Direct Message
            </h3>
            <p className="text-xs text-muted-foreground mb-5">
              Fill in your details below and it will be delivered directly to Farhad.
            </p>

            <form onSubmit={onSubmit} className="space-y-4">
              {/* Honeypot anti-spam */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              {/* Topic Selector */}
              <div>
                <label className="mono block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                  Topic of Discussion
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {topicPills.map((topic) => {
                    const isSelected = selectedTopic === topic;
                    return (
                      <button
                        type="button"
                        key={topic}
                        onClick={() => {
                          sound.click();
                          setSelectedTopic(topic);
                        }}
                        className={`mono text-[11px] rounded-lg px-2.5 py-1 font-semibold transition-all ${
                          isSelected
                            ? "bg-primary text-primary-foreground shadow-xs"
                            : "border border-border/70 bg-secondary/40 text-muted-foreground hover:border-border hover:text-foreground"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="mono block text-[11px] font-bold text-muted-foreground mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Alex Rahman"
                    className="w-full rounded-xl border border-border/80 bg-secondary/40 px-3.5 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="mono block text-[11px] font-bold text-muted-foreground mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-border/80 bg-secondary/40 px-3.5 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="mono block text-[11px] font-bold text-muted-foreground mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me a bit about what you're building or what you'd like to talk about..."
                  className="w-full rounded-xl border border-border/80 bg-secondary/40 px-3.5 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary leading-relaxed"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-xs sm:text-sm font-bold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:scale-[1.01] active:scale-95 disabled:opacity-50"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Sending message...
                  </>
                ) : status === "sent" ? (
                  <>
                    <Check className="size-4" /> Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <Send className="size-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
