import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import { Code2, Layout, Server, Sparkles, ArrowRight } from "lucide-react";

const capabilities = [
  {
    icon: Layout,
    title: "Responsive Frontend Engineering",
    description:
      "Modern React and Next.js interfaces built with clean component composition, Tailwind CSS, accessible semantic markup, and fluid responsive design across all devices.",
    tags: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
  },
  {
    icon: Server,
    title: "Full-Stack Web Applications",
    description:
      "End-to-end applications connecting frontend state with Express/Node.js REST APIs, MongoDB or Firebase persistence, JWT session cookies, and third-party payment gateways like Stripe.",
    tags: ["Node.js", "Express", "MongoDB", "Stripe Checkout"],
  },
  {
    icon: Code2,
    title: "Code Quality & Performance Tuning",
    description:
      "Refactoring messy codebases into typed, maintainable architectures. Improving load times, optimizing client re-renders, and eliminating layout shifts.",
    tags: ["Clean Code", "Zod Validation", "Refactoring", "Git Workflows"],
  },
];

export function Services() {
  return (
    <Section id="services">
      <SectionHeading
        number="07"
        eyebrow="Collaboration & Capabilities"
        title="What I can contribute to a team or project."
        desc="Honest, grounded technical capabilities I bring to software teams, internships, and freelance engineering collaborations."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((c, i) => {
          const I = c.icon;
          const styles = [
            "border-cyan/30 hover:border-cyan/75 hover:shadow-[0_18px_40px_-15px_rgba(34,211,238,0.25)] [&_span.icon-box]:bg-cyan/15 [&_span.icon-box]:border-cyan/35 [&_span.icon-box]:text-cyan",
            "border-violet/30 hover:border-violet/75 hover:shadow-[0_18px_40px_-15px_rgba(167,139,250,0.25)] [&_span.icon-box]:bg-violet/15 [&_span.icon-box]:border-violet/35 [&_span.icon-box]:text-violet",
            "border-lime/30 hover:border-lime/75 hover:shadow-[0_18px_40px_-15px_rgba(74,222,128,0.25)] [&_span.icon-box]:bg-lime/15 [&_span.icon-box]:border-lime/35 [&_span.icon-box]:text-lime",
          ][i % 3];
          return (
            <Reveal key={c.title} delay={i * 0.06}>
              <div
                className={`flex h-full flex-col justify-between rounded-3xl border bg-card/75 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-card/95 ${styles}`}
              >
                <div>
                  <span className="icon-box grid size-11 place-items-center rounded-xl border mb-4">
                    <I className="size-5" />
                  </span>

                  <h3 className="text-base font-bold text-foreground">{c.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {c.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-border/40 pt-3">
                  <div className="flex flex-wrap gap-1">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="mono rounded bg-secondary/50 px-2 py-0.5 text-[10px] text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
