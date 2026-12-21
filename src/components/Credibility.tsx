import { useEffect, useRef, useState } from "react";
import {
  Award,
  BadgeCheck,
  Calendar,
  ExternalLink,
  Maximize2,
  Mouse,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import { useDynamicCertificates } from "@/hooks/usePortfolioData";
import type { DynamicCertificate } from "@/lib/supabase";
import { sound } from "@/lib/sound";
import { SectionEyebrow } from "./Section";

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

const BADGE_STYLES: Record<string, string> = {
  Excellence: "from-violet-600 via-fuchsia-500 to-amber-500 text-white",
  Blackbelt: "from-amber-400 via-orange-500 to-rose-500 text-slate-950",
  Hackathon: "from-fuchsia-600 via-purple-600 to-indigo-600 text-white",
  Recommendation: "from-emerald-500 via-teal-500 to-cyan-600 text-white",
};

function getBadgeStyle(badge?: string): string {
  if (!badge) return "from-violet-600 to-fuchsia-600 text-white";
  return BADGE_STYLES[badge] ?? "from-violet-600 to-fuchsia-600 text-white";
}

const spotlightVariants = {
  enter: (dir: number) => ({
    y: dir > 0 ? 48 : -48,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    y: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    y: dir > 0 ? -48 : 48,
    opacity: 0,
    scale: 0.97,
  }),
};

export function Credibility() {
  const { certificates } = useDynamicCertificates();
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxCert, setLightboxCert] = useState<DynamicCertificate | null>(null);

  const total = certificates.length;
  const safeIdx = total > 0 ? Math.min(activeIdx, total - 1) : 0;
  const currentCert = certificates[safeIdx];

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (total <= 1) return;
    const clamped = Math.max(0, Math.min(0.9999, latest));
    const nextIdx = Math.min(total - 1, Math.floor(clamped * total));
    setActiveIdx((prev) => {
      if (prev !== nextIdx) {
        setDirection(nextIdx > prev ? 1 : -1);
      }
      return nextIdx;
    });
  });

  useEffect(() => {
    if (!lightboxCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxCert]);

  const openLightbox = (cert: DynamicCertificate) => {
    sound.pop();
    setLightboxCert(cert);
  };

  return (
    <section
      id="credibility"
      className="bg-lavender-grid relative overflow-x-clip pt-20 pb-10 sm:pt-24"
    >
      {/* Horizontal Partner & Stack Marquee */}
      <div className="border-y border-purple-200/70 dark:border-white/10 bg-white/75 dark:bg-[#120a22]/80 py-5 backdrop-blur-sm overflow-hidden">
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

      {total === 0 ? (
        <div className="mx-auto max-w-6xl px-5 py-24">
          <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-purple-300 dark:border-white/20 bg-white/70 dark:bg-white/5 p-10 text-center">
            <Award className="mx-auto size-10 text-fuchsia-500" />
            <p className="mt-3 text-sm font-semibold text-muted-foreground">
              No certificates added yet. Add credentials from the Admin CMS.
            </p>
          </div>
        </div>
      ) : (
        /* Scroll-Driven Sticky Certificate Showcase */
        <div
          ref={scrollTrackRef}
          style={{ height: `${Math.max(120, total * 95)}vh` }}
          className="relative"
        >
          <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-center overflow-hidden py-4 sm:py-6">
            <div className="mx-auto w-full max-w-6xl px-5">
              {/* Section Header */}
              <div className="mx-auto max-w-3xl text-center">
                <SectionEyebrow
                  index="08"
                  label="Verified Certificates & Honors"
                  tone="light"
                  className="mb-2"
                />
                <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Certified Credentials &amp;{" "}
                  <span className="text-brand-gradient">Official Recognition</span>
                </h2>
                <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">
                  Scroll down to step through each verified certificate, Blackbelt distinction, and
                  hackathon honor.
                </p>
              </div>

              {/* Single Scroll-Switched Certificate Stage */}
              {currentCert && (
                <div className="mt-4 sm:mt-6">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={currentCert.id || `${currentCert.title}-${safeIdx}`}
                      custom={direction}
                      variants={spotlightVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ type: "spring", stiffness: 250, damping: 26 }}
                      className="relative overflow-hidden rounded-3xl border border-purple-200/80 dark:border-white/15 bg-gradient-to-br from-[#16092b] via-[#220e42] to-[#0f061d] p-4 sm:p-6 lg:p-7 text-white shadow-[0_24px_70px_rgba(24,9,49,0.45)]"
                    >
                      {/* Top Scroll Progress Bar inside Card */}
                      <div className="absolute top-0 inset-x-0 h-1 bg-white/10">
                        <motion.div
                          className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-amber-400"
                          animate={{ width: `${((safeIdx + 1) / total) * 100}%` }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        />
                      </div>

                      {/* Subtle ambient glow */}
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-fuchsia-500/20 blur-3xl"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-amber-400/15 blur-3xl"
                      />

                      <div className="relative grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-7">
                        {/* Left: Framed Certificate Image Preview */}
                        <div className="lg:col-span-6">
                          <button
                            type="button"
                            onClick={() => openLightbox(currentCert)}
                            className="group relative block w-full overflow-hidden rounded-2xl border border-white/20 bg-black/40 p-2 shadow-2xl transition-transform duration-300 hover:scale-[1.015] focus:outline-none"
                          >
                            {currentCert.image ? (
                              <div className="relative h-[200px] sm:h-[260px] lg:h-[310px] w-full overflow-hidden rounded-xl bg-zinc-950">
                                <img
                                  src={currentCert.image}
                                  alt={currentCert.title}
                                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                                <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/50 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-slate-950 shadow-lg">
                                    <Maximize2 className="size-3.5" />
                                    Inspect Certificate
                                  </span>
                                </div>
                              </div>
                            ) : (
                              <div className="flex h-[200px] sm:h-[260px] lg:h-[310px] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-violet-950/90 to-slate-950 p-6 text-center">
                                <Trophy className="size-12 text-amber-400" />
                                <span className="mt-3 font-mono text-xs uppercase tracking-widest text-purple-200">
                                  Verified Credential
                                </span>
                              </div>
                            )}
                          </button>
                        </div>

                        {/* Right: Metadata & Scroll Progress Status */}
                        <div className="flex flex-col justify-between lg:col-span-6">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-md ${getBadgeStyle(
                                  currentCert.badge,
                                )}`}
                              >
                                <Sparkles className="size-3" />
                                {currentCert.badge || "Verified"}
                              </span>

                              {currentCert.credentialId && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-purple-100">
                                  <ShieldCheck className="size-3 text-emerald-400" />
                                  ID: {currentCert.credentialId}
                                </span>
                              )}
                            </div>

                            <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight sm:text-2xl">
                              {currentCert.title}
                            </h3>

                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-purple-200/90">
                              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                                <BadgeCheck className="size-3.5" />
                                {currentCert.issuer}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-purple-200/75">
                                <Calendar className="size-3.5" />
                                {currentCert.date}
                              </span>
                            </div>

                            {currentCert.summary && (
                              <p className="mt-3 line-clamp-3 text-xs sm:text-sm leading-relaxed text-purple-100/80">
                                {currentCert.summary}
                              </p>
                            )}

                            {currentCert.skills && currentCert.skills.length > 0 && (
                              <div className="mt-3.5 flex flex-wrap gap-1.5">
                                {currentCert.skills.map((skill) => (
                                  <span
                                    key={skill}
                                    className="rounded-lg border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[10px] font-medium text-purple-100"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Footer: Full-Res Action & Scroll Step Indicator (No Arrows) */}
                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => openLightbox(currentCert)}
                                className="btn-brand-gradient inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold shadow-lg"
                              >
                                <Maximize2 className="size-3.5" />
                                <span>View Full Resolution</span>
                              </button>
                              {currentCert.verifyUrl && (
                                <a
                                  href={currentCert.verifyUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
                                >
                                  <span>Verify</span>
                                  <ExternalLink className="size-3" />
                                </a>
                              )}
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1.5">
                                {certificates.map((cert, idx) => (
                                  <span
                                    key={cert.id || idx}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                      idx === safeIdx
                                        ? "w-6 bg-gradient-to-r from-fuchsia-400 to-amber-400"
                                        : "w-1.5 bg-white/25"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-purple-200">
                                <Mouse className="size-3.5 text-fuchsia-300" />
                                <span>
                                  {String(safeIdx + 1).padStart(2, "0")} /{" "}
                                  {String(total).padStart(2, "0")}
                                </span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Certificate Lightbox Modal */}
      <AnimatePresence>
        {lightboxCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxCert(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#120922] text-white shadow-2xl"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r px-2.5 py-0.5 text-[10px] font-bold uppercase ${getBadgeStyle(
                        lightboxCert.badge,
                      )}`}
                    >
                      {lightboxCert.badge || "Certificate"}
                    </span>
                    {lightboxCert.credentialId && (
                      <span className="font-mono text-[11px] text-purple-200/80">
                        {lightboxCert.credentialId}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 truncate text-sm sm:text-base font-bold">
                    {lightboxCert.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate preview"
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-rose-600 transition-colors"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* Lightbox Image */}
              <div className="flex-1 overflow-auto bg-zinc-950 p-3 sm:p-6 flex items-center justify-center">
                {lightboxCert.image ? (
                  <img
                    src={lightboxCert.image}
                    alt={lightboxCert.title}
                    className="max-h-[72vh] w-auto rounded-xl object-contain shadow-2xl"
                  />
                ) : (
                  <div className="py-20 text-center text-purple-200">
                    <Award className="mx-auto size-12 text-amber-400" />
                    <p className="mt-3 text-sm">{lightboxCert.title}</p>
                  </div>
                )}
              </div>

              {/* Lightbox Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/5 px-5 py-3 text-xs text-purple-200">
                <span>
                  Issued by <strong className="text-white">{lightboxCert.issuer}</strong> ·{" "}
                  {lightboxCert.date}
                </span>
                {lightboxCert.verifyUrl && (
                  <a
                    href={lightboxCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-fuchsia-300 hover:text-white"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
