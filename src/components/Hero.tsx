import {
  ArrowRight,
  Eye,
  Mail,
  MapPin,
  Terminal,
  ArrowUpRight,
  MessageSquare,
  Sparkles,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";
import { profile, stats, projects } from "@/data/portfolio";
import { Hero3D } from "./three/Hero3D";
import { Magnetic } from "./Magnetic";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { track } from "./analytics";
import { sound } from "@/lib/sound";
import { useProfileConfig } from "@/hooks/usePortfolioData";

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Hero() {
  const profileConfig = useProfileConfig();
  const featuredProject = projects.find((p) => p.slug === "fixitnow") || projects[0];

  return (
    <section id="home" className="relative min-h-[92svh] overflow-hidden px-5 pb-16 pt-28 sm:pt-36">
      {/* Subtle architectural grid backdrop with soft radial mask */}
      <div aria-hidden className="grid-bg absolute inset-0 opacity-15" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Authentic status badge */}
          <div className="mono mb-4 inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-gradient-to-r from-cyan/15 via-violet/10 to-lime/10 px-3.5 py-1.5 text-xs text-foreground/95 backdrop-blur-md shadow-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-lime" />
            </span>
            <span className="font-bold text-cyan">BAIUST CSE</span>
            <span className="text-muted-foreground/60">·</span>
            <span className="text-violet font-medium">Frontend &amp; Full-Stack Builder</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.75rem] leading-[1.08] text-foreground">
            Crafting dependable web applications with{" "}
            <span className="text-gradient underline decoration-cyan/30 underline-offset-8">
              engineering ownership
            </span>{" "}
            &amp; clean code.
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground mono">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-secondary/70 px-2.5 py-1 font-semibold text-foreground">
              <Terminal className="size-3.5 text-cyan" /> {profile.name}
            </span>
            {[
              { label: "React 19", cls: "border-cyan/35 bg-cyan/10 text-cyan" },
              { label: "Next.js 15", cls: "border-violet/35 bg-violet/10 text-violet" },
              { label: "TypeScript", cls: "border-sky-400/35 bg-sky-400/10 text-sky-300" },
              { label: "Node.js", cls: "border-lime/35 bg-lime/10 text-lime" },
              { label: "C++ DSA", cls: "border-pink/35 bg-pink/10 text-pink" },
            ].map((chip) => (
              <span
                key={chip.label}
                className={`rounded-lg border px-2 py-0.5 text-[11px] font-semibold ${chip.cls}`}
              >
                {chip.label}
              </span>
            ))}
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic>
              <button
                onClick={() => {
                  sound.click();
                  go("projects");
                }}
                className="group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-primary-foreground shadow-lg shadow-cyan/20 transition-all hover:scale-[1.03] hover:brightness-110 active:scale-95"
                style={{ background: "var(--gradient-brand)" }}
              >
                Explore Projects
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  sound.click();
                  track("resume_click", { source: "hero" });
                }}
                className="group inline-flex items-center gap-2 rounded-xl border border-cyan/35 bg-secondary/60 px-5 py-3 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:bg-cyan/15 hover:border-cyan hover:-translate-y-0.5"
              >
                <Eye className="size-4 text-cyan transition-transform group-hover:scale-110" />
                <span>View Resume</span>
                <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => {
                  sound.pop();
                  go("contact");
                }}
                className="group inline-flex items-center gap-2 rounded-xl border border-violet/35 bg-card/70 px-4 py-3 text-sm font-semibold text-foreground hover:border-violet hover:bg-violet/15 transition-all hover:-translate-y-0.5"
              >
                <MessageSquare className="size-4 text-violet" />
                <span>Contact Me</span>
              </button>
            </Magnetic>
          </div>

          {/* Social Links & Location */}
          <div className="mt-7 flex items-center gap-3">
            {[
              { href: profile.github, icon: GithubIcon, label: "GitHub" },
              { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
              { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
            ].map(({ href, icon: I, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-9 place-items-center rounded-xl border border-border/70 bg-secondary/40 text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary hover:border-primary/40"
              >
                <I className="size-4" />
              </a>
            ))}
            <span className="mono ml-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-primary/70" /> {profile.location}
            </span>
          </div>
        </motion.div>

        {/* Right Column: Editorial Portrait & Immediate Featured Project Callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative rounded-3xl border border-border/80 bg-card/70 p-4 sm:p-5 shadow-xl backdrop-blur-md">
            {/* Visual Header with Image & 3D element */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/60 bg-secondary/30">
              <div className="absolute inset-0">
                <Hero3D />
              </div>
              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <div className="relative size-36 sm:size-44 overflow-hidden rounded-full border-2 border-primary/40 shadow-xl ring-4 ring-primary/10">
                  <img
                    src={profileConfig.avatar || profile.photo}
                    alt={`Portrait of ${profileConfig.name || profile.name}`}
                    className="size-full object-cover object-top"
                    width={400}
                    height={400}
                  />
                </div>
              </div>
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between rounded-lg bg-background/85 px-3 py-1.5 text-[11px] mono border border-border/60 backdrop-blur-md">
                <span className="text-foreground font-semibold">Md. Farhadul Islam</span>
                <span className="text-primary font-medium">B.Sc. in CSE @ BAIUST</span>
              </div>
            </div>

            {/* Embedded Featured Case Study Spotlight */}
            {featuredProject && (
              <div className="mt-4 rounded-2xl border border-border/70 bg-secondary/35 p-4 transition-all hover:border-primary/40">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="mono text-[10px] uppercase font-bold text-primary tracking-wider flex items-center gap-1.5">
                    <Sparkles className="size-3" /> Flagship Case Study
                  </span>
                  <span className="mono text-[10px] rounded bg-primary/10 px-2 py-0.5 text-primary border border-primary/20">
                    {featuredProject.category || "Full Stack"}
                  </span>
                </div>
                <h2 className="text-sm sm:text-base font-bold text-foreground">
                  {featuredProject.title} — {featuredProject.tagline}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {featuredProject.description}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-border/40 pt-2.5 text-xs">
                  <div className="flex flex-wrap gap-1">
                    {featuredProject.tech.slice(0, 3).map((t) => (
                      <span key={t} className="mono text-[10px] text-muted-foreground">
                        {t} ·
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      sound.click();
                      go("projects");
                    }}
                    className="font-bold text-primary hover:underline flex items-center gap-1 text-[11px]"
                  >
                    View Project Breakdown →
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Verified Core Credentials / Metrics Strip */}
      <div className="relative mx-auto mt-14 grid w-full max-w-6xl grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-4">
        {stats.map((s, i) => {
          const cardStyles = [
            "border-cyan/35 hover:border-cyan/80 hover:shadow-[0_14px_35px_-12px_rgba(34,211,238,0.3)] text-cyan",
            "border-amber/35 hover:border-amber/80 hover:shadow-[0_14px_35px_-12px_rgba(251,191,36,0.3)] text-amber",
            "border-violet/35 hover:border-violet/80 hover:shadow-[0_14px_35px_-12px_rgba(167,139,250,0.3)] text-violet",
            "border-lime/35 hover:border-lime/80 hover:shadow-[0_14px_35px_-12px_rgba(74,222,128,0.3)] text-lime",
          ][i % 4];
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ delay: 0.4 + i * 0.07, duration: 0.5 }}
              className={`group relative overflow-hidden rounded-2xl border bg-card/75 p-4 text-center backdrop-blur-md transition-all duration-300 ${cardStyles}`}
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground group-hover:scale-105 transition-transform">
                {s.value}
              </div>
              <div className="mono mt-1 text-[11px] font-bold uppercase tracking-wider opacity-90">
                {s.label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
