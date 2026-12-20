import { useRef, useState } from "react";
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Network,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  TestTube2,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { SectionEyebrow } from "./Section";
import { sound } from "@/lib/sound";

interface WheelModule {
  id: string;
  step: string;
  subtitle: string;
  title: string;
  Icon: LucideIcon;
  topics: { label: string; Icon: LucideIcon }[];
}

const MODULES: WheelModule[] = [
  {
    id: "fullstack",
    step: "01",
    subtitle: "Frontend, Backend & Type-Safe APIs",
    title: "FULL-STACK DEVELOPMENT",
    Icon: Terminal,
    topics: [
      { label: "TypeScript", Icon: Code2 },
      { label: "Next.js", Icon: Layers },
      { label: "Node.js", Icon: Server },
      { label: "Express.js", Icon: Server },
      { label: "Nest.js", Icon: Cpu },
      { label: "OOP", Icon: Layers },
      { label: "Auth", Icon: KeyRound },
      { label: "RBAC", Icon: ShieldCheck },
    ],
  },
  {
    id: "database",
    step: "02",
    subtitle: "Relational, Caching & Vector Storage",
    title: "DATABASE MANAGEMENT",
    Icon: Database,
    topics: [
      { label: "SQL", Icon: Database },
      { label: "PostgreSQL", Icon: Database },
      { label: "Drizzle ORM", Icon: Layers },
      { label: "Redis", Icon: Cpu },
      { label: "Vector Database", Icon: Sparkles },
    ],
  },
  {
    id: "fundamentals",
    step: "03",
    subtitle: "Scalable Architecture & Clean Code",
    title: "SOFTWARE ENGINEERING FUNDAMENTALS",
    Icon: Network,
    topics: [
      { label: "Multi-tenant Architecture", Icon: Layers },
      { label: "Database Design Techniques", Icon: Database },
      { label: "SaaS Product Development", Icon: Cpu },
      { label: "Clean Code", Icon: Code2 },
      { label: "Industry Best Practices", Icon: ShieldCheck },
      { label: "System Design", Icon: Network },
      { label: "Testing", Icon: TestTube2 },
      { label: "Scalability", Icon: Rocket },
    ],
  },
  {
    id: "ai",
    step: "04",
    subtitle: "LLMs, Retrieval & Autonomous Agents",
    title: "AI ENGINEERING",
    Icon: BrainCircuit,
    topics: [
      { label: "LLM", Icon: Sparkles },
      { label: "RAG", Icon: Layers },
      { label: "LangChain", Icon: Network },
      { label: "Multi-Agent Systems", Icon: BrainCircuit },
      { label: "Prompt Engineering", Icon: Terminal },
      { label: "Tool Calling", Icon: Wrench },
      { label: "AI Guardrails", Icon: ShieldCheck },
      { label: "Embeddings", Icon: Code2 },
    ],
  },
  {
    id: "deployment",
    step: "05",
    subtitle: "Containers, Cloud & Automated CI/CD",
    title: "PRODUCTION & DEPLOYMENT",
    Icon: Rocket,
    topics: [
      { label: "Docker", Icon: Layers },
      { label: "Multi-Container Application", Icon: Cpu },
      { label: "NGINX", Icon: Server },
      { label: "AWS", Icon: Server },
      { label: "GitHub Actions", Icon: GitBranch },
      { label: "CI/CD", Icon: Wrench },
      { label: "VPS", Icon: Terminal },
    ],
  },
];

function ModuleCard({
  mod,
  total,
  blurred = false,
}: {
  mod: WheelModule;
  total: number;
  blurred?: boolean;
}) {
  if (blurred) {
    return (
      <div className="pointer-events-none w-full max-w-[600px] select-none rounded-3xl border border-purple-200/50 dark:border-white/10 bg-white/65 dark:bg-white/5 p-6 opacity-40 blur-[5px] scale-[0.9] shadow-sm">
        <h3 className="text-base font-extrabold tracking-wide text-slate-700 dark:text-white/80">
          {mod.title}
        </h3>
        <p className="mt-1 font-mono text-[11px] text-slate-500">
          {mod.topics.length} topics
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {mod.topics.slice(0, 5).map((topic) => (
            <span
              key={topic.label}
              className="rounded-lg bg-slate-200/75 dark:bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              {topic.label}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-[600px] overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br from-[#5b21b6] via-[#6d28d9] to-[#3b0764] p-7 sm:p-8 text-white shadow-[0_30px_80px_-15px_rgba(109,40,217,0.65)] ring-1 ring-purple-300/30">
      {/* Subtle Top-Right Radial Sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-fuchsia-400/25 blur-3xl"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-purple-100">
            {mod.subtitle}
          </span>
          <h3 className="mt-3 text-xl font-black tracking-wide text-[#d9ff1c] sm:text-2xl">
            {mod.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-purple-200/80">
            {mod.topics.length} core competencies
          </p>
        </div>

        <span className="shrink-0 rounded-2xl border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-xs font-extrabold text-white backdrop-blur-md">
          {mod.step} / 0{total}
        </span>
      </div>

      <div className="relative mt-6 flex flex-wrap gap-2.5">
        {mod.topics.map((topic, idx) => {
          const TopicIcon = topic.Icon;
          return (
            <motion.span
              key={topic.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.03 }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white/30"
            >
              <TopicIcon className="size-3.5 text-[#d9ff1c]" />
              <span>{topic.label}</span>
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}

export function ScrollStackWheel() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressPct, setProgressPct] = useState(20);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const idx = Math.min(MODULES.length - 1, Math.floor(clamped * MODULES.length));
    setActiveIndex(idx);
    setProgressPct(Math.max(12, Math.round(((idx + 1) / MODULES.length) * 100)));
  });

  const total = MODULES.length;
  const prevIdx = (activeIndex - 1 + total) % total;
  const nextIdx = (activeIndex + 1) % total;

  const activeMod = MODULES[activeIndex]!;
  const prevMod = MODULES[prevIdx]!;
  const nextMod = MODULES[nextIdx]!;
  const ActiveIcon = activeMod.Icon;

  const jumpTo = (targetIdx: number) => {
    sound.click();
    setActiveIndex(targetIdx);
    setProgressPct(Math.round(((targetIdx + 1) / total) * 100));
  };

  return (
    <section
      ref={containerRef}
      id="stack-wheel"
      aria-label="Engineering Stack Scroll Wheel"
      className="bg-lavender-grid relative h-[360vh]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        {/* Top Acid-Lime + Violet Progress Bar */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-purple-200/40 dark:bg-white/10 z-30">
          <motion.div
            className="h-full bg-gradient-to-r from-[#7c3aed] via-[#ec4899] to-[#d9ff1c] shadow-[0_0_12px_rgba(217,255,28,0.6)]"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          />
        </div>

        {/* Top-Left Floating Section Eyebrow */}
        <div className="pointer-events-none absolute top-7 left-5 sm:left-8 z-20 flex items-center gap-3">
          <SectionEyebrow index="02" label="Core Stack · 5 Layers of Execution" tone="light" />
        </div>

        {/* Ambient Center Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-[12%] top-1/2 -translate-y-1/2 size-[460px] rounded-full bg-purple-500/15 dark:bg-purple-600/20 blur-[110px]"
        />

        {/* Rotating Orbital Dial Disc on Left */}
        <motion.div
          aria-hidden
          animate={{ rotate: activeIndex * 72 }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="pointer-events-none absolute -left-64 sm:-left-52 lg:-left-36 top-1/2 -translate-y-1/2 size-[460px] sm:size-[560px] rounded-full border border-purple-300/40 dark:border-white/10 bg-gradient-to-tr from-white/95 via-purple-100/75 to-fuchsia-200/40 dark:from-white/10 dark:via-purple-900/20 dark:to-fuchsia-800/10 shadow-[0_0_70px_rgba(124,58,237,0.16)]"
        >
          <div className="absolute inset-16 rounded-full border border-dashed border-purple-300/50 dark:border-white/10 bg-[#f8f6ff] dark:bg-[#0d0719]" />
        </motion.div>

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 lg:grid-cols-[0.44fr_0.56fr]">
          {/* Left Orbital Controls & Connector Hugging the Circle Rim */}
          <div className="relative hidden lg:flex h-[440px] flex-col justify-between">
            {/* Top Interactive Pill hugging upper rim */}
            <div className="pl-2 xl:pl-6">
              <button
                type="button"
                onClick={() => jumpTo(prevIdx)}
                className="group inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-[#d9ff1c] px-4 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wide text-slate-950 shadow-md transition-transform hover:scale-105"
              >
                <span className="opacity-60">{prevMod.step}</span>
                <span>{prevMod.title}</span>
              </button>
            </div>

            {/* Center Glowing Icon Node sitting right on the circle's 3-o'clock rim + Connector Line */}
            <div className="relative flex items-center pl-14 xl:pl-20">
              <motion.div
                key={activeMod.id}
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border border-white/30 bg-gradient-to-br from-[#6d28d9] to-[#4c1d95] text-[#d9ff1c] shadow-[0_0_32px_rgba(109,40,217,0.6)]"
              >
                <ActiveIcon className="size-6" />
              </motion.div>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-[#6d28d9] via-fuchsia-500 to-purple-400" />
            </div>

            {/* Bottom Interactive Pill hugging lower rim */}
            <div className="pl-2 xl:pl-6">
              <button
                type="button"
                onClick={() => jumpTo(nextIdx)}
                className="group inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-[#d9ff1c] px-4 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wide text-slate-950 shadow-md transition-transform hover:scale-105"
              >
                <span className="opacity-60">{nextMod.step}</span>
                <span>{nextMod.title}</span>
              </button>
            </div>
          </div>

          {/* Right Stacked Cards + Vertical Step Indicator */}
          <div className="relative flex items-center gap-5">
            <div className="flex flex-1 flex-col items-center justify-center gap-5">
              {/* Mobile Step Dots */}
              <div className="flex items-center gap-2 lg:hidden">
                {MODULES.map((m, i) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-label={`Jump to ${m.title}`}
                    onClick={() => jumpTo(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === activeIndex
                        ? "w-7 bg-gradient-to-r from-violet-600 to-fuchsia-500"
                        : "w-2 bg-purple-300 dark:bg-white/20"
                    }`}
                  />
                ))}
              </div>

              <div className="hidden sm:block w-full max-w-[600px]">
                <ModuleCard mod={prevMod} total={total} blurred />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMod.id}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -24, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="w-full max-w-[600px]"
                >
                  <ModuleCard mod={activeMod} total={total} />
                </motion.div>
              </AnimatePresence>

              <div className="hidden sm:block w-full max-w-[600px]">
                <ModuleCard mod={nextMod} total={total} blurred />
              </div>
            </div>

            {/* Desktop Vertical Step Rail */}
            <div className="hidden xl:flex flex-col items-center gap-2.5">
              {MODULES.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  aria-label={`Jump to ${m.title}`}
                  onClick={() => jumpTo(i)}
                  className={`w-2 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "h-8 bg-gradient-to-b from-violet-600 to-fuchsia-500 shadow-sm"
                      : "h-2 bg-purple-300/80 dark:bg-white/20 hover:bg-purple-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
