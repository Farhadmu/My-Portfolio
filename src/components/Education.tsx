import { useRef, useState } from "react";
import { GraduationCap } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useDynamicEducation } from "@/hooks/usePortfolioData";
import { SectionEyebrow } from "./Section";

const CARD_GRADIENTS = [
  "from-[#1d4ed8] via-[#3b82f6]/80 to-[#ca8a04]/80",
  "from-[#0f766e] via-[#0d9488] to-[#083344]",
  "from-[#c2410c] via-[#ea580c] to-[#431407]",
  "from-[#4338ca] via-[#6d28d9] to-[#1e1b4b]",
];

export function Education() {
  const { education } = useDynamicEducation();
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!education.length) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const idx = Math.min(education.length - 1, Math.floor(clamped * education.length));
    setActiveIndex(idx);
  });

  if (!education.length) return null;

  const activeEdu = education[activeIndex] ?? education[0]!;

  return (
    <section
      ref={containerRef}
      id="education"
      aria-label="Education and Bootcamps"
      className="bg-cosmic relative h-[260vh] text-white"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden px-5 py-16">
        <div className="mx-auto w-full max-w-6xl">
          {/* Top Centered Header (matching education and bootcamp.mp4) */}
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionEyebrow index="05" label="Academic Foundation" tone="dark" />
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Academic Rigor &amp;
              <span className="block text-brand-gradient">Intensive Bootcamps</span>
            </h2>
          </div>

          {/* 3-Column Scroll-Pinned Stage */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.38fr_0.54fr_0.08fr]">
            {/* Left: Active Step Number & Summary */}
            <motion.div
              key={`${activeEdu.title}-${activeIndex}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center lg:text-left"
            >
              <div className="font-mono text-2xl font-extrabold text-amber-400">
                {String(activeIndex + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-2 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                {activeEdu.org}
              </h3>
              <p className="mt-2 font-mono text-xs font-semibold text-purple-200/75">
                {activeEdu.year} · {activeEdu.kind}
              </p>
            </motion.div>

            {/* Center: Stacked Card Deck */}
            <div className="relative mx-auto flex h-[360px] w-full max-w-[440px] items-center justify-center">
              {education.map((edu, idx) => {
                const diff = idx - activeIndex;
                const isPast = diff < 0;
                const isCurrent = diff === 0;
                const gradient = CARD_GRADIENTS[idx % CARD_GRADIENTS.length];

                // Cards ahead stack neatly above; past cards slide down & fade out
                const y = isPast ? 160 : diff * -34;
                const scale = isPast ? 1.04 : Math.max(0.78, 1 - diff * 0.06);
                const opacity = isPast ? 0 : Math.max(0.25, 1 - diff * 0.22);
                const zIndex = isPast ? 40 : 30 - diff * 5;

                return (
                  <motion.div
                    key={`${edu.title}-${idx}`}
                    onClick={() => setActiveIndex(idx)}
                    animate={{ y, scale, opacity }}
                    transition={{ type: "spring", stiffness: 220, damping: 24 }}
                    style={{ zIndex }}
                    className={`absolute inset-x-0 top-12 cursor-pointer overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br ${gradient} p-7 text-white shadow-[0_25px_70px_-15px_rgba(0,0,0,0.65)] backdrop-blur-md ${
                      isCurrent ? "ring-1 ring-white/30" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
                        <GraduationCap className="size-3.5" />
                        <span>{edu.kind}</span>
                      </span>
                      <span className="font-mono text-[11px] font-bold text-white/85">
                        {edu.year}
                      </span>
                    </div>

                    <h4 className="mt-5 text-xl font-extrabold leading-snug sm:text-2xl">
                      {edu.title}
                    </h4>

                    <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-white/90 sm:text-sm">
                      {edu.body}
                    </p>

                    {edu.tags && edu.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {edu.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg bg-black/25 px-2.5 py-1 text-[10px] font-semibold text-white/95"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Right: Golden Vertical Step Timeline */}
            <div className="hidden lg:flex flex-col items-center justify-center">
              <div className="relative flex flex-col items-center gap-8">
                <div
                  aria-hidden
                  className="absolute inset-y-1 w-[1.5px] bg-amber-400/35"
                />
                {education.map((edu, idx) => (
                  <button
                    key={`${edu.title}-dot-${idx}`}
                    type="button"
                    aria-label={`Jump to ${edu.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative z-10 rounded-full transition-all ${
                      idx === activeIndex
                        ? "size-3 bg-amber-400 shadow-[0_0_12px_#fbbf24]"
                        : "size-2 bg-amber-400/45 hover:bg-amber-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
