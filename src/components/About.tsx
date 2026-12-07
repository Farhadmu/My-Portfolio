import { useState } from "react";
import { profile } from "@/data/portfolio";
import { useProfileConfig } from "@/hooks/usePortfolioData";
import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import {
  Code2,
  Binary,
  Compass,
  Cpu,
  Terminal,
  Layers,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Trophy,
} from "lucide-react";
import { sound } from "@/lib/sound";

const problemSolvingWorkflow = [
  {
    step: "01",
    title: "Deconstruct the Root Problem",
    subtitle: "Identify constraints before writing a line of code",
    body: "Whether it's an algorithmic challenge in C++ or a user workflow in Next.js, I start by isolating edge cases, expected inputs/outputs, and failure scenarios. Understanding data boundaries prevents 80% of downstream bugs.",
  },
  {
    step: "02",
    title: "Define Typed Contracts First",
    subtitle: "Schemas, interfaces, and state machines",
    body: "Before writing UI components, I model database schemas and TypeScript interfaces. In FixItNow, defining the 5-step booking state machine upfront kept customer, technician, and admin dashboards perfectly synchronized.",
  },
  {
    step: "03",
    title: "Ship Incrementally & Verify",
    subtitle: "Working prototypes over monolithic builds",
    body: "I build the core data flow first, verify it with real API responses, then refine the UI and responsive details. During the 24-hour SUST CSE Carnival hackathon, this staged approach allowed our team to deliver a working AI platform under a ticking clock.",
  },
  {
    step: "04",
    title: "Profile, Test & Refactor",
    subtitle: "Performance, accessibility, and maintainability",
    body: "I inspect bundle sizes, remove unnecessary client re-renders, verify keyboard navigation and ARIA tags, and ensure the codebase remains clean enough that another developer can pick it up without friction.",
  },
];

const pillars = [
  {
    icon: Binary,
    title: "Algorithmic Fundamentals",
    body: "Daily DSA practice in C++ covering graph traversals, trees, and dynamic programming to develop structural thinking.",
  },
  {
    icon: Layers,
    title: "Modern Web Engineering",
    body: "Building fast, accessible frontends with React, Next.js App Router, and Tailwind CSS backed by Node.js and MongoDB/PostgreSQL.",
  },
  {
    icon: Trophy,
    title: "Hackathon Tested",
    body: "6th place nationwide at SUST CSE Carnival '26 out of 700+ teams — proving composure and rapid prototyping under high pressure.",
  },
  {
    icon: Terminal,
    title: "Linux-First Tooling",
    body: "Garuda/Arch Linux as daily driver. Comfortable with the shell, Git workflows, and deployment automation.",
  },
];

export function About() {
  const [activeStep, setActiveStep] = useState(0);
  const profileConfig = useProfileConfig();

  return (
    <Section id="about">
      <SectionHeading
        number="01"
        eyebrow="Background & Mindset"
        title="Who I am & how I approach engineering."
        desc="A transparent look into my background as a Computer Science undergraduate at BAIUST, how I learn, and how I turn technical problems into working software."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
        {/* Left Column: Personal Narrative */}
        <Reveal className="space-y-6">
          <div className="rounded-3xl border border-border/80 bg-card/60 p-6 sm:p-8 backdrop-blur-sm space-y-4">
            <h3 className="text-xl font-bold text-foreground sm:text-2xl">
              From competitive problem solving to shipped full-stack products.
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              I am an undergraduate Computer Science &amp; Engineering student at{" "}
              <strong className="text-foreground font-semibold">
                Bangladesh Army International University of Science and Technology (BAIUST)
              </strong>
              . My path in software started with a fascination for core computer science: how data
              is represented in memory, how algorithms achieve optimal time complexity, and how code
              translates into interactive systems.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              While university coursework gives me a solid footing in data structures, algorithms,
              operating systems, and database architecture, I spend my evenings building real-world
              web software. I believe strong engineers are not defined solely by theory or solely by
              frameworks—they bridge both.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              In July 2026, my team competed in the{" "}
              <strong className="text-foreground font-semibold">
                SUST CSE Carnival National Hackathon
              </strong>
              . Out of 700+ teams registered across Bangladesh, we advanced through the prelims into
              the onsite 24-hour hackathon, reached the final 15, and secured{" "}
              <strong className="text-primary font-semibold">6th place overall</strong>. That
              experience reinforced my love for rapid, calm execution and shipping software that
              works when it counts.
            </p>

            {/* Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border/50">
              {pillars.map((p, idx) => {
                const I = p.icon;
                const pillarColors = [
                  "border-cyan/30 hover:border-cyan/70 bg-cyan/5 [&_span]:bg-cyan/15 [&_span]:text-cyan",
                  "border-violet/30 hover:border-violet/70 bg-violet/5 [&_span]:bg-violet/15 [&_span]:text-violet",
                  "border-amber/30 hover:border-amber/70 bg-amber/5 [&_span]:bg-amber/15 [&_span]:text-amber",
                  "border-lime/30 hover:border-lime/70 bg-lime/5 [&_span]:bg-lime/15 [&_span]:text-lime",
                ][idx % 4];
                return (
                  <div
                    key={p.title}
                    className={`rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 ${pillarColors}`}
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <span className="grid size-7 place-items-center rounded-lg">
                        <I className="size-4" />
                      </span>
                      <h4 className="text-xs font-bold text-foreground">{p.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{p.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Right Column: Problem-Solving Methodology (Interactive Walkthrough) */}
        <Reveal delay={0.1} className="space-y-5">
          <div className="rounded-3xl border border-border/80 bg-card/60 p-6 sm:p-7 backdrop-blur-sm">
            <div className="flex items-center justify-between pb-4 border-b border-border/50 mb-4">
              <div>
                <p className="mono text-[10px] uppercase font-bold text-primary tracking-widest">
                  Engineering Practice
                </p>
                <h3 className="text-lg font-bold text-foreground">
                  My Problem-Solving Methodology
                </h3>
              </div>
              <Compass className="size-5 text-primary/70" />
            </div>

            <p className="text-xs text-muted-foreground mb-4">
              Here is the disciplined four-stage cycle I use whenever tackling a project or complex
              bug:
            </p>

            {/* Stepper Tabs */}
            <div className="space-y-2.5">
              {problemSolvingWorkflow.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={item.step}
                    onClick={() => {
                      sound.click();
                      setActiveStep(idx);
                    }}
                    className={`cursor-pointer rounded-2xl border p-4 transition-all duration-300 ${
                      isActive
                        ? "border-primary/60 bg-secondary/70 shadow-sm"
                        : "border-border/60 bg-secondary/20 hover:border-border hover:bg-secondary/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`mono text-xs font-bold px-2 py-0.5 rounded-md ${
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {item.step}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-foreground">
                          {item.title}
                        </h4>
                      </div>
                      <span className="text-[10px] mono text-muted-foreground/80">
                        {item.subtitle}
                      </span>
                    </div>

                    {isActive && (
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground border-t border-border/40 pt-2.5 animate-in fade-in">
                        {item.body}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Personal Environment Meta */}
            <div className="mt-6 rounded-2xl border border-border/60 bg-secondary/40 p-4">
              <h4 className="mono text-[11px] font-bold uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
                <Terminal className="size-3.5" /> Development Environment &amp; Daily Drivers
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                <div>
                  <span className="text-foreground font-semibold">Primary OS:</span> Garuda Linux
                  (Arch)
                </div>
                <div>
                  <span className="text-foreground font-semibold">Editor:</span> VS Code &amp;
                  Terminal
                </div>
                <div>
                  <span className="text-foreground font-semibold">Languages:</span> C++, JS, TS
                </div>
                <div>
                  <span className="text-foreground font-semibold">Version Control:</span> Git &amp;
                  GitHub
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
