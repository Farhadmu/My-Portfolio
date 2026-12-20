import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Cpu,
  CreditCard,
  Database,
  FileCode2,
  FileSearch,
  Flame,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Link2,
  Palette,
  PenTool,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { sound } from "@/lib/sound";
import { SectionDivider, SectionEyebrow } from "./Section";

interface TechTile {
  name: string;
  category: "Languages & Core" | "Frontend & UI" | "Backend & DB" | "AI & Agents" | "Tools & DevOps";
  badgeBg: string;
  badgeText: string;
  Icon: LucideIcon;
}

const TECH_TILES: TechTile[] = [
  // Farhad's Core Languages & CS
  { name: "JavaScript ES6+", category: "Languages & Core", badgeBg: "bg-amber-400/20", badgeText: "text-amber-600 dark:text-amber-300", Icon: Code2 },
  { name: "TypeScript", category: "Languages & Core", badgeBg: "bg-sky-500/15", badgeText: "text-sky-600 dark:text-sky-400", Icon: Code2 },
  { name: "C++", category: "Languages & Core", badgeBg: "bg-blue-600/15", badgeText: "text-blue-600 dark:text-blue-400", Icon: Terminal },
  { name: "C", category: "Languages & Core", badgeBg: "bg-indigo-500/15", badgeText: "text-indigo-600 dark:text-indigo-400", Icon: Terminal },
  { name: "Data Structures & Algorithms", category: "Languages & Core", badgeBg: "bg-violet-500/15", badgeText: "text-violet-600 dark:text-violet-400", Icon: Cpu },

  // Farhad's Frontend & UI
  { name: "React.js", category: "Frontend & UI", badgeBg: "bg-cyan-500/15", badgeText: "text-cyan-600 dark:text-cyan-400", Icon: Cpu },
  { name: "Next.js", category: "Frontend & UI", badgeBg: "bg-slate-900 text-white dark:bg-white dark:text-slate-950", badgeText: "", Icon: Terminal },
  { name: "Tailwind CSS", category: "Frontend & UI", badgeBg: "bg-sky-500/15", badgeText: "text-sky-600 dark:text-sky-400", Icon: Palette },
  { name: "HTML5 & CSS3", category: "Frontend & UI", badgeBg: "bg-orange-500/15", badgeText: "text-orange-600 dark:text-orange-400", Icon: FileCode2 },
  { name: "Framer Motion", category: "Frontend & UI", badgeBg: "bg-fuchsia-500/15", badgeText: "text-fuchsia-600 dark:text-fuchsia-400", Icon: Sparkles },
  { name: "DaisyUI & shadcn/ui", category: "Frontend & UI", badgeBg: "bg-purple-500/15", badgeText: "text-purple-600 dark:text-purple-400", Icon: Layers },
  { name: "TanStack Query", category: "Frontend & UI", badgeBg: "bg-rose-500/15", badgeText: "text-rose-600 dark:text-rose-400", Icon: Zap },

  // Farhad's Backend, Auth, Payments & DB + FastAPI
  { name: "Node.js", category: "Backend & DB", badgeBg: "bg-emerald-500/15", badgeText: "text-emerald-600 dark:text-emerald-400", Icon: Server },
  { name: "Express.js", category: "Backend & DB", badgeBg: "bg-slate-500/15", badgeText: "text-slate-700 dark:text-slate-300", Icon: Server },
  { name: "FastAPI", category: "Backend & DB", badgeBg: "bg-teal-600 text-white", badgeText: "", Icon: Zap },
  { name: "JWT Auth", category: "Backend & DB", badgeBg: "bg-amber-500/15", badgeText: "text-amber-600 dark:text-amber-400", Icon: KeyRound },
  { name: "Stripe Checkout", category: "Backend & DB", badgeBg: "bg-indigo-500/15", badgeText: "text-indigo-600 dark:text-indigo-400", Icon: CreditCard },
  { name: "MongoDB", category: "Backend & DB", badgeBg: "bg-green-500/15", badgeText: "text-green-600 dark:text-green-400", Icon: Database },
  { name: "PostgreSQL", category: "Backend & DB", badgeBg: "bg-blue-500/15", badgeText: "text-blue-600 dark:text-blue-400", Icon: Database },
  { name: "Firebase", category: "Backend & DB", badgeBg: "bg-amber-500/15", badgeText: "text-amber-600 dark:text-amber-400", Icon: Flame },

  // Programming Hero AI & Agentic Stack
  { name: "LLMs", category: "AI & Agents", badgeBg: "bg-violet-500/15", badgeText: "text-violet-600 dark:text-violet-400", Icon: Sparkles },
  { name: "Agentic Engineering", category: "AI & Agents", badgeBg: "bg-orange-500/15", badgeText: "text-orange-600 dark:text-orange-400", Icon: BrainCircuit },
  { name: "Agentic Coding", category: "AI & Agents", badgeBg: "bg-emerald-500/15", badgeText: "text-emerald-600 dark:text-emerald-400", Icon: Bot },
  { name: "AI APIs", category: "AI & Agents", badgeBg: "bg-teal-500/15", badgeText: "text-teal-600 dark:text-teal-400", Icon: Sparkles },
  { name: "RAG", category: "AI & Agents", badgeBg: "bg-amber-500/15", badgeText: "text-amber-600 dark:text-amber-400", Icon: Link2 },
  { name: "Semantic Search", category: "AI & Agents", badgeBg: "bg-sky-500/15", badgeText: "text-sky-600 dark:text-sky-400", Icon: FileSearch },
  { name: "AI Tool & Func. Calling", category: "AI & Agents", badgeBg: "bg-indigo-500/15", badgeText: "text-indigo-600 dark:text-indigo-400", Icon: Layers },
  { name: "AI Evaluation", category: "AI & Agents", badgeBg: "bg-purple-500/15", badgeText: "text-purple-600 dark:text-purple-400", Icon: CheckCircle2 },
  { name: "AI Security & Guardrails", category: "AI & Agents", badgeBg: "bg-cyan-500/15", badgeText: "text-cyan-600 dark:text-cyan-400", Icon: ShieldCheck },
  { name: "Workflow Automation", category: "AI & Agents", badgeBg: "bg-blue-500/15", badgeText: "text-blue-600 dark:text-blue-400", Icon: Workflow },
  { name: "AI Automation", category: "AI & Agents", badgeBg: "bg-fuchsia-500/15", badgeText: "text-fuchsia-600 dark:text-fuchsia-400", Icon: Bot },

  // Farhad's Tools + Programming Hero SDLC & DevOps
  { name: "Git & GitHub", category: "Tools & DevOps", badgeBg: "bg-slate-900 text-white dark:bg-white/90 dark:text-slate-950", badgeText: "", Icon: GitBranch },
  { name: "VS Code", category: "Tools & DevOps", badgeBg: "bg-sky-500/15", badgeText: "text-sky-600 dark:text-sky-400", Icon: Code2 },
  { name: "Linux (Garuda)", category: "Tools & DevOps", badgeBg: "bg-teal-500/15", badgeText: "text-teal-600 dark:text-teal-400", Icon: Terminal },
  { name: "Vercel & Netlify", category: "Tools & DevOps", badgeBg: "bg-slate-900 text-white dark:bg-white/90 dark:text-slate-950", badgeText: "", Icon: Globe },
  { name: "Figma", category: "Tools & DevOps", badgeBg: "bg-pink-500/15", badgeText: "text-pink-600 dark:text-pink-400", Icon: PenTool },
  { name: "Modern SDLC", category: "Tools & DevOps", badgeBg: "bg-emerald-500/15", badgeText: "text-emerald-600 dark:text-emerald-400", Icon: Workflow },
  { name: "Software Testing", category: "Tools & DevOps", badgeBg: "bg-amber-500/15", badgeText: "text-amber-600 dark:text-amber-400", Icon: TestTube2 },
  { name: "Code Review", category: "Tools & DevOps", badgeBg: "bg-sky-500/15", badgeText: "text-sky-600 dark:text-sky-400", Icon: Terminal },
  { name: "CI/CD Pipeline Fundamentals", category: "Tools & DevOps", badgeBg: "bg-violet-500/15", badgeText: "text-violet-600 dark:text-violet-400", Icon: Cpu },
  { name: "Production Deployment", category: "Tools & DevOps", badgeBg: "bg-rose-500/15", badgeText: "text-rose-600 dark:text-rose-400", Icon: Rocket },
];

const CATEGORIES = [
  "All",
  "Languages & Core",
  "Frontend & UI",
  "Backend & DB",
  "AI & Agents",
  "Tools & DevOps",
] as const;

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const visibleTiles = useMemo(() => {
    if (activeCategory === "All") return TECH_TILES;
    return TECH_TILES.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="bg-ice-grid relative py-24 sm:py-32">
      <div className="absolute top-0 inset-x-0">
        <SectionDivider tone="light" />
      </div>
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.3fr_0.7fr] lg:items-start">
          {/* Left Sticky Editorial Column (matching Programming Hero) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-28"
          >
            <SectionEyebrow index="07" label="Tech Radar" tone="light" className="mb-4" />
            <h2 className="text-4xl font-extrabold tracking-tight leading-[1.06] sm:text-5xl xl:text-[3.35rem]">
              <span className="block text-violet-600 dark:text-violet-400">The</span>
              <span className="block text-brand-gradient">Technologies</span>
              <span className="block text-foreground">That Power</span>
              <span className="block text-foreground">Your Next</span>
              <span className="block text-foreground">Product</span>
            </h2>

            <div className="mt-6 h-0.5 w-12 bg-foreground/80" />

            <p className="mt-5 max-w-xs text-base leading-relaxed text-muted-foreground">
              From engineering fundamentals to AI-powered full-stack solutions.
            </p>

            <a
              href="#contact"
              onClick={() => sound.click()}
              className="btn-brand-gradient mt-7 inline-flex items-center gap-3 rounded-full py-3 pl-6 pr-3 text-sm font-bold"
            >
              <span>Let&apos;s Build</span>
              <span className="grid size-8 place-items-center rounded-full bg-white text-fuchsia-600">
                <ArrowRight className="size-4" />
              </span>
            </a>

            {/* Compact Category Filter */}
            <div className="mt-7 flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setActiveCategory(cat);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      isActive
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-xs"
                        : "bg-white/85 dark:bg-white/5 text-muted-foreground hover:text-foreground border border-purple-100 dark:border-white/10"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Roomy 4-Column Tile Grid Container */}
          <div className="rounded-3xl border border-purple-100/90 dark:border-white/10 bg-white/65 dark:bg-[#120a22]/75 p-5 sm:p-7 shadow-xl backdrop-blur-md">
            <motion.div
              layout
              className="grid grid-cols-1 gap-4 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {visibleTiles.map((tile, idx) => {
                  const Icon = tile.Icon;
                  return (
                    <motion.div
                      key={tile.name}
                      layout
                      initial={{ opacity: 0, scale: 0.92, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.22, delay: Math.min(idx * 0.015, 0.22) }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="group flex min-h-[84px] items-center gap-3.5 rounded-2xl border border-purple-100/90 dark:border-white/10 bg-white dark:bg-[#180f2c] px-4 py-4 shadow-sm transition-colors hover:border-purple-300 dark:hover:border-purple-500/40 hover:shadow-md"
                    >
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-full ${tile.badgeBg} ${tile.badgeText} transition-transform group-hover:scale-110`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <span className="text-sm font-bold leading-snug text-foreground">
                        {tile.name}
                      </span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
