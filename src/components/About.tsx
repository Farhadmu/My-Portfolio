import { useRef, useState } from "react";
import { Cpu, Layers, ShieldCheck, Zap, TrendingUp, Award } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useHomeSectionsConfig, useImpactStats } from "@/hooks/usePortfolioData";
import { GitHubShowcase } from "./GitHubShowcase";
import { SectionDivider, SectionEyebrow } from "./Section";

const PILLAR_CARDS = [
  {
    id: "01",
    tag: "PILLAR 01",
    title: "End-to-End Product Architecture",
    body: "Designing clean, modular full-stack systems where frontend, validation, APIs, and database schemas work in unison.",
    gradient: "from-blue-600 via-blue-700 to-indigo-950",
    Icon: Layers,
  },
  {
    id: "02",
    tag: "PILLAR 02",
    title: "Security & OWASP Discipline",
    body: "Server-side Zod validation, HTTP-only signed sessions, strict database RLS, and rate-limited mutation boundaries.",
    gradient: "from-violet-600 via-purple-700 to-indigo-950",
    Icon: ShieldCheck,
  },
  {
    id: "03",
    tag: "PILLAR 03",
    title: "Low-Latency Interfaces",
    body: "Responsive React & Next.js experiences engineered for Core Web Vitals, accessibility, and zero layout shift.",
    gradient: "from-fuchsia-600 via-rose-600 to-orange-700",
    Icon: Zap,
  },
  {
    id: "04",
    tag: "PILLAR 04",
    title: "Algorithmic Problem Solving",
    body: "Daily C++ DSA & competitive programming mindset applied to real-world performance bottlenecks and state machines.",
    gradient: "from-emerald-600 via-teal-700 to-slate-900",
    Icon: Cpu,
  },
];

const STAT_THEMES = [
  { bg: "bg-[#fde047] text-slate-950", Icon: TrendingUp },
  { bg: "bg-[#4c1d95] text-white", Icon: Award },
  { bg: "bg-[#0f172a] text-white", Icon: Cpu },
  { bg: "bg-gradient-to-br from-fuchsia-600 to-orange-500 text-white", Icon: Zap },
];

export function About() {
  const [activeCard, setActiveCard] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const homeSections = useHomeSectionsConfig();
  const impactStats = useImpactStats();
  const aboutData = homeSections.about;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgTextX = useTransform(scrollYProgress, [0, 1], [260, reduceMotion ? 0 : -340]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-lavender-grid relative overflow-hidden py-24 sm:py-32"
    >
      <div className="absolute top-0 inset-x-0">
        <SectionDivider tone="light" />
      </div>
      <div className="mx-auto max-w-6xl px-5">
        {/* Scroll-Driven Kinetic Background Text + 3D Spring Card Fan */}
        <div className="relative flex flex-col items-center justify-center pt-20 pb-6">
          <motion.div
            aria-hidden
            style={{ x: bgTextX }}
            className="pointer-events-none absolute inset-x-0 top-0 select-none whitespace-nowrap text-center text-4xl font-black tracking-tight text-slate-900/25 dark:text-white/25 sm:text-6xl lg:text-7xl"
          >
            BUILD FOR REAL{" "}
            <span className="text-brand-gradient opacity-80">ENGINEERING IMPACT</span>
          </motion.div>

          {/* Interactive 3D Fanned Card Stack */}
          <div className="relative z-10 flex w-full max-w-3xl flex-wrap items-center justify-center gap-4 sm:flex-nowrap sm:gap-0">
            {PILLAR_CARDS.map((card, idx) => {
              const Icon = card.Icon;
              const isActive = activeCard === idx;
              const offset = idx - activeCard;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveCard(idx)}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{
                    opacity: 1,
                    y: isActive ? -10 : 0,
                    x: isActive ? 0 : offset * -10,
                    rotate: isActive ? 0 : offset * 4,
                    scale: isActive ? 1.05 : 0.94,
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                  whileHover={{ y: -14, scale: isActive ? 1.06 : 0.98 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  style={{ zIndex: isActive ? 30 : 20 - Math.abs(offset) }}
                  className={`group relative flex h-72 w-full sm:w-64 flex-col justify-between rounded-3xl bg-gradient-to-br ${card.gradient} p-6 text-left text-white shadow-2xl border border-white/20`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                      {card.tag}
                    </span>
                    <span className="grid size-9 place-items-center rounded-xl bg-white/15">
                      <Icon className="size-4" />
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold leading-snug">{card.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/85">{card.body}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <p className="mt-6 text-xs font-mono text-muted-foreground">
            Click any pillar card to focus · {aboutData?.bioHeading || "Md. Farhadul Islam"}
          </p>
        </div>

        {/* Staggered Pop-In Impact Stat Cards */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((stat, idx) => {
            const theme = STAT_THEMES[idx % STAT_THEMES.length]!;
            const Icon = theme.Icon;
            return (
              <motion.div
                key={stat.id || stat.title}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: "spring", stiffness: 220, damping: 20, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className={`${theme.bg} relative overflow-hidden rounded-3xl p-6 shadow-lg ring-1 ring-inset ring-white/20 before:pointer-events-none before:absolute before:inset-x-5 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/65 before:to-transparent`}
              >
                <div className="flex items-center justify-between opacity-80">
                  <Icon className="size-5" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
                    Verified
                  </span>
                </div>
                <div className="mt-4 text-4xl font-black tracking-tight">{stat.value}</div>
                <div className="mt-1 text-sm font-bold">{stat.title}</div>
                <div className="mt-1 text-xs opacity-80">{stat.sub}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Value Statement with Animated Path-Draw Magenta Underline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto mt-20 max-w-3xl text-center"
        >
          <SectionEyebrow index="03" label="Engineering Philosophy" tone="light" className="mb-4" />
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            {aboutData?.title || "Ideas have potential, but many fail in execution."}
          </h2>
          <p className="mt-3 text-2xl font-extrabold sm:text-4xl">
            <span className="relative inline-block text-brand-gradient pb-2">
              FDE-Minded Engineering bridges the gap
              <svg
                aria-hidden
                className="absolute -bottom-1 left-0 w-full"
                height="12"
                viewBox="0 0 320 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M2 8C80 2 220 2 318 8"
                  stroke="#ec4899"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
                />
              </svg>
            </span>
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {aboutData?.bioText ||
              "CSE undergraduate at BAIUST building modern, performant, and accessible web products with clean code, real deployments, and measurable results."}
          </p>
        </motion.div>

        {/* Full GitHub System Details & Contribution Graph */}
        <GitHubShowcase />
      </div>
    </section>
  );
}
