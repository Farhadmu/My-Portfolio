import { Trophy, Award, BadgeCheck, Quote, CheckCircle2, Star } from "lucide-react";
import { useDynamicTestimonials, useDynamicCertificates } from "@/hooks/usePortfolioData";
import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import { Icon } from "./Icon";

export function Credibility() {
  const { testimonials } = useDynamicTestimonials();
  const { certificates } = useDynamicCertificates();

  return (
    <Section id="credibility">
      <SectionHeading
        number="08"
        eyebrow="Evidence & Distinctions"
        title="Verified achievements & peer feedback."
        desc="Concrete milestones from competitive hackathons, coursework distinctions, and genuine collaboration feedback."
      />

      {/* Verified Distinctions & Awards Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] items-start mb-10">
        {/* Left: Certifications & Competitions */}
        <Reveal>
          <div className="rounded-3xl border border-border/80 bg-card/60 p-6 sm:p-7 backdrop-blur-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border/50">
              <h3 className="mono text-xs uppercase font-bold text-muted-foreground tracking-wider flex items-center gap-2">
                <Trophy className="size-4 text-amber-400" /> Verified Honors &amp; Certifications
              </h3>
              <span className="mono text-[10px] text-primary">Academic &amp; Competitive</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {certificates.map((c) => (
                <div
                  key={c.id || c.title}
                  className="rounded-2xl border border-border/70 bg-secondary/30 p-4 transition-all hover:border-primary/40 hover:bg-secondary/60"
                >
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary border border-primary/20">
                      <Icon name={c.icon || "award"} className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                        {c.title}
                      </h4>
                      <p className="mono text-[11px] text-primary/80 mt-1">{c.issuer}</p>
                      <span className="mono text-[10px] text-muted-foreground mt-0.5 block">
                        {c.date}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right: Hackathon Milestone Card */}
        <Reveal delay={0.08}>
          <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-card/70 to-card/60 p-6 sm:p-7 backdrop-blur-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="mono text-[11px] font-bold uppercase tracking-wider text-amber-400">
                Key Competitive Milestone
              </span>
            </div>

            <h3 className="text-lg font-bold text-foreground">
              6th Place · SUST CSE Carnival National Hackathon '26
            </h3>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Competed with <strong className="text-foreground">Team Zero_Bug_zone</strong> among
              700+ registered teams across universities in Bangladesh. Cleared the preliminary round
              into the top 50, built and shipped the "Super Agent Liquidity Risk Intelligence"
              platform during an intensive 24-hour onsite hackathon, and placed 6th nationwide in
              the final defense.
            </p>

            <div className="pt-2 border-t border-border/40 flex items-center justify-between text-xs mono">
              <span className="text-muted-foreground">Team Zero_Bug_zone</span>
              <span className="text-amber-400 font-semibold">24h Onsite Finalist</span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Peer & Mentor Feedback */}
      <Reveal delay={0.12}>
        <div className="rounded-3xl border border-border/80 bg-card/60 p-6 sm:p-7 backdrop-blur-sm">
          <div className="flex items-center justify-between pb-3 border-b border-border/50 mb-5">
            <h3 className="mono text-xs uppercase font-bold text-muted-foreground tracking-wider flex items-center gap-2">
              <Quote className="size-4 text-primary" /> Peer &amp; Supervisor Feedback
            </h3>
            <span className="mono text-[10px] text-muted-foreground">Collaboration Reviews</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {testimonials.map((t) => (
              <div
                key={t.id || t.name}
                className="flex flex-col justify-between rounded-2xl border border-border/70 bg-secondary/25 p-5 transition-all hover:border-primary/40"
              >
                <div>
                  <Quote className="size-4 text-primary/40 mb-2.5" />
                  <p className="text-xs sm:text-sm text-foreground/90 italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="mt-4 border-t border-border/40 pt-3 flex items-center gap-2.5">
                  <div className="size-8 rounded-full bg-primary/10 text-primary font-bold text-xs grid place-items-center border border-primary/20">
                    {t.name.slice(0, 1)}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">{t.name}</p>
                    <p className="mono text-[10px] text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
