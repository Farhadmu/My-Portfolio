import { useRef } from "react";
import {
  Box,
  Briefcase,
  CheckCircle2,
  Code2,
  Layout,
  Rocket,
  Sparkles,
  Trophy,
  ArrowUpRight,
} from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { SectionDivider, SectionEyebrow } from "./Section";

const FOUNDATION_PILLARS = [
  { label: "TypeScript & SOLID", sub: "Strict type safety", Icon: Box, color: "text-amber-400" },
  { label: "DSA & Problem Solving", sub: "C++ & algorithms", Icon: Code2, color: "text-amber-400" },
  { label: "UI/UX & Accessibility", sub: "WCAG & design tokens", Icon: Layout, color: "text-amber-400" },
  { label: "Validation & Testing", sub: "Zod schemas & Vitest", Icon: Sparkles, color: "text-amber-400" },
];

const FRONTEND_TRACK = [
  "React 19, Next.js 15 & TanStack Start SSR",
  "Strict TypeScript & Modular Component Systems",
  "Tailwind CSS v4, shadcn/ui & Design Tokens",
  "TanStack Query Caching & Optimistic State",
  "Motion Animations & Lazy-Loaded 3D Scenes",
  "React Hook Form + Shared Zod Validation",
  "Core Web Vitals, SEO Metadata & WCAG A11y",
];

const BACKEND_TRACK = [
  "Node.js, Express & TanStack Server Functions",
  "PostgreSQL, Supabase & MongoDB Schema Design",
  "Row-Level Security (RLS) & Query Indexing",
  "HTTP-Only Signed Sessions, JWT & RBAC Auth",
  "OWASP Top 10 Defense & Rate Limiting",
  "Vitest Unit/Integration Tests & CI/CD QA",
  "Docker, Linux & Vercel / Netlify Deployment",
];

export function ArchitectureFlow() {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.75"],
  });

  // Progressive scroll-driven connector lengths
  const topLineScale = useTransform(scrollYProgress, [0.05, 0.2], [0, 1]);
  const splitPathLength = useTransform(scrollYProgress, [0.22, 0.45], [0, 1]);
  const mergePathLength = useTransform(scrollYProgress, [0.62, 0.88], [0, 1]);
  const trophyScale = useTransform(scrollYProgress, [0.82, 0.95], [0.6, 1]);
  const trophyOpacity = useTransform(scrollYProgress, [0.8, 0.92], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="architecture"
      className="bg-cosmic relative overflow-hidden py-24 sm:py-32 text-white"
    >
      <div className="absolute top-0 inset-x-0">
        <SectionDivider tone="dark" />
      </div>
      <div className="mx-auto max-w-5xl px-5">
        {/* Top Heading + Glowing CTA Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <SectionEyebrow index="01" label="System Blueprint" tone="dark" className="mb-4" />
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            End-to-End Architecture.
          </h2>
          <p className="mt-1 text-3xl font-extrabold tracking-tight sm:text-5xl text-brand-gradient">
            Engineered For Production.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm text-purple-100/80 sm:text-base">
            One solid foundation. Two synchronized engineering layers. Reliable software built end-to-end.
          </p>

          <div className="mt-8 inline-flex flex-col items-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-xl border border-fuchsia-400/50 bg-gradient-to-r from-[#581c87] via-[#86198f] to-[#a21caf] px-7 py-3 text-sm font-bold text-white shadow-[0_0_35px_rgba(217,70,239,0.45)] transition-transform hover:scale-[1.03]"
            >
              Full-Stack Engineering Blueprint
            </a>
            {/* Glowing dot + Scroll-linked vertical line */}
            <span className="-mt-1.5 size-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_10px_#e879f9]" />
            <motion.div
              style={{
                scaleY: reduceMotion ? 1 : topLineScale,
                transformOrigin: "top",
              }}
              className="h-10 w-0.5 bg-gradient-to-b from-fuchsia-400 to-purple-500"
            />
          </div>
        </motion.div>

        {/* 1. Foundation Box (Milestone 01 - 04) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-purple-400/25 bg-gradient-to-b from-[#2a0f42]/70 to-[#140822]/90 p-5 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-white/95 sm:text-lg">
              Build the Engineering Foundation
            </h3>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold text-purple-200/80">
              Layer 01 – 04
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#12071e]/70 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {FOUNDATION_PILLARS.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                  className="flex items-start gap-3 p-4"
                >
                  <Icon className={`mt-0.5 size-4 shrink-0 ${item.color}`} />
                  <div>
                    <div className="text-xs font-bold text-white sm:text-sm">{item.label}</div>
                    <div className="mt-0.5 text-[11px] text-purple-200/65">{item.sub}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Scroll-Drawn Splitting SVG Connector */}
        <div className="relative h-14 w-full" aria-hidden>
          <svg
            className="h-full w-full overflow-visible"
            viewBox="0 0 800 56"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Left Split Path */}
            <motion.path
              d="M400 0 L400 20 Q400 32 388 32 L212 32 Q200 32 200 44 L200 56"
              stroke="url(#split-left)"
              strokeWidth="2"
              style={{ pathLength: reduceMotion ? 1 : splitPathLength }}
            />
            {/* Right Split Path */}
            <motion.path
              d="M400 0 L400 20 Q400 32 412 32 L588 32 Q600 32 600 44 L600 56"
              stroke="url(#split-right)"
              strokeWidth="2"
              style={{ pathLength: reduceMotion ? 1 : splitPathLength }}
            />
            <defs>
              <linearGradient id="split-left" x1="400" y1="0" x2="200" y2="56" gradientUnits="userSpaceOnUse">
                <stop stopColor="#c084fc" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
              <linearGradient id="split-right" x1="400" y1="0" x2="600" y2="56" gradientUnits="userSpaceOnUse">
                <stop stopColor="#c084fc" />
                <stop offset="1" stopColor="#34d399" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* 2. Dual Track Boxes: Frontend (Blue) & Backend/Security (Emerald) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Track: Frontend & Client Architecture */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-2xl border border-sky-400/25 bg-gradient-to-b from-[#0a1936]/90 to-[#060d1f]/95 p-6 shadow-2xl"
          >
            {/* Top connector dot */}
            <span
              aria-hidden
              className="hidden lg:block absolute -top-1.5 left-1/2 -translate-x-1/2 size-2.5 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]"
            />

            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-sky-100 text-slate-900">
                  <Code2 className="size-4" />
                </span>
                <h3 className="text-lg font-extrabold text-white">Frontend &amp; UI Architecture</h3>
              </div>
              <ArrowUpRight className="size-4 text-sky-400" />
            </div>

            <ul className="divide-y divide-white/10 rounded-xl border border-white/10 bg-black/25 px-4">
              {FRONTEND_TRACK.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="flex items-center gap-2.5 py-3 text-xs text-sky-100/90 sm:text-sm"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-sky-400" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Track: Backend, Security & Infra Architecture */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-2xl border border-emerald-400/25 bg-gradient-to-b from-[#062922]/90 to-[#041412]/95 p-6 shadow-2xl"
          >
            {/* Top connector dot */}
            <span
              aria-hidden
              className="hidden lg:block absolute -top-1.5 left-1/2 -translate-x-1/2 size-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"
            />

            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-emerald-100 text-slate-900">
                  <Rocket className="size-4" />
                </span>
                <h3 className="text-lg font-extrabold text-white">Backend, Security &amp; Infra</h3>
              </div>
              <ArrowUpRight className="size-4 text-emerald-400" />
            </div>

            <ul className="divide-y divide-white/10 rounded-xl border border-white/10 bg-black/25 px-4">
              {BACKEND_TRACK.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="flex items-center gap-2.5 py-3 text-xs text-emerald-100/90 sm:text-sm"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Scroll-Drawn Merging SVG Connector + Trophy + Bottom Outcome Pill */}
        <div className="relative h-14 w-full" aria-hidden>
          <svg
            className="h-full w-full overflow-visible"
            viewBox="0 0 800 56"
            fill="none"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M200 0 L200 18 Q200 32 214 32 L386 32 Q400 32 400 44 L400 56"
              stroke="#38bdf8"
              strokeWidth="2"
              style={{ pathLength: reduceMotion ? 1 : mergePathLength }}
            />
            <motion.path
              d="M600 0 L600 18 Q600 32 586 32 L414 32 Q400 32 400 44 L400 56"
              stroke="#34d399"
              strokeWidth="2"
              style={{ pathLength: reduceMotion ? 1 : mergePathLength }}
            />
          </svg>
        </div>

        <div className="flex flex-col items-center">
          <motion.div
            style={{
              scale: reduceMotion ? 1 : trophyScale,
              opacity: reduceMotion ? 1 : trophyOpacity,
            }}
            className="-mt-2 mb-2 grid size-12 place-items-center rounded-full bg-amber-400/15 text-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.4)]"
          >
            <Trophy className="size-6" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-3 rounded-xl border border-emerald-400/40 bg-gradient-to-r from-[#072a24] via-[#0c4a3e] to-[#0a6652] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_0_40px_rgba(16,185,129,0.28)] sm:text-base"
          >
            <Briefcase className="size-4 text-emerald-300" />
            <span>Production-Ready Full-Stack Delivery &amp; Scale</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
