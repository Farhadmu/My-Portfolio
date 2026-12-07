import { useMemo, useState } from "react";
import {
  ExternalLink,
  Trophy,
  Calendar,
  Briefcase,
  Sparkles,
  CheckCircle2,
  Cpu,
} from "lucide-react";
import { motion } from "motion/react";
import { useDynamicExperience } from "@/hooks/usePortfolioData";
import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import { GithubIcon } from "./BrandIcons";
import hackathonExpBg from "@/assets/hackathon-experience-bg.jpg";
import { sound } from "@/lib/sound";

export function Experience() {
  const { experience } = useDynamicExperience();
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    experience.forEach((item) => {
      item.tags?.forEach((t: string) => set.add(t));
    });
    return ["All", ...Array.from(set)];
  }, [experience]);

  const filteredExperience = useMemo(() => {
    if (selectedTag === "All") return experience;
    return experience.filter((item) => item.tags?.includes(selectedTag));
  }, [experience, selectedTag]);

  const experienceBackground = (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* 4th Uploaded Image: Live Hackathon Coding Session Backdrop */}
      <img
        src={hackathonExpBg}
        alt=""
        className="size-full object-cover object-center opacity-35 saturate-125 scale-[1.03]"
      />
      {/* Engineering Blueprint Grid & Multi-Stop Dark Scrim for High Readability */}
      <div className="blueprint-grid absolute inset-0 opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/70 to-background/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-transparent to-background/85" />
      <div className="absolute -top-24 left-1/4 size-80 rounded-full bg-cyan/15 blur-[110px]" />
      <div className="absolute -bottom-24 right-1/4 size-80 rounded-full bg-violet/15 blur-[110px]" />
    </div>
  );

  return (
    <Section
      id="experience"
      background={experienceBackground}
      className="border-y border-border/50"
    >
      <SectionHeading
        number="04"
        eyebrow="Beyond The Classroom"
        title="Hackathons & engineering experience."
        desc="24-hour onsite hackathons, competitive engineering sprints, and remote industry internships — captured in real action."
      />

      {/* Interactive Filter Pills */}
      <Reveal className="mb-8 flex flex-wrap items-center gap-2">
        {allTags.map((tag) => {
          const active = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => {
                sound.click();
                setSelectedTag(tag);
              }}
              className={`mono rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                active
                  ? "bg-gradient-to-r from-cyan to-violet text-primary-foreground shadow-md shadow-cyan/20 scale-[1.03]"
                  : "border border-border/70 bg-card/70 text-muted-foreground backdrop-blur-md hover:border-cyan/50 hover:text-foreground"
              }`}
            >
              {tag === "All" ? "All" : `#${tag}`}
            </button>
          );
        })}
      </Reveal>

      <div className="space-y-8">
        {filteredExperience.map((item, idx) => {
          const isCompleted = item.status === "completed";
          return (
            <Reveal key={item.title + idx} delay={idx * 0.08}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`group relative overflow-hidden rounded-3xl border bg-card/75 p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition-all duration-300 ${
                  isCompleted
                    ? "border-amber/35 hover:border-amber/70 hover:shadow-[0_20px_50px_-15px_rgba(245,158,11,0.22)]"
                    : "border-cyan/35 hover:border-cyan/70 hover:shadow-[0_20px_50px_-15px_rgba(6,182,212,0.22)]"
                }`}
              >
                {/* Top Colorful Engineering Accent Bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-[3px] ${
                    isCompleted
                      ? "bg-gradient-to-r from-amber via-pink to-violet"
                      : "bg-gradient-to-r from-cyan via-lime to-violet"
                  }`}
                />

                <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 items-start">
                  {/* Left: Role Details & Narrative */}
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`mono inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          isCompleted
                            ? "bg-amber/15 text-amber border border-amber/35"
                            : "bg-lime/15 text-lime border border-lime/35"
                        }`}
                      >
                        <CheckCircle2 className="size-3" />
                        {isCompleted ? "Distinction / Completed" : "Active Engagement"}
                      </span>
                      <span className="mono rounded-lg border border-border/70 bg-secondary/60 px-2.5 py-1 text-[11px] text-foreground/90 flex items-center gap-1.5">
                        <Calendar className="size-3 text-cyan" /> {item.period}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-foreground group-hover:text-gradient transition-all">
                      {item.title}
                    </h3>

                    <p className="mono text-xs sm:text-sm font-semibold text-cyan flex items-center gap-1.5">
                      <Cpu className="size-3.5 text-violet shrink-0" />
                      {item.org}
                    </p>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.body}
                    </p>

                    {item.highlight && (
                      <div className="rounded-xl border border-amber/40 bg-gradient-to-r from-amber/15 via-amber/8 to-transparent p-3.5 text-xs text-amber font-semibold flex items-center gap-2.5 shadow-xs">
                        <Trophy className="size-4 shrink-0 text-amber animate-pulse" />
                        <span>{item.highlight}</span>
                      </div>
                    )}

                    {item.extra && (
                      <p className="mono text-[11px] sm:text-xs text-foreground/80 leading-relaxed border-l-2 border-cyan/60 bg-secondary/35 rounded-r-xl py-2.5 pl-3.5 pr-3">
                        // details: {item.extra}
                      </p>
                    )}

                    {/* Action Links */}
                    {(item.live || item.github) && (
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {item.live && (
                          <a
                            href={item.live}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => sound.pop()}
                            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-primary-foreground shadow-md transition-all hover:scale-[1.03] hover:brightness-110"
                            style={{ background: "var(--gradient-brand)" }}
                          >
                            <ExternalLink className="size-3.5" /> Live Demo ↗
                          </a>
                        )}
                        {item.github && (
                          <a
                            href={item.github}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => sound.click()}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan/40 bg-secondary/70 px-4 py-2 text-xs font-semibold text-foreground hover:bg-cyan/15 hover:border-cyan transition-all"
                          >
                            <GithubIcon className="size-3.5 text-cyan" /> Hackathon Repo
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right: Visual Proof & Tags */}
                  <div className="space-y-4">
                    {item.image ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/70 bg-secondary/40 shadow-lg group-hover:border-cyan/50 transition-colors">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-60" />
                        <span className="mono absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                          <Sparkles className="size-2.5 text-cyan" /> Verified Proof
                        </span>
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-border/60 bg-secondary/40 p-5 flex flex-col justify-center min-h-[160px]">
                        <Briefcase className="size-8 text-cyan/70 mb-2" />
                        <h4 className="text-xs font-bold text-foreground">
                          Verified Practical Role
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          Evaluated and supervised through verifiable tasks and milestone
                          deliverables.
                        </p>
                      </div>
                    )}

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag: string, tIdx: number) => {
                          const tagColors = [
                            "border-cyan/35 bg-cyan/10 text-cyan",
                            "border-violet/35 bg-violet/10 text-violet",
                            "border-pink/35 bg-pink/10 text-pink",
                            "border-lime/35 bg-lime/10 text-lime",
                          ];
                          return (
                            <span
                              key={tag}
                              className={`mono rounded-lg border px-2.5 py-0.5 text-[10px] font-semibold ${
                                tagColors[tIdx % tagColors.length]
                              }`}
                            >
                              #{tag}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
