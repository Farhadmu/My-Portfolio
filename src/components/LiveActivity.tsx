import { ArrowUpRight, Rss, Clock, CheckCircle2 } from "lucide-react";
import { currentlyBuilding } from "@/data/portfolio";
import { useDynamicBlogs } from "@/hooks/usePortfolioData";
import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import { Link } from "@tanstack/react-router";

export function LiveActivity() {
  const { blogs } = useDynamicBlogs();
  const latestBlogs = blogs.slice(0, 3);

  return (
    <Section id="activity">
      <SectionHeading
        number="09"
        eyebrow="Continuous Learning & Activity"
        title="Current engineering focus & technical notes."
        desc="What I am actively building, learning, and writing about—distinguishing ongoing work from completed projects."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr] items-start">
        {/* Left: Active Learning & Development Focus */}
        <Reveal>
          <div className="rounded-3xl border border-border/80 bg-card/60 p-6 sm:p-7 backdrop-blur-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border/50">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="mono text-xs font-bold uppercase tracking-wider text-foreground">
                  Active Learning &amp; Sprints
                </span>
              </div>
              <span className="mono rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-500/20">
                In Progress
              </span>
            </div>

            <div className="space-y-4">
              {currentlyBuilding.map((item, i) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border/60 bg-secondary/30 p-4 transition-colors hover:border-primary/40"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm font-bold text-foreground">{item.title}</h4>
                    <span className="mono text-[10px] font-semibold text-primary">
                      Focus #{i + 1}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground mono">
              <span>Status: Active</span>
              <span className="text-emerald-400">● Consistent Progress</span>
            </div>
          </div>
        </Reveal>

        {/* Right: Technical Notes & Published Articles */}
        <Reveal delay={0.08}>
          <div className="rounded-3xl border border-border/80 bg-card/60 p-6 sm:p-7 backdrop-blur-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-border/50">
              <div className="flex items-center gap-2">
                <Rss className="size-4 text-primary" />
                <span className="mono text-xs font-bold uppercase tracking-wider text-foreground">
                  Technical Articles &amp; Writeups
                </span>
              </div>
              <Link
                to="/blog"
                className="mono text-xs text-primary hover:underline flex items-center gap-1 font-semibold"
              >
                All articles ↗
              </Link>
            </div>

            <div className="space-y-3">
              {latestBlogs.map((post) => (
                <Link
                  key={post.id || post.title}
                  to="/blog"
                  hash={post.slug}
                  className="group block rounded-2xl border border-border/60 bg-secondary/25 p-4 transition-all hover:border-primary/50 hover:bg-secondary/50"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="mono text-[10px] rounded bg-primary/10 px-2 py-0.5 text-primary font-semibold">
                      {post.category || "Web Engineering"}
                    </span>
                    <span className="mono text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="size-3" /> {post.readTime || "4 min"}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h4>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
