import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Menu, X, Sun, Moon, Globe, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";
import { useI18n } from "@/lib/i18n";
import { sound } from "@/lib/sound";

const NAV_LINKS = [
  { id: "architecture", label: "Architecture", labelBn: "আর্কিটেকচার" },
  { id: "projects", label: "Projects", labelBn: "প্রজেক্ট" },
  { id: "process", label: "Process", labelBn: "প্রসেস" },
  { id: "skills", label: "Skills", labelBn: "স্কিলস" },
  { id: "credibility", label: "Reviews", labelBn: "রিভিউ" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLanguage } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/15 bg-[#120922]/90 px-3 py-2 text-white backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "shadow-[0_14px_45px_rgba(9,5,18,0.65)] ring-1 ring-purple-500/25"
            : "shadow-[0_10px_30px_rgba(9,5,18,0.45)]"
        }`}
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={() => sound.click()}
          className="flex items-center gap-2.5 pl-1 pr-2 group"
        >
          <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-400 text-xs font-extrabold text-white shadow-md shadow-fuchsia-500/30 transition-transform group-hover:scale-105">
            {profile.initials}
          </span>
          <span className="text-sm font-bold tracking-tight text-white">
            Farhad<span className="text-fuchsia-400">.dev</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => goToSection(item.id)}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-purple-100/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {lang === "bn" ? item.labelBn : item.label}
              </button>
            </li>
          ))}
          <li>
            <Link
              to="/blog"
              onClick={() => sound.click()}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-purple-100/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {lang === "bn" ? "ব্লগ" : "Blog"}
            </Link>
          </li>
          <li>
            <Link
              to="/now"
              onClick={() => sound.click()}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-purple-100/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              Now
            </Link>
          </li>
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/5 text-purple-100/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-purple-100 transition-colors hover:bg-white/15"
          >
            <Globe className="size-3 text-fuchsia-400" />
            <span>{lang === "bn" ? "বাং" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={() => goToSection("contact")}
            className="btn-brand-gradient hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
          >
            <Sparkles className="size-3" />
            <span>{lang === "bn" ? "যোগাযোগ" : "Hire Me"}</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/10 text-white lg:hidden"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-5xl rounded-2xl border border-white/15 bg-[#120922]/95 p-4 text-white backdrop-blur-xl shadow-2xl lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goToSection(item.id)}
                className="rounded-xl bg-white/5 px-3 py-2 text-left text-xs font-semibold text-purple-100 hover:bg-white/10"
              >
                {lang === "bn" ? item.labelBn : item.label}
              </button>
            ))}
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-purple-100 hover:bg-white/10"
            >
              Blog
            </Link>
            <Link
              to="/now"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-white/5 px-3 py-2 text-xs font-semibold text-purple-100 hover:bg-white/10"
            >
              Now
            </Link>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold"
            >
              <Globe className="size-3.5 text-fuchsia-400" />
              <span>{lang === "bn" ? "বাংলা" : "English"}</span>
            </button>
            <button
              type="button"
              onClick={() => goToSection("contact")}
              className="btn-brand-gradient flex-1 rounded-full py-2 text-xs font-bold text-center"
            >
              {lang === "bn" ? "যোগাযোগ করুন" : "Hire Me"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
