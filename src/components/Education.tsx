import { GraduationCap, Award, BookOpen, CheckCircle2, Building2, Calendar } from "lucide-react";
import { useDynamicEducation } from "@/hooks/usePortfolioData";
import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";

export function Education() {
  const { education } = useDynamicEducation();

  return (
    <Section id="education">
      <SectionHeading
        number="05"
        eyebrow="Academic Background"
        title="Education & structured training."
        desc="Formal computer science university education, core systems coursework, and verified development bootcamps."
      />

      {/* Featured Current Degree Card */}
      <Reveal className="mb-10 relative overflow-hidden rounded-3xl border border-cyan/40 bg-gradient-to-br from-cyan/10 via-card/85 to-violet/10 p-6 sm:p-8 backdrop-blur-md shadow-xl">
        <div
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ background: "var(--gradient-brand)" }}
        />
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="mono text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                Current Degree Program (Undergraduate)
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">
              B.Sc. in Computer Science &amp; Engineering
            </h3>
            <p className="text-xs sm:text-sm text-primary font-medium flex items-center gap-1.5">
              <Building2 className="size-4 shrink-0" />
              Bangladesh Army International University of Science and Technology (BAIUST)
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 md:max-w-xs justify-start md:justify-end">
            {[
              "Data Structures & Algorithms",
              "Object-Oriented Programming (C++)",
              "Database Management Systems",
              "Operating Systems",
              "Software Engineering",
            ].map((c) => (
              <span
                key={c}
                className="mono rounded-lg border border-border/80 bg-secondary/50 px-2.5 py-1 text-[10px] font-medium text-foreground"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Academic Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l border-border/70 space-y-8 ml-3 sm:ml-4">
        {education.map((e, idx) => {
          const isActive = e.status === "active";
          return (
            <Reveal key={e.title + e.year} delay={idx * 0.05}>
              <div className="relative group">
                {/* Node point */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 size-4 rounded-full border-2 bg-background transition-colors ${
                    isActive
                      ? "border-emerald-400 bg-emerald-400/20"
                      : "border-border group-hover:border-primary"
                  }`}
                />

                <div className="rounded-2xl border border-border/70 bg-card/60 p-5 sm:p-6 backdrop-blur-sm transition-all group-hover:border-primary/40 group-hover:bg-card/90">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="mono text-xs font-bold text-primary">{e.year}</span>
                    <span className="mono rounded bg-secondary/70 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground border border-border/60">
                      {e.kind || "Academic"}
                    </span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-foreground">{e.title}</h4>
                  <p className="mono text-xs font-semibold text-primary/80 mt-0.5">{e.org}</p>

                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {e.body}
                  </p>

                  {e.highlight && (
                    <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-300 font-medium flex items-center gap-2">
                      <Award className="size-3.5 shrink-0 text-amber-400" />
                      <span>{e.highlight}</span>
                    </div>
                  )}

                  {e.tags && e.tags.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-1">
                      {e.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="mono rounded bg-secondary/50 px-2 py-0.5 text-[10px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
