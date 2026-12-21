import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Eye, Mail, MapPin, Phone, ShieldCheck, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "@/data/portfolio";
import footerPortrait from "@/assets/footer-portrait.jpg";
import { getPortfolioVisitStatsFn } from "@/functions/public-actions";
import { GithubIcon, LinkedinIcon, FacebookIcon, WhatsappIcon } from "./BrandIcons";

const HIGHLIGHTS = [
  "Full-Stack React, Next.js, TypeScript & Node.js",
  "6th Place — SUST CSE Carnival 2026 (700+ Teams)",
  "Production-Grade Architecture, Auth & Testing",
  "Open for Software Engineering Roles & Contracts",
];

interface VisitSummary {
  lastYear: number;
  last30Days: number;
  today: number;
}

export function Footer() {
  const [visits, setVisits] = useState<VisitSummary>({
    lastYear: 0,
    last30Days: 0,
    today: 0,
  });

  useEffect(() => {
    let active = true;

    getPortfolioVisitStatsFn()
      .then((res) => {
        if (active && res) {
          setVisits({
            lastYear: res.lastYear,
            last30Days: res.last30Days,
            today: res.today,
          });
        }
      })
      .catch(() => {});

    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent<VisitSummary>).detail;
      if (detail && typeof detail.lastYear === "number") {
        setVisits({
          lastYear: detail.lastYear,
          last30Days: detail.last30Days,
          today: detail.today,
        });
      }
    };

    window.addEventListener("portfolio_visits_updated", onUpdated);
    return () => {
      active = false;
      window.removeEventListener("portfolio_visits_updated", onUpdated);
    };
  }, []);

  return (
    <footer className="bg-cosmic relative overflow-hidden border-t border-white/10 pt-20 pb-12 text-white">
      <div className="mx-auto max-w-6xl px-5">
        {/* Top CTA Banner + Live 1-Year Portfolio Visits */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden grid grid-cols-1 items-center gap-10 rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-purple-500/[0.06] p-7 sm:p-10 shadow-[0_24px_70px_rgba(9,5,18,0.55)] backdrop-blur-xl lg:grid-cols-[1.25fr_0.75fr]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/60 to-transparent"
          />

          <div>
            <ul className="space-y-2.5 text-sm text-purple-100/85">
              {HIGHLIGHTS.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="flex items-center gap-2.5"
                >
                  <ArrowUpRight className="size-4 shrink-0 text-amber-400" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-baseline gap-3">
              <span className="text-xl sm:text-2xl font-bold text-white">Ready to Ship</span>
              <span className="text-3xl sm:text-4xl font-extrabold text-amber-400">
                Production Software
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="btn-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold shadow-lg shadow-fuchsia-500/25"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="size-4" />
              </a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open_resume_modal"))}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View Resume
              </button>
            </div>
          </div>

          {/* Right Column: Portrait Photo Frame + Last 1 Year Visit Counter */}
          <div className="flex flex-col items-center justify-center gap-5" style={{ perspective: 900 }}>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ rotateY: 10, rotateX: -6, scale: 1.04 }}
              className="relative size-44 sm:size-48 rounded-[36px] border border-white/25 bg-gradient-to-br from-violet-500/30 via-fuchsia-500/20 to-amber-400/25 p-1.5 shadow-[0_0_80px_rgba(168,85,247,0.35)] backdrop-blur-xl"
            >
              <div className="h-full w-full overflow-hidden rounded-[30px] bg-[#120922]">
                <img
                  src={footerPortrait}
                  alt={profile.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#120922] px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest text-fuchsia-300 shadow-lg">
                FDE · Full Stack
              </div>
            </motion.div>

            {/* Live Last 1 Year Portfolio Views Counter */}
            <div className="w-full max-w-[270px] rounded-2xl border border-white/15 bg-[#120922]/85 px-4 py-3.5 shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-purple-200/80">
                  <Eye className="size-3.5 text-fuchsia-400" />
                  Last 1 Year Visits
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE
                </span>
              </div>

              <div className="mt-2 flex items-baseline justify-between gap-2">
                <span className="text-2xl font-black tracking-tight text-white">
                  {visits.lastYear.toLocaleString()}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-300">
                  <TrendingUp className="size-3" />
                  {visits.today} today · {visits.last30Days} / 30d
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Giant Outlined Watermark */}
        <div
          aria-hidden
          className="mt-16 mb-10 select-none overflow-hidden text-center text-4xl font-black uppercase tracking-wider sm:text-6xl lg:text-7xl footer-watermark"
        >
          {profile.name}
        </div>

        {/* Bottom 3-Column Grid */}
        <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-10 md:grid-cols-[1.2fr_0.9fr_0.9fr]">
          <div className="space-y-4">
            <div className="space-y-2 text-xs text-purple-100/80">
              <div className="flex items-center gap-2">
                <MapPin className="size-3.5 text-fuchsia-400" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-3.5 text-fuchsia-400" />
                <a href={`mailto:${profile.email}`} className="hover:text-white">
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-purple-400/25 bg-gradient-to-r from-violet-700/70 via-purple-600/60 to-fuchsia-600/60 p-4 shadow-lg">
              <p className="text-[11px] font-medium text-purple-100">
                Direct WhatsApp / Call for Opportunities
              </p>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-2 text-base font-extrabold text-white hover:underline"
              >
                <Phone className="size-4" />
                <span>{profile.phone}</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-3">Explore</h3>
            <ul className="space-y-2 text-xs text-purple-100/75">
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Shipped Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-white transition-colors">
                  Technical Stack
                </a>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link to="/now" className="hover:text-white transition-colors">
                  What I&apos;m Doing Now
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1 text-purple-300/80 hover:text-white transition-colors"
                >
                  <ShieldCheck className="size-3" /> Admin CMS
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-3">Connect</h3>
            <ul className="space-y-2 text-xs text-purple-100/75">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <GithubIcon className="size-3.5" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <LinkedinIcon className="size-3.5" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={profile.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <FacebookIcon className="size-3.5" /> Facebook
                </a>
              </li>
              <li>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <WhatsappIcon className="size-3.5" /> WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-purple-200/60">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span className="font-mono">Built with TanStack Start · TypeScript · Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
