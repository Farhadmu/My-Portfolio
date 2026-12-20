import { useState } from "react";
import { ArrowLeft, ArrowRight, Award, Star, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useDynamicTestimonials, useDynamicCertificates } from "@/hooks/usePortfolioData";
import { sound } from "@/lib/sound";
import { SectionDivider, SectionEyebrow } from "./Section";

const MARQUEE_ITEMS = [
  "React 19",
  "Next.js 15",
  "TypeScript",
  "TanStack Start",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "Tailwind CSS",
  "SUST CSE Carnival",
  "FlyRank AI",
  "Programming Hero",
];

const BADGE_COLORS = [
  "bg-emerald-500 text-white",
  "bg-purple-600 text-white",
  "bg-rose-500 text-white",
  "bg-sky-600 text-white",
];

const carouselVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 120 : -120,
    opacity: 0,
    rotateY: dir > 0 ? 14 : -14,
    scale: 0.94,
  }),
  center: {
    x: 0,
    opacity: 1,
    rotateY: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -120 : 120,
    opacity: 0,
    rotateY: dir > 0 ? -14 : 14,
    scale: 0.94,
  }),
};

export function Credibility() {
  const { testimonials } = useDynamicTestimonials();
  const { certificates } = useDynamicCertificates();
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const prev = () => {
    sound.click();
    setDirection(-1);
    setActiveIdx((i) => (certificates.length ? (i - 1 + certificates.length) % certificates.length : 0));
  };

  const next = () => {
    sound.click();
    setDirection(1);
    setActiveIdx((i) => (certificates.length ? (i + 1) % certificates.length : 0));
  };

  const currentCert = certificates[activeIdx];

  return (
    <section id="credibility" className="bg-lavender-grid relative overflow-hidden py-24 sm:py-32">
      {/* Horizontal Partner & Stack Marquee */}
      <div className="mb-20 border-y border-purple-200/70 dark:border-white/10 bg-white/75 dark:bg-[#120a22]/80 py-5 backdrop-blur-sm overflow-hidden">
        <div className="animate-marquee flex items-center gap-6">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="rounded-xl border border-purple-100 dark:border-white/10 bg-white dark:bg-[#1a1030] px-6 py-3 text-sm font-extrabold tracking-tight text-foreground shadow-xs whitespace-nowrap"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5">
        {/* 3D Perspective Directional Carousel */}
        {certificates.length > 0 && currentCert && (
          <div className="mx-auto mb-24 max-w-3xl text-center" style={{ perspective: 1100 }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${currentCert.title}-${activeIdx}`}
                custom={direction}
                variants={carouselVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "spring", stiffness: 240, damping: 24 }}
                className="relative mx-auto rounded-3xl border border-purple-200/80 dark:border-white/15 bg-gradient-to-br from-[#190b2e] via-[#2b1055] to-[#120922] p-8 sm:p-12 text-white shadow-2xl"
              >
                <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold text-amber-300">
                  <Trophy className="size-3.5" />
                  <span>{currentCert.issuer}</span>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold sm:text-3xl">{currentCert.title}</h3>
                <p className="mt-2 font-mono text-xs text-purple-200/80">{currentCert.date}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-center gap-3">
              <motion.button
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={prev}
                aria-label="Previous achievement"
                className="grid size-10 place-items-center rounded-xl border border-purple-200 dark:border-white/15 bg-white dark:bg-white/5 text-foreground shadow-xs hover:bg-purple-50 dark:hover:bg-white/10"
              >
                <ArrowLeft className="size-4" />
              </motion.button>
              <span className="font-mono text-xs font-bold text-muted-foreground">
                {activeIdx + 1} / {certificates.length}
              </span>
              <motion.button
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={next}
                aria-label="Next achievement"
                className="grid size-10 place-items-center rounded-xl border border-purple-200 dark:border-white/15 bg-white dark:bg-white/5 text-foreground shadow-xs hover:bg-purple-50 dark:hover:bg-white/10"
              >
                <ArrowRight className="size-4" />
              </motion.button>
            </div>
          </div>
        )}

        {/* Gradient Headline + Staggered Testimonial Grid */}
        <SectionDivider tone="light" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-16 max-w-2xl text-center"
        >
          <SectionEyebrow index="08" label="Social Proof & Impact" tone="light" className="mb-4" />
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Trusted by Mentors,{" "}
            <span className="text-brand-gradient">Peers &amp; Teams</span>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Recommendations, peer feedback, and verified milestones from mentors and collaborators.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.div
              key={`${t.name}-${idx}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="flex flex-col justify-between rounded-3xl border border-purple-100 dark:border-white/10 bg-white/95 dark:bg-[#140c26]/90 p-6 shadow-md transition-shadow hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                      BADGE_COLORS[idx % BADGE_COLORS.length]
                    }`}
                  >
                    Verified
                  </span>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="size-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-purple-100 dark:border-white/10 pt-4">
                <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-xs font-bold text-white">
                  {t.name.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <div className="text-xs font-extrabold text-foreground">{t.name}</div>
                  <div className="text-[11px] text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}

          {certificates.slice(0, 3).map((c, idx) => (
            <motion.div
              key={`${c.title}-${idx}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (testimonials.length + idx) * 0.08 }}
              whileHover={{ y: -5 }}
              className="flex flex-col justify-between rounded-3xl border border-purple-100 dark:border-white/10 bg-white/95 dark:bg-[#140c26]/90 p-6 shadow-md transition-shadow hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 dark:bg-amber-500/20 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                    <Award className="size-3" /> Credential
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">{c.date}</span>
                </div>
                <h3 className="mt-4 text-base font-extrabold text-foreground">{c.title}</h3>
              </div>
              <p className="mt-4 border-t border-purple-100 dark:border-white/10 pt-3 text-xs font-semibold text-primary">
                {c.issuer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
