import { useMemo, useState } from "react";
import { useDynamicSkills } from "@/hooks/usePortfolioData";
import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import { Icon } from "./Icon";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Search,
  X,
  Sparkles,
  Terminal,
  Code2,
  Database,
  Wrench,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { sound } from "@/lib/sound";

type SkillItem = {
  name: string;
  level: string;
  note: string;
  logo: string;
  category: string;
  icon: string;
  usedIn?: string[];
};

const DARK_LOGOS = new Set([
  "express",
  "jsonwebtokens",
  "vercel",
  "github",
  "nextdotjs",
  "apachekafka",
  "c",
  "leetcode",
]);

const logoSrc = (slug: string) =>
  `https://cdn.simpleicons.org/${slug}${DARK_LOGOS.has(slug) ? "/e8e8f0" : ""}`;

function SkillLogo({ item, className = "" }: { item: SkillItem; className?: string }) {
  return (
    <span
      className={`relative inline-grid place-items-center rounded-xl border border-border/80 bg-secondary/50 p-2 transition-transform ${className}`}
    >
      <img
        src={logoSrc(item.logo)}
        alt={`${item.name} logo`}
        loading="lazy"
        className="size-full object-contain"
        onError={(e) => {
          e.currentTarget.style.visibility = "hidden";
        }}
      />
    </span>
  );
}

export function Skills() {
  const { skillGroups } = useDynamicSkills();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState<string>("");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const allSkills: SkillItem[] = useMemo(
    () =>
      skillGroups.flatMap((g) =>
        g.skills.map((s) => ({
          name: s.name,
          level: s.level,
          note: s.note,
          logo: s.logo,
          category: g.category,
          icon: g.icon,
          usedIn:
            "usedIn" in s && Array.isArray((s as { usedIn?: string[] }).usedIn)
              ? (s as { usedIn: string[] }).usedIn
              : [],
        })),
      ),
    [skillGroups],
  );

  const categories = useMemo(() => ["All", ...skillGroups.map((g) => g.category)], [skillGroups]);

  const filteredSkills = useMemo(() => {
    const q = search.toLowerCase().trim();
    return allSkills.filter((s) => {
      const matchCat = activeCategory === "All" || s.category === activeCategory;
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.note.toLowerCase().includes(q) ||
        (s.usedIn && s.usedIn.some((p) => p.toLowerCase().includes(q)));
      return matchCat && matchSearch;
    });
  }, [allSkills, activeCategory, search]);

  const viewProjectsForSkill = (skillName: string) => {
    sound.pop();
    setSelectedSkill(null);
    window.dispatchEvent(
      new CustomEvent("portfolio_filter_skill", { detail: { skill: skillName } }),
    );
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section id="skills">
      <SectionHeading
        number="03"
        eyebrow="Practical Toolchain"
        title="Technical skills linked to real projects."
        desc="Technologies I actively develop with, grouped by practical domain and connected to shipped applications — with no fabricated proficiency percentages."
        action={
          <div className="relative w-full max-w-xs md:w-72">
            <Search className="absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search skill or project usage..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-border/80 bg-secondary/40 py-2 pl-9 pr-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3" />
              </button>
            )}
          </div>
        }
      />

      {/* Category Pills Bar */}
      <Reveal className="mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            const count =
              cat === "All" ? allSkills.length : allSkills.filter((s) => s.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => {
                  sound.click();
                  setActiveCategory(cat);
                }}
                className={`mono inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "border border-border/70 bg-secondary/30 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <span>{cat}</span>
                <span className="opacity-70 text-[10px]">({count})</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSkills.map((s, i) => {
          const catColors: Record<string, string> = {
            Languages: "border-pink/30 hover:border-pink/70 hover:shadow-[0_14px_30px_-12px_rgba(244,114,182,0.22)]",
            Frontend: "border-cyan/30 hover:border-cyan/70 hover:shadow-[0_14px_30px_-12px_rgba(34,211,238,0.22)]",
            "Backend & APIs": "border-lime/30 hover:border-lime/70 hover:shadow-[0_14px_30px_-12px_rgba(74,222,128,0.22)]",
            "Databases & Storage": "border-violet/30 hover:border-violet/70 hover:shadow-[0_14px_30px_-12px_rgba(167,139,250,0.22)]",
            "Tools & Environment": "border-amber/30 hover:border-amber/70 hover:shadow-[0_14px_30px_-12px_rgba(251,191,36,0.22)]",
          };
          const cardAccent =
            catColors[s.category] ||
            "border-cyan/30 hover:border-cyan/70 hover:shadow-[0_14px_30px_-12px_rgba(34,211,238,0.22)]";
          return (
          <Reveal key={`${s.category}-${s.name}`} delay={Math.min(i, 8) * 0.03}>
            <div
              onClick={() => setSelectedSkill(s)}
              className={`group cursor-pointer rounded-2xl border bg-card/70 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-card/95 ${cardAccent}`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <SkillLogo item={s} className="size-10 group-hover:scale-105" />
                  <div>
                    <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {s.name}
                    </h4>
                    <span className="mono text-[10px] text-muted-foreground font-medium">
                      {s.category}
                    </span>
                  </div>
                </div>

                <span className="mono rounded-md bg-secondary/80 px-2 py-0.5 text-[9px] font-semibold text-primary border border-border/60">
                  {s.level}
                </span>
              </div>

              {/* Note / Context */}
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                {s.note}
              </p>

              {/* Connected Projects */}
              {s.usedIn && s.usedIn.length > 0 && (
                <div className="mt-3.5 border-t border-border/40 pt-2.5 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5 overflow-hidden">
                    <span className="mono text-[10px] text-muted-foreground">Used in:</span>
                    <div className="flex flex-wrap gap-1">
                      {s.usedIn.slice(0, 2).map((proj) => (
                        <span
                          key={proj}
                          className="mono rounded bg-secondary/80 px-1.5 py-0.2 text-[9px] font-semibold text-foreground"
                        >
                          {proj}
                        </span>
                      ))}
                      {s.usedIn.length > 2 && (
                        <span className="mono text-[9px] text-muted-foreground">
                          +{s.usedIn.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] text-primary group-hover:underline">View →</span>
                </div>
              )}
            </div>
          </Reveal>
          );
        })}
      </div>

      {/* Skill Detail Dialog */}
      <Dialog open={!!selectedSkill} onOpenChange={(o) => !o && setSelectedSkill(null)}>
        <DialogContent className="max-w-md border border-border/80 bg-card p-6 shadow-2xl rounded-3xl">
          {selectedSkill && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3.5">
                  <SkillLogo item={selectedSkill} className="size-12" />
                  <div>
                    <DialogTitle className="text-lg font-bold text-foreground">
                      {selectedSkill.name}
                    </DialogTitle>
                    <div className="flex items-center gap-2 mt-1 mono text-xs text-muted-foreground">
                      <span>{selectedSkill.category}</span>
                      <span>·</span>
                      <span className="text-primary font-semibold">{selectedSkill.level}</span>
                    </div>
                  </div>
                </div>
              </DialogHeader>

              <div className="mt-4 rounded-xl border border-border/60 bg-secondary/40 p-4 space-y-2">
                <div className="text-xs font-bold text-foreground flex items-center gap-1.5 mono">
                  <Terminal className="size-3.5 text-primary" /> Practical Application
                </div>
                <DialogDescription className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                  {selectedSkill.note}
                </DialogDescription>
              </div>

              {selectedSkill.usedIn && selectedSkill.usedIn.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Verified Project Usage
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSkill.usedIn.map((p) => (
                      <span
                        key={p}
                        className="mono rounded-lg border border-border bg-secondary/60 px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
                <button
                  type="button"
                  onClick={() => viewProjectsForSkill(selectedSkill.name)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-xs"
                >
                  <Sparkles className="size-3.5" />
                  <span>Show Projects with {selectedSkill.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80"
                >
                  Close
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
