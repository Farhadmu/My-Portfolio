import { useMemo, useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { motion, type PanInfo } from "motion/react";
import { useDynamicExperience } from "@/hooks/usePortfolioData";
import { sound } from "@/lib/sound";
import { SectionDivider, SectionEyebrow } from "./Section";

const PROCESS_STEPS = [
  { label: "Discover & Scope", detail: "Clarify requirements & risks", Icon: Compass },
  { label: "System Architecture", detail: "Schema, APIs & SOLID layers", Icon: Code2 },
  { label: "Build & Test", detail: "Incremental UI + Vitest QA", Icon: Rocket },
  { label: "Secure & Optimize", detail: "OWASP, Zod & Core Web Vitals", Icon: ShieldCheck },
  { label: "Ship to Production", detail: "CI/CD, SSR & monitoring", Icon: CheckCircle2 },
];

const PRISM_GRADIENTS = [
  "from-[#6d28d9] via-[#5b21b6] to-[#2e1065]",
  "from-[#b45309] via-[#9a3412] to-[#27110b]",
  "from-[#047857] via-[#065f46] to-[#022c22]",
  "from-[#1d4ed8] via-[#1e3a8a] to-[#0f172a]",
  "from-[#be185d] via-[#831843] to-[#2d0a1a]",
  "from-[#0f766e] via-[#115e59] to-[#042f2e]",
];

export function Experience() {
  const { experience } = useDynamicExperience();
  const [activeStep, setActiveStep] = useState(0);
  const [hackIndex, setHackIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const { hackathons, workExperience } = useMemo(() => {
    const isHackathon = (item: (typeof experience)[number]) => {
      const hay = `${item.title} ${item.org} ${item.highlight ?? ""} ${(item.tags ?? []).join(" ")}`.toLowerCase();
      return (
        hay.includes("hackathon") ||
        hay.includes("carnival") ||
        hay.includes("contest") ||
        hay.includes("icpc") ||
        hay.includes("olympiad")
      );
    };

    const hacks = experience.filter(isHackathon);
    const work = experience.filter((item) => !isHackathon(item));
    return { hackathons: hacks, workExperience: work };
  }, [experience]);

  useEffect(() => {
    if (hackathons.length > 0 && hackIndex >= hackathons.length) {
      setHackIndex(0);
    }
  }, [hackathons.length, hackIndex]);

  const totalHacks = hackathons.length;

  const prevHack = () => {
    if (!totalHacks) return;
    sound.click();
    setHackIndex((i) => (i - 1 + totalHacks) % totalHacks);
  };

  const nextHack = () => {
    if (!totalHacks) return;
    sound.click();
    setHackIndex((i) => (i + 1) % totalHacks);
  };

  const handlePrismDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (totalHacks <= 1) return;
    if (info.offset.x < -40 || info.velocity.x < -250) {
      nextHack();
    } else if (info.offset.x > 40 || info.velocity.x > 250) {
      prevHack();
    }
  };

  const getOffset = (idx: number) => {
    if (totalHacks <= 1) return 0;
    let diff = idx - hackIndex;
    if (diff > totalHacks / 2) diff -= totalHacks;
    if (diff < -totalHacks / 2) diff += totalHacks;
    return diff;
  };

  return (
    <section id="process" className="bg-lavender-grid relative py-24 sm:py-32">
      <div className="absolute top-0 inset-x-0">
        <SectionDivider tone="light" />
      </div>
      <div className="mx-auto max-w-7xl px-5">
        {/* Top Process Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <SectionEyebrow index="06" label="Hackathons & Workflow" tone="light" className="mb-4" />
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Hackathon Wins &amp;{" "}
            <span className="text-brand-gradient">Production Delivery</span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Every project follows a disciplined engineering lifecycle — clear requirements, modular architecture, automated QA, and measurable impact.
          </p>

          <div className="mt-8 flex flex-col items-center">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.04 }}
              className="inline-flex items-center gap-2 rounded-xl border border-purple-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-900 shadow-md -rotate-2 cursor-default"
            >
              <span className="size-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Md. Farhadul Islam: Engineering Workflow</span>
            </motion.div>
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ transformOrigin: "top" }}
              className="h-8 w-0.5 bg-gradient-to-b from-emerald-400 to-teal-600"
            />
          </div>
        </motion.div>

        {/* Dark Teal 5-Step Animated Process Pipeline */}
        <div className="rounded-3xl border border-teal-500/25 bg-gradient-to-br from-[#071821] via-[#0b1f2a] to-[#08131d] p-7 sm:p-10 text-white shadow-2xl">
          <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-5">
            <div
              aria-hidden
              className="hidden sm:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-white/10"
            >
              <motion.div
                className="h-full bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-400 shadow-[0_0_12px_#2dd4bf]"
                animate={{ width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </div>

            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.Icon;
              const isCurrent = idx === activeStep;
              const isCompleted = idx <= activeStep;
              return (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className="relative z-10 flex flex-col items-center text-center group focus:outline-none"
                >
                  <motion.div
                    animate={{ scale: isCurrent ? 1.14 : 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    className={`relative grid size-14 place-items-center rounded-full border transition-colors duration-300 ${
                      isCompleted
                        ? "border-teal-300 bg-gradient-to-br from-teal-400 to-emerald-600 text-slate-950 shadow-[0_0_25px_rgba(45,212,191,0.55)]"
                        : "border-white/15 bg-[#0f2733] text-teal-200/80"
                    }`}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="process-active-ring"
                        className="absolute -inset-1.5 rounded-full border-2 border-teal-300/60"
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      />
                    )}
                    <Icon className="size-6" />
                  </motion.div>
                  <span className="mt-3 text-xs font-bold text-white/95 sm:text-sm">
                    {step.label}
                  </span>
                  <span className="mt-1 text-[11px] text-teal-200/70 hidden sm:block">
                    {step.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Layout: LEFT = 3D Hackathon Prism Carousel | RIGHT = Experience & Education */}
        <div
          id="experience"
          className="mt-20 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1fr]"
        >
          {/* LEFT COLUMN: 3D Rotating Hackathon Prism (matching Hackathom demo ui.mp4) */}
          <div>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-primary">
                <Trophy className="size-4" />
                <span>Hackathons &amp; Competitions ({totalHacks})</span>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">
                Drag or click to rotate
              </span>
            </div>

            {totalHacks === 0 ? (
              <div className="rounded-3xl border border-purple-100 dark:border-white/10 bg-white/80 dark:bg-white/5 p-10 text-center text-sm text-muted-foreground">
                Add hackathon entries from the Admin Dashboard to showcase them here.
              </div>
            ) : (
              <div className="relative flex flex-col items-center">
                {/* 3D Prism Carousel Stage */}
                <motion.div
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.12}
                  onDragEnd={handlePrismDragEnd}
                  className="relative flex h-[430px] w-full cursor-grab active:cursor-grabbing items-center justify-center overflow-hidden touch-pan-y select-none"
                  style={{ perspective: 1200, transformStyle: "preserve-3d" }}
                >
                  {hackathons.map((hack, idx) => {
                    const offset = getOffset(idx);
                    const absOffset = Math.abs(offset);
                    if (absOffset > 2) return null;

                    const isCenter = offset === 0;
                    const x = offset === 0 ? 0 : offset * 145;
                    const rotateY = offset === 0 ? 0 : offset > 0 ? -58 : 58;
                    const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.68;
                    const opacity = isCenter ? 1 : absOffset === 1 ? 0.9 : 0.55;
                    const zIndex = 30 - absOffset * 10;
                    const gradient = PRISM_GRADIENTS[idx % PRISM_GRADIENTS.length];

                    return (
                      <motion.div
                        key={`${hack.title}-${idx}`}
                        onClick={() => {
                          if (!isCenter) {
                            sound.click();
                            setHackIndex(idx);
                          }
                        }}
                        animate={{ x, rotateY, scale, opacity }}
                        transition={{ type: "spring", stiffness: 230, damping: 24 }}
                        style={{ zIndex, transformStyle: "preserve-3d" }}
                        className={`absolute flex h-[390px] w-[290px] sm:w-[320px] flex-col justify-between rounded-[28px] border border-white/25 bg-gradient-to-br ${gradient} p-6 text-white shadow-[0_24px_60px_-15px_rgba(91,33,182,0.55)] ${
                          isCenter ? "" : "cursor-pointer"
                        }`}
                      >
                        {/* Top Pill + Uploaded Hackathon Image or Decorative Icon */}
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                              Hackathon {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="font-mono text-[10px] font-semibold text-white/75">
                              {hack.period}
                            </span>
                          </div>

                          {hack.image ? (
                            <div className="mt-3 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/20 bg-black/30 shadow-md">
                              <img
                                src={hack.image}
                                alt={hack.title}
                                draggable={false}
                                className="size-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="mt-5 inline-flex size-10 items-center justify-center rounded-xl bg-white/15 text-[#fde047]">
                              <Sparkles className="size-5" />
                            </div>
                          )}

                          <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-white line-clamp-2">
                            {hack.title}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-white/80">{hack.org}</p>
                        </div>

                        {/* Body & Highlight */}
                        <div>
                          <p className="line-clamp-4 text-xs leading-relaxed text-white/85">
                            {hack.body}
                          </p>

                          {hack.highlight && (
                            <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-black/25 px-2.5 py-1 text-[11px] font-bold text-[#fde047]">
                              <Trophy className="size-3 shrink-0" />
                              <span className="truncate max-w-[230px]">{hack.highlight}</span>
                            </div>
                          )}

                          {hack.live && (
                            <div className="mt-3">
                              <a
                                href={hack.live}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-xs font-bold text-white underline-offset-4 hover:underline"
                              >
                                <span>View Deployment</span>
                                <ArrowUpRight className="size-3.5" />
                              </a>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>

                {/* Prism Controls */}
                {totalHacks > 1 && (
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      type="button"
                      onClick={prevHack}
                      aria-label="Previous hackathon"
                      className="grid size-10 place-items-center rounded-xl border border-purple-200 dark:border-white/15 bg-white dark:bg-white/5 text-primary shadow-xs hover:bg-purple-50 dark:hover:bg-white/10"
                    >
                      <ArrowLeft className="size-4" />
                    </motion.button>
                    <span className="font-mono text-xs font-bold text-muted-foreground px-1">
                      {hackIndex + 1} / {totalHacks}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      type="button"
                      onClick={nextHack}
                      aria-label="Next hackathon"
                      className="grid size-10 place-items-center rounded-xl border border-purple-200 dark:border-white/15 bg-white dark:bg-white/5 text-primary shadow-xs hover:bg-purple-50 dark:hover:bg-white/10"
                    >
                      <ArrowRight className="size-4" />
                    </motion.button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Work Experience & Education */}
          <div className="space-y-8">
            {/* Work Experience */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-primary">
                <Briefcase className="size-4" />
                <span>Experience</span>
              </div>

              {workExperience.map((exp, idx) => (
                <motion.div
                  key={`${exp.title}-${idx}`}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl border border-purple-100 dark:border-white/10 bg-white/95 dark:bg-[#140c26]/90 p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-foreground">{exp.title}</h3>
                      <p className="text-xs font-semibold text-primary mt-0.5">{exp.org}</p>
                    </div>
                    <span className="rounded-full bg-purple-100 dark:bg-purple-500/20 px-3 py-1 font-mono text-[11px] font-bold text-purple-800 dark:text-purple-200">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {exp.body}
                  </p>

                  {exp.tags && exp.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {exp.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-purple-50 dark:bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-purple-900 dark:text-purple-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
