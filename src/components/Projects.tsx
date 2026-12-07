import { useMemo, useState, useEffect } from "react";
import {
  ExternalLink,
  Search,
  X,
  Layers,
  Sparkles,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Terminal,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import { useDynamicProjects } from "@/hooks/usePortfolioData";
import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import { GithubIcon } from "./BrandIcons";
import { type DynamicProject } from "@/lib/supabase";
import { sound } from "@/lib/sound";

export function Projects() {
  const { projects } = useDynamicProjects();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<DynamicProject | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "challenges">(
    "overview",
  );
  const [activeSkillFilter, setActiveSkillFilter] = useState<string | null>(null);

  // Listen for cross-filtering from Skills section
  useEffect(() => {
    const handleFilterSkill = (e: Event) => {
      const customEvent = e as CustomEvent<{ skill: string }>;
      if (customEvent.detail?.skill) {
        setActiveSkillFilter(customEvent.detail.skill);
        setQuery(customEvent.detail.skill);
        setSelectedCategory("All");
      }
    };
    window.addEventListener("portfolio_filter_skill", handleFilterSkill);
    return () => window.removeEventListener("portfolio_filter_skill", handleFilterSkill);
  }, []);

  // Derive dynamic project categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [projects]);

  // Filter projects by category and query
  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat =
        selectedCategory === "All" ||
        (p.category && p.category.toLowerCase() === selectedCategory.toLowerCase());
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline?.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [projects, selectedCategory, query]);

  // Separate flagship featured projects from secondary projects for visual hierarchy
  const isFiltering = query.trim() !== "" || selectedCategory !== "All";
  const flagshipProjects = useMemo(() => {
    return filteredProjects.filter(
      (p) => p.featured || p.slug === "fixitnow" || p.slug === "arthub",
    );
  }, [filteredProjects]);

  const secondaryProjects = useMemo(() => {
    return filteredProjects.filter(
      (p) => !p.featured && p.slug !== "fixitnow" && p.slug !== "arthub",
    );
  }, [filteredProjects]);

  const openCaseStudy = (p: DynamicProject) => {
    sound.pop();
    setActiveProject(p);
    setActiveTab("overview");
  };

  return (
    <Section id="projects">
      <SectionHeading
        number="02"
        eyebrow="Selected Works & Case Studies"
        title="Production applications & engineering case studies."
        desc="Real projects with honest breakdowns of problem statements, architecture decisions, trade-offs, and verified outcomes."
        action={
          <div className="relative w-full max-w-xs md:w-72">
            <Search className="absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tech, title, or keyword..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-border/80 bg-secondary/40 py-2 pl-9 pr-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  setActiveSkillFilter(null);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3" />
              </button>
            )}
          </div>
        }
      />

      {/* Category Pills & Active Skill Notice */}
      <Reveal className="mb-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category?.toLowerCase() === cat.toLowerCase()).length;
            const isActive = selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => {
                  sound.click();
                  setSelectedCategory(cat);
                }}
                className={`mono inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "border border-border/70 bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <span>{cat}</span>
                <span className="opacity-70 text-[10px]">({count})</span>
              </button>
            );
          })}
        </div>

        {activeSkillFilter && (
          <div className="flex items-center justify-between rounded-xl border border-primary/30 bg-primary/10 px-3.5 py-2">
            <span className="mono text-xs text-foreground">
              Filtering by skill:{" "}
              <strong className="text-primary font-bold">{activeSkillFilter}</strong>
            </span>
            <button
              onClick={() => {
                sound.click();
                setActiveSkillFilter(null);
                setQuery("");
              }}
              className="text-xs text-primary hover:underline font-semibold"
            >
              Clear filter ✕
            </button>
          </div>
        )}
      </Reveal>

      {filteredProjects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border p-12 text-center">
          <Layers className="mx-auto size-10 text-muted-foreground/40 mb-3" />
          <h3 className="text-sm font-semibold text-foreground">No projects match your filter</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Try choosing another category or clearing your search term.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
              setActiveSkillFilter(null);
            }}
            className="mt-4 text-xs font-semibold text-primary underline underline-offset-4"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Flagship Case Studies (Editorial Expansive Layout) */}
          {flagshipProjects.length > 0 && (
            <div className="space-y-8">
              {!isFiltering && (
                <div className="flex items-center gap-2 border-b border-border/40 pb-2">
                  <span className="size-2 rounded-full bg-primary" />
                  <span className="mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Flagship Full-Stack Case Studies
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-8">
                {flagshipProjects.map((p, idx) => (
                  <Reveal key={p.slug} delay={idx * 0.06}>
                    <article className="group relative overflow-hidden rounded-3xl border border-cyan/30 bg-card/75 p-6 sm:p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan/70 hover:bg-card/95 hover:shadow-[0_24px_60px_-20px_rgba(34,211,238,0.28)]">
                      <div
                        className="absolute inset-x-0 top-0 h-[3px] opacity-80"
                        style={{ background: "var(--gradient-rainbow)" }}
                      />
                      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
                        {/* Visual Preview */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/60 bg-secondary/30">
                          <img
                            src={p.image}
                            alt={`${p.title} preview`}
                            loading="lazy"
                            className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            <span className="mono rounded-md bg-background/90 px-2.5 py-1 text-[10px] font-semibold text-primary border border-primary/30 backdrop-blur-md">
                              {p.category || "Full Stack"}
                            </span>
                            {p.featured && (
                              <span className="mono flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-300 border border-amber-500/30 backdrop-blur-md">
                                <Sparkles className="size-3" /> Featured Case Study
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Editorial Details */}
                        <div className="flex flex-col justify-between space-y-4">
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <h3 className="text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                                {p.title}
                              </h3>
                            </div>
                            <p className="mono text-xs font-semibold text-primary/90 mt-0.5">
                              {p.tagline}
                            </p>

                            <p className="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                              {p.description}
                            </p>

                            {/* Problem & Role highlights */}
                            {p.problemStatement && (
                              <div className="mt-3 rounded-xl border border-border/50 bg-secondary/30 p-3 text-xs">
                                <span className="font-semibold text-foreground">Problem: </span>
                                <span className="text-muted-foreground">{p.problemStatement}</span>
                              </div>
                            )}

                            {/* Tech Badges */}
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {p.tech.map((t) => (
                                <span
                                  key={t}
                                  className="mono rounded-md border border-border/70 bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-foreground"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Action Footer */}
                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/40 pt-4">
                            <button
                              onClick={() => openCaseStudy(p)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs hover:bg-primary/90 transition-all hover:scale-[1.02]"
                            >
                              <BookOpen className="size-3.5" /> Read Full Case Study
                            </button>

                            <div className="flex items-center gap-2">
                              {p.live && (
                                <a
                                  href={p.live}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-xl border border-border/80 bg-secondary/50 px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary hover:border-primary/40 transition-colors"
                                >
                                  <ExternalLink className="size-3 text-primary" /> Live Demo
                                </a>
                              )}
                              {p.github && (
                                <a
                                  href={p.github}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-xl border border-border/80 bg-secondary/50 px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                                >
                                  <GithubIcon className="size-3" /> Code
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {/* Secondary Projects & Technical Index */}
          {secondaryProjects.length > 0 && (
            <div className="space-y-6">
              {!isFiltering && (
                <div className="flex items-center gap-2 border-b border-border/40 pb-2 pt-4">
                  <span className="size-2 rounded-full bg-muted-foreground" />
                  <span className="mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Additional Engineering Projects &amp; Tools
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {secondaryProjects.map((p, idx) => (
                  <Reveal key={p.slug} delay={idx * 0.05} className="h-full">
                    <article className="group flex h-full flex-col justify-between rounded-2xl border border-border/75 bg-card/70 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-violet/60 hover:bg-card/95 hover:shadow-[0_18px_40px_-15px_rgba(167,139,250,0.25)]">
                      <div>
                        {/* Thumbnail */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border/50 bg-secondary/30 mb-4">
                          <img
                            src={p.image}
                            alt={`${p.title} preview`}
                            loading="lazy"
                            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="mono absolute top-2 left-2 rounded bg-background/90 px-2 py-0.5 text-[9px] font-semibold text-foreground border border-border/60">
                            {p.category || "Frontend"}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                          {p.title}
                        </h4>
                        <p className="mono text-[11px] text-primary/80 mt-0.5">{p.tagline}</p>
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-3">
                          {p.description}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1">
                          {p.tech.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="mono rounded bg-secondary/60 px-2 py-0.5 text-[10px] text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-border/40 pt-3 text-xs">
                        <button
                          onClick={() => openCaseStudy(p)}
                          className="mono text-[11px] font-bold text-primary hover:underline"
                        >
                          Details →
                        </button>

                        <div className="flex items-center gap-2">
                          {p.live && (
                            <a
                              href={p.live}
                              target="_blank"
                              rel="noreferrer"
                              className="text-muted-foreground hover:text-foreground"
                              aria-label={`${p.title} live link`}
                            >
                              <ExternalLink className="size-3.5" />
                            </a>
                          )}
                          {p.github && (
                            <a
                              href={p.github}
                              target="_blank"
                              rel="noreferrer"
                              className="text-muted-foreground hover:text-foreground"
                              aria-label={`${p.title} repository link`}
                            >
                              <GithubIcon className="size-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Comprehensive Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveProject(null)}
              className="absolute right-4 top-4 rounded-xl border border-border bg-secondary/80 p-1.5 text-muted-foreground hover:text-foreground"
              aria-label="Close case study"
            >
              <X className="size-4" />
            </button>

            {/* Header info */}
            <div className="flex items-center gap-2 text-xs font-semibold text-primary mb-1 mono">
              <span>{activeProject.category || "Full Stack"}</span>
              <span>·</span>
              <span>{activeProject.tagline}</span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {activeProject.title}
            </h2>

            {/* Navigation Tabs */}
            <div className="mt-5 flex items-center gap-1.5 border-b border-border/60 pb-2">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setActiveTab("overview");
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  activeTab === "overview"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Problem &amp; Role
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setActiveTab("architecture");
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  activeTab === "architecture"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Architecture &amp; Trade-offs
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setActiveTab("challenges");
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  activeTab === "challenges"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Challenges &amp; What I Learned
              </button>
            </div>

            {/* Tab: Overview */}
            {activeTab === "overview" && (
              <div className="space-y-5 pt-4 animate-in fade-in">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="aspect-video w-full rounded-2xl object-cover object-top border border-border/50 shadow-md"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border/60 bg-secondary/30 p-3.5 space-y-1">
                    <span className="mono text-[10px] uppercase font-bold text-primary flex items-center gap-1.5">
                      <UserCheck className="size-3" /> Target Users
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {activeProject.targetUsers || "End-users, developers, and administrators."}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border/60 bg-secondary/30 p-3.5 space-y-1">
                    <span className="mono text-[10px] uppercase font-bold text-primary flex items-center gap-1.5">
                      <Code2 className="size-3" /> My Role &amp; Contribution
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {activeProject.myRole ||
                        "Architected frontend interface, backend endpoints, and schema."}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Project Overview
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                    {activeProject.description}
                  </p>
                </div>

                {/* Key Deliverables */}
                {activeProject.features && activeProject.features.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Key Deliverables &amp; Capabilities
                    </h4>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      {activeProject.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="size-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Verified Outcomes */}
                {activeProject.verifiedOutcomes && activeProject.verifiedOutcomes.length > 0 && (
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-2">
                    <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <ShieldCheck className="size-3.5" /> Verified Outcomes &amp; Evidence
                    </h4>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {activeProject.verifiedOutcomes.map((v, i) => (
                        <li key={i}>• {v}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Tab: Architecture */}
            {activeTab === "architecture" && (
              <div className="space-y-5 pt-4 animate-in fade-in">
                {activeProject.architectureDetails && (
                  <div className="rounded-xl border border-border/70 bg-secondary/30 p-4 space-y-2">
                    <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase tracking-wider">
                      <Code2 className="size-3.5 text-primary" /> Technical Architecture
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {activeProject.architectureDetails}
                    </p>
                  </div>
                )}

                {/* Engineering Decisions & Trade-offs */}
                {activeProject.tradeoffs && (
                  <div className="rounded-xl border border-primary/30 bg-primary/10 p-4 space-y-2">
                    <h4 className="text-xs font-bold text-primary flex items-center gap-1.5 uppercase tracking-wider">
                      <Zap className="size-3.5" /> Key Engineering Trade-Offs
                    </h4>
                    <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                      {activeProject.tradeoffs}
                    </p>
                  </div>
                )}

                {/* Complete Tech Stack */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Technologies &amp; Libraries
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(activeProject.stack || activeProject.tech).map((item) => (
                      <span
                        key={item}
                        className="mono rounded-lg border border-border/70 bg-secondary/60 px-2.5 py-1 text-[11px] text-foreground font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Challenges & Learnings */}
            {activeTab === "challenges" && (
              <div className="space-y-5 pt-4 animate-in fade-in">
                {activeProject.challenges && (
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-2">
                    <h4 className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                      <AlertTriangle className="size-3.5" /> Engineering Challenge &amp; Solution
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {activeProject.challenges}
                    </p>
                  </div>
                )}

                {activeProject.learnings && (
                  <div className="rounded-xl border border-border/70 bg-secondary/30 p-4 space-y-2">
                    <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <BookOpen className="size-3.5 text-primary" /> What I Learned &amp; What I'd
                      Improve Next
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {activeProject.learnings}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Modal Links Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/50 pt-4">
              <div className="flex items-center gap-3">
                {activeProject.live && (
                  <a
                    href={activeProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-xs hover:bg-primary/90 transition-all"
                  >
                    <ExternalLink className="size-3.5" /> Visit Production App ↗
                  </a>
                )}
                {activeProject.github && (
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary/80 transition-colors"
                  >
                    <GithubIcon className="size-3.5" /> Source Repository
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="text-xs text-muted-foreground hover:text-foreground font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
