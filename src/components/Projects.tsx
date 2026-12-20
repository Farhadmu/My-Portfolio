import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, FolderGit2 } from "lucide-react";
import { motion, type PanInfo } from "motion/react";
import { useDynamicProjects } from "@/hooks/usePortfolioData";
import { GithubIcon } from "./BrandIcons";
import { track } from "./analytics";
import { sound } from "@/lib/sound";
import { SectionEyebrow } from "./Section";

const SLOT_TRANSFORMS: Record<
  number,
  { x: number; scale: number; rotateY: number; zIndex: number; opacity: number }
> = {
  0: { x: 0, scale: 1, rotateY: 0, zIndex: 40, opacity: 1 },
  1: { x: 350, scale: 0.72, rotateY: -50, zIndex: 30, opacity: 1 },
  [-1]: { x: -350, scale: 0.72, rotateY: 50, zIndex: 30, opacity: 1 },
  2: { x: 475, scale: 0.5, rotateY: -56, zIndex: 20, opacity: 0.92 },
  [-2]: { x: -475, scale: 0.5, rotateY: 56, zIndex: 20, opacity: 0.92 },
  3: { x: 565, scale: 0.34, rotateY: -62, zIndex: 10, opacity: 0.8 },
  [-3]: { x: -565, scale: 0.34, rotateY: 62, zIndex: 10, opacity: 0.8 },
};

export function Projects() {
  const { projects, loading, error, reload } = useDynamicProjects();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onSkillFilter = (e: Event) => {
      const detail = (e as CustomEvent<{ skill?: string }>).detail;
      if (detail?.skill) {
        const matchIdx = projects.findIndex((p) =>
          p.tech.some((t) => t.toLowerCase().includes(detail.skill!.toLowerCase())),
        );
        if (matchIdx >= 0) setActiveIndex(matchIdx);
      }
    };
    window.addEventListener("portfolio_filter_skill", onSkillFilter);
    return () => window.removeEventListener("portfolio_filter_skill", onSkillFilter);
  }, [projects]);

  useEffect(() => {
    if (projects.length > 0 && activeIndex >= projects.length) {
      setActiveIndex(0);
    }
  }, [projects.length, activeIndex]);

  const total = projects.length;

  const prevProject = () => {
    if (!total) return;
    sound.click();
    setActiveIndex((i) => (i - 1 + total) % total);
  };

  const nextProject = () => {
    if (!total) return;
    sound.click();
    setActiveIndex((i) => (i + 1) % total);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (total <= 1) return;
    if (info.offset.x < -45 || info.velocity.x < -300) {
      nextProject();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      prevProject();
    }
  };

  const getCircularOffset = (idx: number) => {
    if (total <= 1) return 0;
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const activeProject = projects[activeIndex];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-white dark:bg-[#0d0719] py-24 sm:py-32"
    >
      {/* Subtle Dotted Corner Accents (matching Programming Hero) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 left-10 size-48 opacity-25 bg-[radial-gradient(#94a3b8_1.5px,transparent_1.5px)] [background-size:12px_12px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-16 right-12 size-48 opacity-25 bg-[radial-gradient(#94a3b8_1.5px,transparent_1.5px)] [background-size:12px_12px]"
      />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* Clean Gradient Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <SectionEyebrow index="04" label="Selected Work" tone="light" className="mb-4" />
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Production Systems &amp;{" "}
            <span className="text-brand-gradient">Featured Builds</span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Drag, explore, or inspect live architecture, case studies, and source code.
          </p>
        </motion.div>

        {loading ? (
          <div className="mx-auto mt-14 h-[380px] max-w-xl animate-pulse rounded-3xl bg-purple-100/50 dark:bg-white/5" />
        ) : error ? (
          <div className="mx-auto mt-14 max-w-xl rounded-3xl border border-rose-500/30 bg-rose-500/10 p-8 text-center">
            <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">{error}</p>
            <button
              type="button"
              onClick={reload}
              className="mt-4 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white"
            >
              Retry
            </button>
          </div>
        ) : total === 0 ? (
          <div className="mx-auto mt-14 max-w-xl rounded-3xl border border-purple-100 dark:border-white/10 p-12 text-center">
            <FolderGit2 className="mx-auto size-10 text-muted-foreground/50" />
            <p className="mt-3 text-sm font-semibold text-foreground">No projects added yet</p>
          </div>
        ) : (
          <div className="mt-12">
            {/* Exact 7-Card Perspective Stage (Center + 3 Left + 3 Right) */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={handleDragEnd}
              className="relative mx-auto flex h-[280px] sm:h-[380px] max-w-7xl cursor-grab active:cursor-grabbing items-center justify-center touch-pan-y select-none"
              style={{ perspective: 1400, transformStyle: "preserve-3d" }}
            >
              {projects.map((project, idx) => {
                const offset = getCircularOffset(idx);
                const slot = SLOT_TRANSFORMS[offset];
                if (!slot) return null;
                const isCenter = offset === 0;

                return (
                  <motion.div
                    key={project.slug}
                    onClick={() => {
                      if (!isCenter) {
                        sound.click();
                        setActiveIndex(idx);
                      }
                    }}
                    animate={{
                      x: slot.x,
                      scale: slot.scale,
                      rotateY: slot.rotateY,
                      opacity: slot.opacity,
                    }}
                    transition={{ type: "spring", stiffness: 230, damping: 26 }}
                    style={{ zIndex: slot.zIndex, transformStyle: "preserve-3d" }}
                    className={`absolute w-[88%] max-w-[520px] overflow-hidden rounded-2xl bg-white dark:bg-slate-950 ${
                      isCenter
                        ? "border-[3px] border-fuchsia-500/85 shadow-[0_24px_65px_-15px_rgba(168,85,247,0.45)]"
                        : "hidden cursor-pointer border border-purple-200/70 dark:border-white/15 shadow-lg sm:block"
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                      <img
                        src={project.image}
                        alt={project.title}
                        draggable={false}
                        loading={isCenter ? "eager" : "lazy"}
                        decoding="async"
                        className="size-full object-cover object-top"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Centered Left/Right Square Arrow Buttons */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <motion.button
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={prevProject}
                aria-label="Previous project"
                className="grid size-11 place-items-center rounded-xl border border-purple-200/80 dark:border-white/15 bg-purple-50/70 dark:bg-white/5 text-purple-700 dark:text-purple-300 shadow-xs transition-colors hover:bg-purple-100 dark:hover:bg-white/10"
              >
                <ArrowLeft className="size-4" />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={nextProject}
                aria-label="Next project"
                className="grid size-11 place-items-center rounded-xl border border-rose-200/80 dark:border-white/15 bg-rose-50/70 dark:bg-white/5 text-rose-600 dark:text-rose-400 shadow-xs transition-colors hover:bg-rose-100 dark:hover:bg-white/10"
              >
                <ArrowRight className="size-4" />
              </motion.button>
            </div>

            {/* Active Project Details Card */}
            {activeProject && (
              <motion.div
                key={activeProject.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="mx-auto mt-8 max-w-2xl rounded-3xl border border-purple-100 dark:border-white/10 bg-purple-50/40 dark:bg-[#140c26]/90 p-6 text-center shadow-sm"
              >
                <div className="flex items-center justify-center gap-2 text-xs font-mono font-bold text-primary">
                  <span>{activeProject.category || "Full Stack"}</span>
                  {activeProject.tagline && (
                    <>
                      <span className="text-muted-foreground">·</span>
                      <span className="font-sans text-muted-foreground">{activeProject.tagline}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-foreground">
                  {activeProject.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {activeProject.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                  {activeProject.tech.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-white dark:bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-purple-900 dark:text-purple-100 border border-purple-100 dark:border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 pt-2">
                  {activeProject.live && (
                    <a
                      href={activeProject.live}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => track("project_live_click", { project: activeProject.slug })}
                      className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  )}

                  {activeProject.github && (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => track("project_github_click", { project: activeProject.slug })}
                      className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 dark:border-white/15 bg-white dark:bg-white/5 px-5 py-2 text-xs font-bold text-foreground hover:bg-purple-50 dark:hover:bg-white/10 transition-colors"
                    >
                      <GithubIcon className="size-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}

                  <Link
                    to="/work/$slug"
                    params={{ slug: activeProject.slug }}
                    onClick={() => sound.click()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 dark:border-white/15 bg-white dark:bg-white/5 px-5 py-2 text-xs font-bold text-primary hover:bg-purple-50 dark:hover:bg-white/10 transition-colors"
                  >
                    <BookOpen className="size-3.5" />
                    <span>Case Study</span>
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
