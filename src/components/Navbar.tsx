import { useState, useEffect, lazy, Suspense } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Menu,
  X,
  Sun,
  Moon,
  Globe,
  Sparkles,
  Bot,
  Layers,
  FolderKanban,
  Workflow,
  Cpu,
  Award,
  BookOpen,
  Clock,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import { useI18n } from "@/lib/i18n";
import { sound } from "@/lib/sound";

const AskFarhadAI = lazy(() =>
  import("@/components/AskFarhadAI").then((m) => ({ default: m.AskFarhadAI })),
);

const NAV_LINKS = [
  { id: "architecture", label: "Architecture", labelBn: "আর্কিটেকচার", icon: Layers },
  { id: "projects", label: "Projects", labelBn: "প্রজেক্ট", icon: FolderKanban },
  { id: "process", label: "Process", labelBn: "প্রসেস", icon: Workflow },
  { id: "skills", label: "Skills", labelBn: "স্কিলস", icon: Cpu },
  { id: "credibility", label: "Certificates", labelBn: "সার্টিফিকেট", icon: Award },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const { lang, setLanguage } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.location.pathname === "/") {
        const mid = window.innerHeight * 0.45;
        let current = "";
        for (const item of NAV_LINKS) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= mid) {
            current = item.id;
          }
        }
        setActiveSection(current);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const toggleTheme = () => {
    sound.click();
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("farhad_theme", next ? "dark" : "light");
    } catch {
      // ignore storage restrictions
    }
  };

  const toggleLang = () => {
    sound.click();
    setLanguage(lang === "en" ? "bn" : "en");
  };

  const goToSection = (id: string) => {
    sound.click();
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate({ to: "/" }).then(() => {
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const openAskFarhadAI = () => {
    sound.pop();
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("open_farhad_ai"));
  };

  return (
    <>
      {/* Desktop Right-Side Vertical Navbar */}
      <aside className="fixed right-3 top-1/2 z-50 hidden -translate-y-1/2 lg:block">
        <nav
          aria-label="Primary navigation"
          className={`flex flex-col rounded-3xl border border-white/15 bg-[#120922]/90 text-white backdrop-blur-xl transition-all duration-300 max-h-[calc(100vh-2rem)] overflow-y-auto ${
            collapsed ? "w-[62px] p-2 items-center" : "w-[196px] p-3"
          } ${
            scrolled
              ? "shadow-[0_14px_45px_rgba(9,5,18,0.68)] ring-1 ring-purple-500/25"
              : "shadow-[0_10px_30px_rgba(9,5,18,0.48)]"
          }`}
        >
          {/* Brand + Collapse Toggle */}
          <div
            className={`flex items-center pb-2.5 border-b border-white/10 ${
              collapsed ? "flex-col gap-2" : "justify-between gap-2"
            }`}
          >
            <Link
              to="/"
              onClick={() => sound.click()}
              title="Farhad.dev"
              className="flex items-center gap-2 group min-w-0"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 text-xs font-extrabold text-white shadow-md shadow-fuchsia-500/30 transition-transform group-hover:scale-105">
                {profile.initials}
              </span>
              {!collapsed && (
                <span className="truncate text-sm font-bold tracking-tight text-white">
                  Farhad<span className="text-fuchsia-400">.dev</span>
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setCollapsed((c) => !c);
              }}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="grid size-7 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-purple-100/80 transition-colors hover:bg-white/15 hover:text-white"
            >
              {collapsed ? (
                <ChevronLeft className="size-3.5" />
              ) : (
                <ChevronRight className="size-3.5" />
              )}
            </button>
          </div>

          {/* Navigation Links */}
          <ul className="my-2.5 flex w-full flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === "/" && activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => goToSection(item.id)}
                    title={lang === "bn" ? item.labelBn : item.label}
                    className={`flex w-full items-center rounded-xl text-xs font-medium transition-colors ${
                      collapsed ? "justify-center p-2.5" : "gap-2.5 px-2.5 py-2"
                    } ${
                      isActive
                        ? "bg-white/15 text-white shadow-sm ring-1 ring-fuchsia-400/30"
                        : "text-purple-100/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="size-3.5 shrink-0 text-fuchsia-300" />
                    {!collapsed && (
                      <span className="truncate">
                        {lang === "bn" ? item.labelBn : item.label}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}

            <li>
              <Link
                to="/blog"
                onClick={() => sound.click()}
                title={lang === "bn" ? "ব্লগ" : "Blog"}
                className={`flex w-full items-center rounded-xl text-xs font-medium transition-colors ${
                  collapsed ? "justify-center p-2.5" : "gap-2.5 px-2.5 py-2"
                } ${
                  location.pathname === "/blog"
                    ? "bg-white/15 text-white ring-1 ring-fuchsia-400/30"
                    : "text-purple-100/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <BookOpen className="size-3.5 shrink-0 text-fuchsia-300" />
                {!collapsed && <span>{lang === "bn" ? "ব্লগ" : "Blog"}</span>}
              </Link>
            </li>

            <li>
              <Link
                to="/now"
                onClick={() => sound.click()}
                title="Now"
                className={`flex w-full items-center rounded-xl text-xs font-medium transition-colors ${
                  collapsed ? "justify-center p-2.5" : "gap-2.5 px-2.5 py-2"
                } ${
                  location.pathname === "/now"
                    ? "bg-white/15 text-white ring-1 ring-fuchsia-400/30"
                    : "text-purple-100/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Clock className="size-3.5 shrink-0 text-fuchsia-300" />
                {!collapsed && <span>Now</span>}
              </Link>
            </li>

            {/* Ask Farhad AI Link */}
            <li className="pt-1">
              <button
                type="button"
                onClick={openAskFarhadAI}
                title="Ask Farhad AI"
                className={`flex w-full items-center rounded-xl border border-fuchsia-400/35 bg-gradient-to-r from-violet-600/35 via-fuchsia-600/25 to-purple-600/35 text-xs font-semibold text-white transition-all hover:border-fuchsia-400/70 hover:brightness-110 ${
                  collapsed ? "justify-center p-2.5" : "gap-2 px-2.5 py-2"
                }`}
              >
                <span className="relative flex size-3.5 shrink-0 items-center justify-center">
                  <Bot className="size-3.5 text-fuchsia-300" />
                </span>
                {!collapsed && (
                  <>
                    <span className="truncate">Ask Farhad AI</span>
                    <span className="ml-auto size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </>
                )}
              </button>
            </li>
          </ul>

          {/* Bottom Utility & CTA */}
          <div className="w-full space-y-2 border-t border-white/10 pt-2.5">
            <div
              className={`flex items-center gap-1.5 ${
                collapsed ? "flex-col" : "justify-between"
              }`}
            >
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                title={isDark ? "Light mode" : "Dark mode"}
                className={`grid size-8 place-items-center rounded-xl border border-white/15 bg-white/5 text-purple-100/80 transition-colors hover:bg-white/15 hover:text-white ${
                  !collapsed ? "flex-1" : ""
                }`}
              >
                {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
              </button>

              <button
                type="button"
                onClick={toggleLang}
                aria-label="Toggle language"
                title="Toggle language"
                className={`inline-flex h-8 items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2 text-[11px] font-semibold text-purple-100 transition-colors hover:bg-white/15 ${
                  !collapsed ? "flex-1" : "w-8"
                }`}
              >
                <Globe className="size-3 text-fuchsia-400 shrink-0" />
                {!collapsed && <span>{lang === "bn" ? "বাং" : "EN"}</span>}
              </button>
            </div>

            <button
              type="button"
              onClick={() => goToSection("contact")}
              title={lang === "bn" ? "যোগাযোগ" : "Hire Me"}
              className={`btn-brand-gradient flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold ${
                collapsed ? "px-0" : "px-3"
              }`}
            >
              <Sparkles className="size-3.5 shrink-0" />
              {!collapsed && <span>{lang === "bn" ? "যোগাযোগ" : "Hire Me"}</span>}
            </button>
          </div>
        </nav>
      </aside>

      {/* Mobile Top-Right Trigger Pill */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => {
            sound.click();
            setMobileOpen((v) => !v);
          }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-[#120922]/90 px-3 py-2 text-xs font-bold text-white shadow-[0_10px_30px_rgba(9,5,18,0.5)] backdrop-blur-xl"
        >
          <span className="grid size-6 place-items-center rounded-lg bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 text-[10px] font-extrabold text-white">
            {profile.initials}
          </span>
          <span>Menu</span>
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {/* Mobile Right-Side Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 right-0 flex w-64 flex-col justify-between border-l border-white/15 bg-[#120922]/95 p-4 text-white backdrop-blur-xl shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <Link
                  to="/"
                  onClick={() => {
                    sound.click();
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-2.5"
                >
                  <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 text-xs font-extrabold text-white">
                    {profile.initials}
                  </span>
                  <span className="text-sm font-bold tracking-tight text-white">
                    Farhad<span className="text-fuchsia-400">.dev</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/10 text-white"
                >
                  <X className="size-4" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-4 flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goToSection(item.id)}
                      className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2.5 text-left text-xs font-semibold text-purple-100 hover:bg-white/10"
                    >
                      <Icon className="size-3.5 text-fuchsia-300" />
                      <span>{lang === "bn" ? item.labelBn : item.label}</span>
                    </button>
                  );
                })}
                <Link
                  to="/blog"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2.5 text-xs font-semibold text-purple-100 hover:bg-white/10"
                >
                  <BookOpen className="size-3.5 text-fuchsia-300" />
                  <span>{lang === "bn" ? "ব্লগ" : "Blog"}</span>
                </Link>
                <Link
                  to="/now"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl bg-white/5 px-3 py-2.5 text-xs font-semibold text-purple-100 hover:bg-white/10"
                >
                  <Clock className="size-3.5 text-fuchsia-300" />
                  <span>Now</span>
                </Link>
                <button
                  type="button"
                  onClick={openAskFarhadAI}
                  className="mt-1 flex items-center gap-2.5 rounded-xl border border-fuchsia-400/40 bg-gradient-to-r from-violet-600/35 via-fuchsia-600/25 to-purple-600/35 px-3 py-2.5 text-left text-xs font-semibold text-white"
                >
                  <Bot className="size-3.5 text-fuchsia-300" />
                  <span>Ask Farhad AI</span>
                  <span className="ml-auto size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </button>
              </nav>
            </div>

            <div className="mt-6 space-y-2 border-t border-white/10 pt-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-semibold"
                >
                  {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
                  <span>{isDark ? "Light" : "Dark"}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleLang}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-semibold"
                >
                  <Globe className="size-3.5 text-fuchsia-400" />
                  <span>{lang === "bn" ? "বাংলা" : "English"}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => goToSection("contact")}
                className="btn-brand-gradient w-full rounded-xl py-2.5 text-xs font-bold text-center"
              >
                {lang === "bn" ? "যোগাযোগ করুন" : "Hire Me"}
              </button>
            </div>
          </aside>
        </div>
      )}

      <Suspense fallback={null}>
        <AskFarhadAI />
      </Suspense>
    </>
  );
}
