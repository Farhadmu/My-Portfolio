import { useEffect, useState } from "react";
import {
  Bot,
  Compass,
  Eye,
  Mail,
  Pause,
  Play,
  Smile,
  Sparkles,
  X,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { sound } from "@/lib/sound";

type RobotMood = "happy" | "excited" | "thinking" | "wink" | "love" | "cool";

interface SectionReaction {
  mood: RobotMood;
  text: string;
}

const SECTION_REACTIONS: Record<string, SectionReaction> = {
  home: { mood: "happy", text: "Hi! Click me for AI & tour 👋" },
  architecture: { mood: "thinking", text: "Full-Stack layers! ⚡" },
  "stack-wheel": { mood: "cool", text: "Scroll-powered wheel! 🎡" },
  about: { mood: "excited", text: "3D Pillars & 6th @ SUST! ✨" },
  projects: { mood: "wink", text: "Drag 3D projects! 🚀" },
  education: { mood: "thinking", text: "Academic & Bootcamps! 🎓" },
  process: { mood: "cool", text: "5-step pipeline! 😎" },
  skills: { mood: "excited", text: "Full-Stack, AI & DevOps! 🧠" },
  credibility: { mood: "excited", text: "Verified wins! 🏆" },
  guestbook: { mood: "love", text: "Sign the guestbook! 💙" },
  contact: { mood: "happy", text: "Hire Farhad? Say hi! 💬" },
};

const MOOD_CYCLE: RobotMood[] = ["happy", "excited", "wink", "love", "thinking", "cool"];
const SECTION_IDS = Object.keys(SECTION_REACTIONS);

interface Waypoint {
  x: number;
  y: number;
  facing: 1 | -1;
}

function pickNextWaypoint(currentX: number): Waypoint {
  if (typeof window === "undefined") {
    return { x: 32, y: 500, facing: 1 };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const padX = vw < 640 ? 16 : 36;
  const maxX = Math.max(padX + 20, vw - 140);
  const minY = Math.max(105, Math.round(vh * 0.25));
  const maxY = Math.max(minY + 40, vh - 175);

  const nextX = Math.round(padX + Math.random() * (maxX - padX));
  const nextY = Math.round(minY + Math.random() * (maxY - minY));
  return {
    x: nextX,
    y: nextY,
    facing: nextX >= currentX ? 1 : -1,
  };
}

function VisorEyes({ mood }: { mood: RobotMood }) {
  switch (mood) {
    case "excited":
      return (
        <g>
          <circle cx="48" cy="44" r="5.5" fill="#ffffff" />
          <circle cx="72" cy="44" r="5.5" fill="#ffffff" />
          <circle cx="49" cy="43" r="2.2" fill="#38bdf8" />
          <circle cx="73" cy="43" r="2.2" fill="#38bdf8" />
          <path d="M54 53 Q60 58 66 53" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      );
    case "thinking":
      return (
        <g>
          <rect x="42" y="40" width="10" height="8" rx="4" fill="#ffffff" />
          <circle cx="72" cy="42" r="5" fill="#ffffff" />
          <circle cx="56" cy="54" r="1.4" fill="#93c5fd" />
          <circle cx="60" cy="54" r="1.4" fill="#93c5fd" />
          <circle cx="64" cy="54" r="1.4" fill="#93c5fd" />
        </g>
      );
    case "wink":
      return (
        <g>
          <rect x="43" y="38" width="9" height="11" rx="4.5" fill="#ffffff" />
          <path d="M66 44 L78 44" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <path d="M53 53 Q60 58 67 52" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>
      );
    case "love":
      return (
        <g>
          <path
            d="M48 49 C48 49 40 43 40 39 C40 36 43 34 45.5 36 C47 37 48 39 48 39 C48 39 49 37 50.5 36 C53 34 56 36 56 39 C56 43 48 49 48 49 Z"
            fill="#fb7185"
          />
          <path
            d="M72 49 C72 49 64 43 64 39 C64 36 67 34 69.5 36 C71 37 72 39 72 39 C72 39 73 37 74.5 36 C77 34 80 36 80 39 C80 43 72 49 72 49 Z"
            fill="#fb7185"
          />
        </g>
      );
    case "cool":
      return (
        <g>
          <rect x="39" y="38" width="18" height="10" rx="4" fill="#38bdf8" />
          <rect x="63" y="38" width="18" height="10" rx="4" fill="#38bdf8" />
          <line x1="57" y1="43" x2="63" y2="43" stroke="#ffffff" strokeWidth="2.5" />
        </g>
      );
    case "happy":
    default:
      return (
        <g>
          <rect x="43" y="38" width="9" height="12" rx="4.5" fill="#ffffff" />
          <rect x="68" y="38" width="9" height="12" rx="4.5" fill="#ffffff" />
          <path d="M54 53 Q60 57 66 53" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
      );
  }
}

export function RoamingRobot() {
  const reduceMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [manualMood, setManualMood] = useState<RobotMood | null>(null);
  const [pos, setPos] = useState<Waypoint>({ x: 32, y: 500, facing: 1 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    setPos({
      x: window.innerWidth < 640 ? 16 : 36,
      y: Math.max(120, window.innerHeight - 175),
      facing: 1,
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      const mid = window.innerHeight * 0.45;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        if (!id) continue;
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= mid) {
            setActiveSection((prev) => {
              if (prev !== id) setManualMood(null);
              return id;
            });
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (reduceMotion || dismissed || isPaused || menuOpen) return;
    const interval = setInterval(() => {
      setIsMoving(true);
      setPos((prev) => pickNextWaypoint(prev.x));
      setTimeout(() => setIsMoving(false), 2100);
    }, 4400);

    return () => clearInterval(interval);
  }, [reduceMotion, dismissed, isPaused, menuOpen]);

  if (dismissed) return null;

  const reaction = SECTION_REACTIONS[activeSection] ?? {
    mood: "happy" as RobotMood,
    text: "Exploring Farhad's Portfolio! 🤖",
  };
  const currentMood = manualMood ?? reaction.mood;

  const cycleMood = () => {
    sound.pop();
    const nextIdx = (MOOD_CYCLE.indexOf(currentMood) + 1) % MOOD_CYCLE.length;
    setManualMood(MOOD_CYCLE[nextIdx] ?? "happy");
  };

  const jumpNextSection = () => {
    sound.click();
    const currentIdx = SECTION_IDS.indexOf(activeSection);
    const nextId = SECTION_IDS[(currentIdx + 1) % SECTION_IDS.length] ?? "home";
    document.getElementById(nextId)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const openAIChat = () => {
    sound.pop();
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent("open_farhad_ai"));
  };

  const openResume = () => {
    sound.pop();
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent("open_resume_modal"));
  };

  const goContact = () => {
    sound.click();
    setMenuOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      aria-label="Roaming AI Robot Companion"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      <motion.div
        animate={{ x: pos.x, y: pos.y }}
        transition={{
          duration: reduceMotion ? 0 : 2.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-auto absolute top-0 left-0 flex flex-col items-center select-none group"
      >
        {/* Interactive Quick-Action Command Hub */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              className="mb-2.5 w-52 rounded-2xl border border-blue-400/35 bg-[#091124]/95 p-2.5 text-white shadow-[0_18px_45px_rgba(37,99,235,0.35)] backdrop-blur-xl"
            >
              <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 px-1">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-300">
                  <Sparkles className="size-3" /> Farhad Bot Hub
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close bot menu"
                  className="rounded p-0.5 text-white/60 hover:text-white"
                >
                  <X className="size-3" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-1 text-xs">
                <button
                  type="button"
                  onClick={openAIChat}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-2.5 py-1.5 font-bold text-white hover:brightness-110"
                >
                  <Bot className="size-3.5" />
                  <span>Ask Farhad AI</span>
                </button>
                <button
                  type="button"
                  onClick={jumpNextSection}
                  className="flex items-center gap-2 rounded-xl bg-white/5 px-2.5 py-1.5 font-semibold text-blue-100 hover:bg-white/10"
                >
                  <Compass className="size-3.5 text-sky-400" />
                  <span>Guided Section Tour</span>
                </button>
                <button
                  type="button"
                  onClick={openResume}
                  className="flex items-center gap-2 rounded-xl bg-white/5 px-2.5 py-1.5 font-semibold text-blue-100 hover:bg-white/10"
                >
                  <Eye className="size-3.5 text-amber-300" />
                  <span>Quick View Resume</span>
                </button>
                <button
                  type="button"
                  onClick={goContact}
                  className="flex items-center gap-2 rounded-xl bg-white/5 px-2.5 py-1.5 font-semibold text-blue-100 hover:bg-white/10"
                >
                  <Mail className="size-3.5 text-emerald-400" />
                  <span>Hire / Contact</span>
                </button>

                <div className="mt-1 flex items-center gap-1 border-t border-white/10 pt-1.5">
                  <button
                    type="button"
                    onClick={cycleMood}
                    className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-white/5 py-1 text-[11px] font-semibold text-sky-200 hover:bg-white/10"
                  >
                    <Smile className="size-3" />
                    <span>Mood</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setIsPaused((p) => !p);
                    }}
                    className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-white/5 py-1 text-[11px] font-semibold text-amber-200 hover:bg-white/10"
                  >
                    {isPaused ? <Play className="size-3" /> : <Pause className="size-3" />}
                    <span>{isPaused ? "Roam" : "Park"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Speech Bubble */}
        {!menuOpen && (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSection}-${reaction.text}`}
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="mb-1 max-w-[195px] rounded-2xl border border-blue-400/40 bg-[#0b132b]/92 px-3 py-1.5 text-center text-[11px] font-bold text-blue-50 shadow-[0_8px_24px_rgba(37,99,235,0.28)] backdrop-blur-md"
            >
              {isPaused ? "Parked! Click me 🤖" : reaction.text}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Dismiss button on hover */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            sound.click();
            setDismissed(true);
          }}
          aria-label="Hide AI robot"
          className="absolute -top-1 -right-2 z-20 hidden size-6 place-items-center rounded-full border border-white/25 bg-slate-900/90 text-white shadow-md group-hover:grid hover:bg-rose-600"
        >
          <X className="size-3.5" />
        </button>

        {/* Isometric Cobalt-Blue & White 3D-Style Robot (matching Ai bot demo.mp4) */}
        <motion.button
          type="button"
          onClick={() => {
            sound.pop();
            setMenuOpen((o) => !o);
          }}
          whileHover={{ scale: 1.09 }}
          whileTap={{ scale: 0.93 }}
          {...(!reduceMotion
            ? {
                animate:
                  isMoving && !isPaused
                    ? {
                        y: [0, -10, 0, -10, 0],
                        rotate: [pos.facing * 6, pos.facing * 12, pos.facing * 6],
                      }
                    : { y: [0, -5, 0], rotate: [-2, 2, -2] },
              }
            : {})}
          transition={{
            duration: isMoving && !isPaused ? 0.65 : 2.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          aria-label="Open Farhad Bot menu"
          className="relative cursor-pointer focus:outline-none"
        >
          <svg
            width="92"
            height="104"
            viewBox="0 0 120 132"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="cobaltBody" x1="25" y1="15" x2="95" y2="115" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4f7cff" />
                <stop offset="0.5" stopColor="#2554e8" />
                <stop offset="1" stopColor="#1838a8" />
              </linearGradient>
              <linearGradient id="visorDark" x1="34" y1="26" x2="86" y2="62" gradientUnits="userSpaceOnUse">
                <stop stopColor="#111827" />
                <stop offset="1" stopColor="#030712" />
              </linearGradient>
            </defs>

            {/* Elliptical Ground Shadow (matching demo video) */}
            <ellipse cx="60" cy="123" rx="28" ry="6" fill="rgba(15, 23, 42, 0.25)" />

            {/* White-Rimmed Side Ear-Muff Discs */}
            <circle cx="21" cy="44" r="9" fill="#ffffff" stroke="#1838a8" strokeWidth="2.5" />
            <circle cx="21" cy="44" r="4.5" fill="#2554e8" />
            <circle cx="99" cy="44" r="9" fill="#ffffff" stroke="#1838a8" strokeWidth="2.5" />
            <circle cx="99" cy="44" r="4.5" fill="#2554e8" />

            {/* Chunky Rounded Head Box */}
            <rect
              x="24"
              y="18"
              width="72"
              height="52"
              rx="18"
              fill="url(#cobaltBody)"
              stroke="#ffffff"
              strokeWidth="2.5"
            />

            {/* Dark Rounded Visor */}
            <rect x="33" y="27" width="54" height="34" rx="12" fill="url(#visorDark)" />
            <VisorEyes mood={currentMood} />

            {/* Compact Torso with White Chest Plate */}
            <rect
              x="40"
              y="72"
              width="40"
              height="27"
              rx="11"
              fill="url(#cobaltBody)"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <rect x="49" y="77" width="22" height="14" rx="6" fill="#ffffff" />
            <circle cx="60" cy="84" r="3.5" fill="#2554e8" />

            {/* Left Arm */}
            <motion.g
              {...(!reduceMotion
                ? { animate: { rotate: isMoving && !isPaused ? [0, -24, 18, 0] : [0, -14, 0] } }
                : {})}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: "39px", originY: "78px" }}
            >
              <rect x="25" y="73" width="12" height="20" rx="6" transform="rotate(20 31 83)" fill="url(#cobaltBody)" stroke="#ffffff" strokeWidth="1.8" />
              <circle cx="26" cy="91" r="5" fill="#ffffff" />
            </motion.g>

            {/* Right Arm */}
            <motion.g
              {...(!reduceMotion
                ? { animate: { rotate: isMoving && !isPaused ? [0, 24, -18, 0] : [0, 6, 0] } }
                : {})}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: "81px", originY: "78px" }}
            >
              <rect x="83" y="73" width="12" height="20" rx="6" transform="rotate(-20 89 83)" fill="url(#cobaltBody)" stroke="#ffffff" strokeWidth="1.8" />
              <circle cx="94" cy="91" r="5" fill="#ffffff" />
            </motion.g>

            {/* Left Running Leg & White Sneaker Boot */}
            <motion.g
              {...(!reduceMotion
                ? {
                    animate:
                      isMoving && !isPaused
                        ? { y: [0, -7, 0, 2, 0], rotate: [-14, 14, -14] }
                        : { y: 0, rotate: 0 },
                  }
                : {})}
              transition={{ duration: 0.5, repeat: isMoving && !isPaused ? Infinity : 0, ease: "easeInOut" }}
              style={{ originX: "49px", originY: "99px" }}
            >
              <rect x="43" y="99" width="11" height="14" rx="5" fill="#1838a8" />
              <rect x="38" y="109" width="19" height="10" rx="5" fill="#ffffff" stroke="#1838a8" strokeWidth="2" />
            </motion.g>

            {/* Right Running Leg & White Sneaker Boot */}
            <motion.g
              {...(!reduceMotion
                ? {
                    animate:
                      isMoving && !isPaused
                        ? { y: [0, 2, 0, -7, 0], rotate: [14, -14, 14] }
                        : { y: 0, rotate: 0 },
                  }
                : {})}
              transition={{ duration: 0.5, repeat: isMoving && !isPaused ? Infinity : 0, ease: "easeInOut" }}
              style={{ originX: "71px", originY: "99px" }}
            >
              <rect x="66" y="99" width="11" height="14" rx="5" fill="#1838a8" />
              <rect x="63" y="109" width="19" height="10" rx="5" fill="#ffffff" stroke="#1838a8" strokeWidth="2" />
            </motion.g>
          </svg>
        </motion.button>
      </motion.div>
    </div>
  );
}
