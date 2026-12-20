import { useRef } from "react";
import { ArrowRight, Eye, Sparkles, Terminal } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { profile } from "@/data/portfolio";
import { useHomeSectionsConfig } from "@/hooks/usePortfolioData";
import { useI18n } from "@/lib/i18n";
import { sound } from "@/lib/sound";
import { track } from "./analytics";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { SectionEyebrow } from "./Section";

const VORTEX_DOTS = Array.from({ length: 12 }, (_, ringIdx) => {
  const radius = 165 + ringIdx * 14;
  const count = 34 + ringIdx * 4;
  const angleOffset = ringIdx * 0.22;
  return Array.from({ length: count }, (__, dotIdx) => {
    const angle = (dotIdx / count) * Math.PI * 2 + angleOffset;
    const x = 350 + Math.cos(angle) * radius;
    const y = 350 + Math.sin(angle) * radius;
    const edgeFade = ringIdx < 2 || ringIdx > 9 ? 0.35 : 0.72;
    const r = ringIdx % 3 === 0 ? 2.1 : 1.5;
    return { x, y, r, opacity: edgeFade };
  });
}).flat();

const ORBIT_ORBS = [
  { label: "TS", bg: "from-sky-500 to-blue-700", pos: "top-6 -left-4 sm:-left-8", duration: 4.2 },
  { label: "React", bg: "from-cyan-400 to-sky-600", pos: "-top-4 right-8", duration: 5.1 },
  { label: "Next", bg: "from-slate-700 to-slate-950", pos: "top-1/2 -right-5 sm:-right-8", duration: 4.6 },
  { label: "Node", bg: "from-emerald-400 to-green-700", pos: "bottom-12 -left-5 sm:-left-7", duration: 5.4 },
  { label: "AI", bg: "from-amber-400 to-orange-600", pos: "-bottom-3 right-12", duration: 3.9 },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const homeSections = useHomeSectionsConfig();
  const { t } = useI18n();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 48]);
  const ribbonX = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -60]);

  const heroData = homeSections.hero || {
    name: profile.name,
    tagline: profile.tagline,
    intro: profile.intro,
    badgeText: "AVAILABLE FOR HIRE & COLLABORATION",
    location: profile.location,
    photoUrl: profile.photo,
    resumeUrl: profile.resume,
  };

  const scrollTo = (id: string) => {
    sound.click();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="bg-cosmic relative min-h-[96svh] overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Spiral Concentric Dot Vortex Ring (matching hero section demo background.mp4) */}
      <motion.svg
        aria-hidden
        viewBox="0 0 700 700"
        {...(!reduceMotion ? { animate: { rotate: 360 } } : {})}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-10 size-[580px] -translate-x-1/2 opacity-90 sm:size-[740px]"
      >
        {VORTEX_DOTS.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.r}
            fill="#e9d5ff"
            fillOpacity={d.opacity}
          />
        ))}
      </motion.svg>

      {/* Scroll-Linked Glowing Diagonal Energy Ribbon */}
      <motion.div
        aria-hidden
        style={{ x: ribbonX }}
        className="pointer-events-none absolute inset-x-0 bottom-24 h-40 -rotate-6 bg-gradient-to-r from-amber-500/20 via-fuchsia-500/25 to-violet-600/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SectionEyebrow label="Introducing · Portfolio" tone="dark" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-4 bg-gradient-to-b from-white via-white to-purple-200 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:text-[4.25rem] leading-[1.06]"
          >
            {heroData.name || profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.18 }}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-gradient-to-r from-violet-500/40 via-fuchsia-500/35 to-purple-600/40 px-5 py-2 text-sm font-bold text-white shadow-[0_0_35px_rgba(217,70,239,0.45)] backdrop-blur-md"
          >
            <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>FDE-Minded Full Stack Engineer · CSE @ BAIUST</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-purple-100/85 sm:text-lg"
          >
            {heroData.tagline || profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="btn-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
            >
              <span>{t.hero.viewProjects}</span>
              <ArrowRight className="size-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                sound.pop();
                track("resume_view_click", { source: "hero" });
                window.dispatchEvent(new CustomEvent("open_resume_modal"));
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/15"
            >
              <Eye className="size-4 text-fuchsia-300" />
              <span>View Resume</span>
            </button>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-purple-100 transition-colors hover:bg-white/15 hover:text-white"
              >
                <GithubIcon className="size-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/5 text-purple-100 transition-colors hover:bg-white/15 hover:text-white"
              >
                <LinkedinIcon className="size-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll-Parallax Portrait Showcase with Independent Orbiting Orbs */}
        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 22, delay: 0.4 }}
          className="relative mx-auto mt-14 max-w-md"
        >
          <div className="relative mx-auto w-64 sm:w-72">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-violet-600/40 via-fuchsia-500/30 to-amber-500/30 blur-2xl"
            />

            <div className="relative overflow-hidden rounded-[28px] border border-white/20 bg-[#140a26] p-2 shadow-2xl">
              <img
                src={heroData.photoUrl || profile.photo}
                alt={`${profile.name} — Software Engineer`}
                width={560}
                height={680}
                loading="eager"
                decoding="async"
                className="aspect-[4/4.6] w-full rounded-[22px] object-cover object-top"
              />
              <div className="mt-2 flex items-center justify-between px-2 pb-1 text-[11px] font-mono text-purple-200/80">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="size-3 text-fuchsia-400" />
                  {heroData.location || profile.location}
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                  <Sparkles className="size-3" /> Open to Work
                </span>
              </div>
            </div>

            {ORBIT_ORBS.map((orb, idx) => (
              <motion.div
                key={orb.label}
                {...(!reduceMotion
                  ? { animate: { y: [0, -10, 0], rotate: [0, idx % 2 === 0 ? 4 : -4, 0] } }
                  : {})}
                transition={{
                  duration: orb.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.3,
                }}
                whileHover={{ scale: 1.18 }}
                className={`absolute ${orb.pos} z-20 grid size-11 cursor-default place-items-center rounded-full border border-white/30 bg-gradient-to-br ${orb.bg} text-[11px] font-extrabold text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)]`}
              >
                {orb.label}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
