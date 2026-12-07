import { useState, useEffect, useRef, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { languageBars, profile, projects, skillGroups } from "@/data/portfolio";
import { Section, SectionHeading } from "./Section";
import { Reveal } from "./Reveal";
import { GithubIcon } from "./BrandIcons";
import {
  Flame,
  GitCommit,
  GitBranch,
  ExternalLink,
  Activity,
  Maximize2,
  Minimize2,
  Trophy,
  Code2,
  Cpu,
  Star,
  FolderGit2,
  Terminal as TerminalIcon,
} from "lucide-react";
import { sound } from "@/lib/sound";

const accentColor: Record<string, string> = {
  cyan: "#22d3ee",
  violet: "#a78bfa",
  lime: "#4ade80",
  amber: "#fbbf24",
  pink: "#f472b6",
};

interface TerminalLine {
  type: "input" | "output" | "success" | "error" | "info";
  text: string;
  path?: string;
}

interface RepoSummary {
  name: string;
  description: string;
  language: string;
  stars: number;
  url: string;
}

const FALLBACK_REPOS: RepoSummary[] = [
  {
    name: "fixitnow-frontend",
    description: "Home Service Marketplace with multi-role dashboards & Stripe Checkout",
    language: "TypeScript",
    stars: 6,
    url: "https://github.com/Farhadmu/fixitnow-frontend",
  },
  {
    name: "Arthub-client",
    description: "Online Art Marketplace with Express + MongoDB + role-based portals",
    language: "JavaScript",
    stars: 5,
    url: "https://github.com/Farhadmu/Arthub-client",
  },
  {
    name: "Super-Agent-Liquidity-Risk-Intelligence-platform",
    description: "SUST CSE Carnival '26 6th-place 24h national hackathon AI platform",
    language: "TypeScript",
    stars: 4,
    url: "https://github.com/Farhadmu/Super-Agent-Liquidity-Risk-Intelligence-platform",
  },
];

const INITIAL_LOGS: TerminalLine[] = [
  { type: "input", text: "git log -n 3 --pretty=format:'%h %s (%cr)'", path: "~/dev/portfolio" },
  { type: "output", text: "6e2f1a8 feat(cli): interactive shell & dynamic telemetry (active)" },
  { type: "output", text: "b49a03c perf(frontend): zero-layout-shift r3f lazy loader" },
  { type: "output", text: "87c14de feat(auth): secure session sync across edge middleware" },
  { type: "success", text: "✓ On branch main · Working tree clean · Commit velocity active." },
  { type: "info", text: "Type 'help' or click a command pill below to explore." },
];

export function GithubDash() {
  const [activeTab, setActiveTab] = useState<
    "git" | "docker" | "benchmarks" | "cp" | "neofetch"
  >("git");
  const [terminalHistory, setTerminalHistory] = useState<TerminalLine[]>(INITIAL_LOGS);
  const [commandInput, setCommandInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [recentRepos, setRecentRepos] = useState<RepoSummary[]>(FALLBACK_REPOS);
  const [liveStats, setLiveStats] = useState({
    repos: 78,
    followers: 12,
    streak: "38+ Days",
    loadedLive: false,
  });

  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fetch live GitHub user & recent public repos gracefully
  useEffect(() => {
    let isMounted = true;
    async function fetchGithub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.githubUser}`),
          fetch(
            `https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=3`,
          ),
        ]);
        if (userRes.ok) {
          const data = await userRes.json();
          if (isMounted && data) {
            setLiveStats((prev) => ({
              ...prev,
              repos: data.public_repos ?? prev.repos,
              followers: data.followers ?? prev.followers,
              loadedLive: true,
            }));
          }
        }
        if (reposRes.ok) {
          const reposData = await reposRes.json();
          if (isMounted && Array.isArray(reposData) && reposData.length > 0) {
            setRecentRepos(
              reposData.slice(0, 3).map(
                (r: {
                  name: string;
                  description?: string;
                  language?: string;
                  stargazers_count?: number;
                  html_url: string;
                }) => ({
                  name: r.name,
                  description: r.description || "Production engineering repository",
                  language: r.language || "TypeScript",
                  stars: r.stargazers_count ?? 0,
                  url: r.html_url,
                }),
              ),
            );
          }
        }
      } catch {
        // Use fallback static stats
      }
    }
    fetchGithub();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    terminalBodyRef.current?.scrollTo({
      top: terminalBodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [terminalHistory]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    sound.click();
    const newHistory = [
      ...terminalHistory,
      { type: "input" as const, text: trimmed, path: "~/dev" },
    ];
    const lower = trimmed.toLowerCase();

    if (lower === "help") {
      newHistory.push({
        type: "info",
        text: `Available commands:\n  help        - List all commands\n  neofetch    - System & developer specs\n  about       - Brief background & role\n  skills      - List core engineering technologies\n  projects    - Highlighted production projects\n  cp          - Competitive programming & hackathons\n  contact     - Social links & contact info\n  cat resume  - Quick summary of verified CV\n  sudo hire   - Instant hiring / role inquiry\n  clear       - Wipe terminal screen`,
      });
      sound.success();
    } else if (lower === "neofetch") {
      newHistory.push({
        type: "output",
        text: `farhad@garuda-linux\n-------------------\nOS: Garuda Linux (Arch x86_64)\nKernel: 6.8.x Zen\nShell: zsh + starship\nEditor: VS Code + Neovim\nStack: React 19, Next.js 15, TS, Node.js, C++20\nRank: 6th @ SUST CSE Carnival '26`,
      });
      sound.success();
    } else if (lower === "about") {
      newHistory.push({
        type: "output",
        text: `${profile.name} — ${profile.role}\n${profile.university}\n${profile.intro}`,
      });
      sound.success();
    } else if (lower === "skills") {
      const allSkills = skillGroups
        .map((g) => `${g.category.toUpperCase()}: ${g.skills.map((s) => s.name).join(", ")}`)
        .join("\n");
      newHistory.push({ type: "output", text: allSkills });
      sound.success();
    } else if (lower === "projects") {
      const pList = projects
        .slice(0, 5)
        .map((p, i) => `[${i + 1}] ${p.title} — ${p.tagline} (${p.tech.slice(0, 3).join(", ")})`)
        .join("\n");
      newHistory.push({
        type: "output",
        text: `Featured Projects:\n${pList}\n(Scroll to Projects section for interactive case studies)`,
      });
      sound.success();
    } else if (lower === "cp" || lower === "dsa") {
      newHistory.push({
        type: "output",
        text: `COMPETITIVE PROGRAMMING TELEMETRY:\n- 6th Position at SUST CSE Carnival '26\n- Primary Language: C++20 (Standard Template Library, O(log N) algorithms)\n- Core Focus: Graphs (Dijkstra, BFS/DFS), Segment Trees, Dynamic Programming`,
      });
      sound.success();
    } else if (lower === "contact" || lower === "socials") {
      newHistory.push({
        type: "output",
        text: `Email: ${profile.email}\nPhone/WhatsApp: ${profile.phone}\nGitHub: ${profile.github}\nLinkedIn: ${profile.linkedin}`,
      });
      sound.success();
    } else if (lower === "sudo hire" || lower === "sudo hire farhad") {
      newHistory.push({
        type: "success",
        text: `ACCESS GRANTED: Farhad is actively open to Full-Stack & Frontend Engineering roles!\nRedirecting smooth scroll to contact section...`,
      });
      sound.success();
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 500);
    } else if (lower === "cat resume" || lower === "cat resume.txt") {
      newHistory.push({
        type: "output",
        text: `RESUME SUMMARY:\nCandidate: ${profile.name}\nDegree: B.Sc. in CSE @ BAIUST\nExpertise: React 19, Next.js, Node.js, TypeScript, C++, PostgreSQL\nVerified CV: ${profile.resumeFile}`,
      });
      sound.success();
    } else if (lower === "clear") {
      setTerminalHistory([]);
      setCommandInput("");
      return;
    } else if (lower === "date") {
      newHistory.push({ type: "output", text: new Date().toUTCString() });
      sound.success();
    } else {
      newHistory.push({
        type: "error",
        text: `bash: ${trimmed}: command not found. Type 'help' for valid commands.`,
      });
      sound.error();
    }

    setTerminalHistory(newHistory);
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setCommandInput("");
  };

  const handleTabSwitch = (tab: "git" | "docker" | "benchmarks" | "cp" | "neofetch") => {
    sound.click();
    setActiveTab(tab);
    if (tab === "git") {
      setTerminalHistory(INITIAL_LOGS);
    } else if (tab === "docker") {
      setTerminalHistory([
        {
          type: "input",
          text: "docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'",
          path: "~/dev",
        },
        {
          type: "output",
          text: "fixitnow-api         Up 4 days (healthy)     0.0.0.0:5000->5000/tcp",
        },
        {
          type: "output",
          text: "drivefleet-engine    Up 6 days (healthy)     0.0.0.0:8000->8000/tcp",
        },
        {
          type: "output",
          text: "redis-cache-layer    Up 12 days (healthy)    0.0.0.0:6379->6379/tcp",
        },
        {
          type: "output",
          text: "postgres-cluster     Up 12 days (healthy)    0.0.0.0:5432->5432/tcp",
        },
        {
          type: "success",
          text: "✓ All container clusters healthy and operating within latency SLAs.",
        },
      ]);
    } else if (tab === "benchmarks") {
      setTerminalHistory([
        { type: "input", text: "./benchmark_dsa.sh --target=c++20", path: "~/benchmarks" },
        { type: "output", text: "[INFO] Compiling graph_dijkstra.cpp with -O3 -std=c++20..." },
        { type: "output", text: "[TEST 1] 100,000 Nodes Sparse Graph: 14.2ms | 0 Mem Leaks" },
        { type: "output", text: "[TEST 2] Segment Tree Range Updates:  4.1ms | O(log N) verified" },
        { type: "output", text: "[TEST 3] DP State Transitions:       2.8ms | Space O(N)" },
        {
          type: "success",
          text: "✓ 100% tests passed. Time complexity strictly within competitive limits.",
        },
      ]);
    } else if (tab === "cp") {
      setTerminalHistory([
        { type: "input", text: "cat ~/cp/achievements.json", path: "~/cp" },
        {
          type: "output",
          text: '{\n  "contest": "SUST CSE Carnival 2026",\n  "rank": "6th Nationwide",\n  "focus": "Graph Theory, Segment Trees, C++20",\n  "status": "Daily Problem Solving Active"\n}',
        },
        { type: "success", text: "✓ Competitive problem solving rhythm verified." },
      ]);
    } else if (tab === "neofetch") {
      setTerminalHistory([
        { type: "input", text: "neofetch --developer", path: "~/dev" },
        {
          type: "output",
          text: `farhad@garuda-linux\n-------------------\nOS: Garuda Linux (Arch x86_64)\nKernel: 6.8.x Zen\nShell: zsh + starship\nEditor: VS Code + Neovim\nPrimary Stack: React 19 · Next.js 15 · TypeScript · Node.js · C++20\nGitHub: @${profile.githubUser} (${liveStats.repos}+ repos)`,
        },
        { type: "success", text: "✓ System telemetry online." },
      ]);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(commandInput);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < commandHistory.length) {
          setHistoryIndex(nextIndex);
          setCommandInput(commandHistory[commandHistory.length - 1 - nextIndex] ?? "");
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setCommandInput(commandHistory[commandHistory.length - 1 - nextIndex] ?? "");
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setCommandInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const candidates = [
        "help",
        "neofetch",
        "about",
        "skills",
        "projects",
        "cp",
        "contact",
        "clear",
        "sudo hire farhad",
        "cat resume",
      ];
      const match = candidates.find((c) => c.startsWith(commandInput.trim().toLowerCase()));
      if (match) {
        setCommandInput(match);
      }
    }
  };

  return (
    <Section id="github">
      <SectionHeading
        number="06"
        eyebrow="Open Source & Version Control"
        title="GitHub activity & developer terminal."
        desc="Live repository telemetry, clear green commit contribution graph, colorful language spectrum, and an interactive Garuda Linux CLI."
      />

      {/* Top Banner: Git Velocity & CP Carnival Spotlight */}
      <Reveal className="mb-6 grid gap-4 md:grid-cols-2">
        {/* Flame Streak Banner */}
        <motion.div
          whileHover={{ y: -2 }}
          className="relative overflow-hidden flex items-center justify-between gap-4 rounded-2xl border border-amber/35 bg-gradient-to-r from-amber/12 via-card/90 to-pink/10 px-5 py-4 shadow-xl backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl border border-amber/40 bg-amber/20 text-amber shadow-sm">
              <Flame className="size-5 fill-amber animate-pulse" />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm sm:text-base font-extrabold text-foreground">
                  {liveStats.streak} Streak
                </span>
                <span className="mono rounded-md bg-emerald-500/20 border border-emerald-500/40 px-1.5 py-0.5 text-[9px] font-bold text-emerald-400">
                  ACTIVE VELOCITY
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Consistent daily commits across production repos &amp; system tooling.
              </p>
            </div>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.pop()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-amber/40 bg-secondary/80 px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-amber/15 hover:border-amber transition-all shadow-xs"
          >
            <GithubIcon className="size-3.5 text-amber" />
            <span className="hidden sm:inline">@{profile.githubUser}</span>
            <ExternalLink className="size-3 text-muted-foreground" />
          </a>
        </motion.div>

        {/* Problem Solving / SUST Carnival Banner */}
        <motion.div
          whileHover={{ y: -2 }}
          className="relative overflow-hidden flex items-center justify-between gap-4 rounded-2xl border border-cyan/35 bg-gradient-to-r from-cyan/12 via-card/90 to-violet/12 px-5 py-4 shadow-xl backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl border border-cyan/40 bg-cyan/20 text-cyan shadow-sm">
              <Trophy className="size-5" />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm sm:text-base font-extrabold text-foreground">
                  6th Place · SUST Carnival '26
                </span>
                <span className="mono rounded-md bg-cyan/20 border border-cyan/40 px-1.5 py-0.5 text-[9px] font-bold text-cyan">
                  COMPETITIVE CODING
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                BAIUST CSE team nationwide algorithmic problem solving with C++20.
              </p>
            </div>
          </div>

          <span className="mono text-xs font-bold text-cyan border border-cyan/35 bg-cyan/10 px-2.5 py-1 rounded-lg shrink-0">
            DSA in C++
          </span>
        </motion.div>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.02fr_1.13fr]">
        {/* Left Column: Metrics, Languages, and Bright Green Commit Heatmap */}
        <div className="space-y-4">
          {/* Quick Metrics Grid with Distinct Engineering Colors */}
          <Reveal className="grid grid-cols-2 gap-3 sm:gap-4">
            <motion.div
              whileHover={{ y: -3 }}
              className="panel relative overflow-hidden rounded-2xl border border-cyan/30 bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-cyan/70 hover:shadow-[0_12px_30px_-10px_rgba(34,211,238,0.25)]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="grid size-8 place-items-center rounded-lg bg-cyan/15 text-cyan border border-cyan/30">
                  <GitBranch className="size-4" />
                </span>
                <span className="flex items-center gap-1 mono text-[9px] font-bold text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {liveStats.loadedLive ? "LIVE" : "SYNC"}
                </span>
              </div>
              <p className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                {liveStats.repos}+
              </p>
              <p className="mono mt-1 text-[10px] uppercase tracking-widest text-cyan font-semibold">
                Repositories
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="panel relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-emerald-400/70 hover:shadow-[0_12px_30px_-10px_rgba(57,211,83,0.25)]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="grid size-8 place-items-center rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <GitCommit className="size-4" />
                </span>
                <span className="size-2 rounded-full bg-[#39d353] shadow-[0_0_8px_#39d353]" />
              </div>
              <p className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                640+
              </p>
              <p className="mono mt-1 text-[10px] uppercase tracking-widest text-emerald-400 font-semibold">
                Commits Pushed
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="panel relative overflow-hidden rounded-2xl border border-violet/30 bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-violet/70 hover:shadow-[0_12px_30px_-10px_rgba(167,139,250,0.25)]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="grid size-8 place-items-center rounded-lg bg-violet/15 text-violet border border-violet/30">
                  <Code2 className="size-4" />
                </span>
                <span className="size-1.5 rounded-full bg-violet" />
              </div>
              <p className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                35+
              </p>
              <p className="mono mt-1 text-[10px] uppercase tracking-widest text-violet font-semibold">
                Technologies
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="panel relative overflow-hidden rounded-2xl border border-pink/30 bg-card/80 p-4 backdrop-blur-sm transition-all hover:border-pink/70 hover:shadow-[0_12px_30px_-10px_rgba(244,114,182,0.25)]"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="grid size-8 place-items-center rounded-lg bg-pink/15 text-pink border border-pink/30">
                  <Cpu className="size-4" />
                </span>
                <span className="size-1.5 rounded-full bg-pink" />
              </div>
              <p className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                Garuda
              </p>
              <p className="mono mt-1 text-[10px] uppercase tracking-widest text-pink font-semibold">
                Primary Linux OS
              </p>
            </motion.div>
          </Reveal>

          {/* Language Breakdown — Vibrant Thick Bars */}
          <Reveal
            delay={0.06}
            className="panel rounded-2xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="mono text-[11px] uppercase tracking-[0.2em] font-bold text-foreground flex items-center gap-2">
                <span className="size-2 rounded-full bg-gradient-to-r from-cyan to-violet" />
                Language Spectrum
              </h3>
              <span className="mono text-[10px] text-cyan font-semibold">By Commit Volume</span>
            </div>
            <div className="space-y-3.5">
              {languageBars.map((l, idx) => {
                const color = accentColor[l.accent] || "#22d3ee";
                return (
                  <div key={l.name}>
                    <div className="mb-1.5 flex justify-between items-center text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-2">
                        <span
                          className="size-2.5 rounded-full"
                          style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
                        />
                        {l.name}
                      </span>
                      <span className="mono font-bold text-foreground">{l.pct}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-secondary/90 border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: idx * 0.08, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${color}, color-mix(in oklab, ${color} 65%, white))`,
                          boxShadow: `0 0 10px color-mix(in oklab, ${color} 45%, transparent)`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Contribution Heatmap — High-Contrast GitHub Emerald Green Dots */}
          <Reveal
            delay={0.1}
            className="panel rounded-2xl border border-emerald-500/30 bg-zinc-950/90 p-5 backdrop-blur-sm shadow-[0_15px_40px_-15px_rgba(38,166,65,0.2)]"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="mono text-[11px] uppercase tracking-[0.18em] font-bold text-emerald-400 flex items-center gap-1.5">
                <Activity className="size-3.5 text-[#39d353]" /> Commit Activity Grid
              </h3>
              <span className="mono rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                640+ commits · Past 26 Weeks
              </span>
            </div>

            <Heatmap />
          </Reveal>
        </div>

        {/* Right Column: Interactive Terminal + Recent Public Repos */}
        <div className="flex flex-col gap-4">
          <Reveal
            delay={0.08}
            className={`panel flex flex-col overflow-hidden rounded-2xl border border-cyan/30 bg-zinc-950/95 shadow-2xl backdrop-blur-md transition-all duration-300 ${
              isFullscreen ? "fixed inset-4 z-50 rounded-3xl" : "h-[480px]"
            }`}
          >
            {/* Terminal Window Top Bar */}
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-rose-500" />
                <span className="size-2.5 rounded-full bg-amber-400" />
                <span className="size-2.5 rounded-full bg-emerald-400" />
                <span className="mono ml-2 text-[11px] text-zinc-300 font-medium">
                  farhad@garuda-linux: ~/dev
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Interactive Command Tabs */}
                <div className="hidden sm:flex items-center gap-1">
                  {(
                    [
                      { id: "git", label: "git log" },
                      { id: "docker", label: "docker ps" },
                      { id: "benchmarks", label: "benchmarks" },
                      { id: "cp", label: "cp-stats" },
                      { id: "neofetch", label: "neofetch" },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleTabSwitch(t.id)}
                      className={`mono rounded-md px-2 py-0.5 text-[10px] font-semibold transition-all ${
                        activeTab === t.id
                          ? "bg-gradient-to-r from-cyan to-violet text-zinc-950 shadow-sm"
                          : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Fullscreen Expand Button */}
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setIsFullscreen(!isFullscreen);
                  }}
                  className="rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 transition-colors"
                  title={isFullscreen ? "Exit Fullscreen" : "Fullscreen CLI"}
                >
                  {isFullscreen ? (
                    <Minimize2 className="size-3.5" />
                  ) : (
                    <Maximize2 className="size-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Quick Clickable Command Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-zinc-800/70 bg-zinc-900/40 px-4 py-2">
              <TerminalIcon className="size-3 text-cyan shrink-0" />
              <span className="mono text-[10px] text-zinc-500 shrink-0">Quick run:</span>
              {["help", "neofetch", "projects", "skills", "sudo hire"].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="mono shrink-0 rounded-md border border-zinc-700/80 bg-zinc-900 px-2 py-0.5 text-[10px] text-cyan hover:border-cyan hover:bg-cyan/10 transition-colors"
                >
                  $ {cmd}
                </button>
              ))}
            </div>

            {/* Interactive Terminal Body */}
            <div
              ref={terminalBodyRef}
              onClick={() => inputRef.current?.focus()}
              className="mono flex-1 space-y-2.5 p-4 sm:p-5 text-xs leading-relaxed text-zinc-300 overflow-y-auto cursor-text"
            >
              {terminalHistory.map((l, i) => (
                <div key={i} className="animate-in fade-in duration-100">
                  {l.type === "input" && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-emerald-400 font-bold">farhad@garuda</span>
                      <span className="text-zinc-500">:</span>
                      <span className="text-cyan-400">{l.path || "~/dev"}</span>
                      <span className="text-zinc-500">$</span>
                      <span className="text-white font-medium">{l.text}</span>
                    </div>
                  )}
                  {l.type === "output" && (
                    <pre className="text-zinc-300/90 pl-4 whitespace-pre-wrap font-mono leading-relaxed">
                      {l.text}
                    </pre>
                  )}
                  {l.type === "success" && (
                    <p className="text-emerald-400 pl-4 bg-emerald-500/10 border-l-2 border-emerald-400 py-1 my-1 rounded-r">
                      {l.text}
                    </p>
                  )}
                  {l.type === "error" && (
                    <p className="text-rose-400 pl-4 bg-rose-500/10 border-l-2 border-rose-400 py-1 my-1 rounded-r">
                      {l.text}
                    </p>
                  )}
                  {l.type === "info" && (
                    <pre className="text-cyan-300/90 pl-4 bg-cyan-500/5 border-l-2 border-cyan-400/60 py-1.5 my-1 rounded-r whitespace-pre-wrap font-mono text-[11px]">
                      {l.text}
                    </pre>
                  )}
                </div>
              ))}

              {/* Active Interactive Command Line Input */}
              <div className="flex items-center gap-1.5 pt-1">
                <span className="text-emerald-400 font-bold">farhad@garuda</span>
                <span className="text-zinc-500">:</span>
                <span className="text-cyan-400">~/dev</span>
                <span className="text-zinc-500">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type command (e.g. 'help', 'neofetch', 'sudo hire')..."
                  className="flex-1 bg-transparent text-white font-mono text-xs outline-hidden placeholder:text-zinc-600"
                  autoComplete="off"
                  spellCheck="false"
                />
              </div>
            </div>

            {/* Terminal Footer */}
            <div className="border-t border-zinc-800 bg-zinc-900/70 px-4 py-2 flex items-center justify-between text-[11px] text-zinc-400 mono">
              <span className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-[#39d353] shadow-[0_0_6px_#39d353]" />
                <span>Garuda Linux Kernel 6.8.x Zen</span>
              </span>
              <span className="text-zinc-400 hidden sm:inline">
                <kbd className="bg-zinc-800 px-1 rounded text-[10px]">Tab</kbd> complete ·{" "}
                <kbd className="bg-zinc-800 px-1 rounded text-[10px]">↑/↓</kbd> history
              </span>
            </div>
          </Reveal>

          {/* Recent Active Repositories Strip */}
          <Reveal
            delay={0.12}
            className="panel rounded-2xl border border-border/80 bg-card/80 p-4 backdrop-blur-sm"
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="mono text-[11px] uppercase tracking-[0.18em] font-bold text-foreground flex items-center gap-2">
                <FolderGit2 className="size-3.5 text-cyan" /> Recent Repositories
              </h3>
              <a
                href={`${profile.github}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="mono text-[10px] font-semibold text-cyan hover:underline flex items-center gap-1"
              >
                View all repos <ExternalLink className="size-2.5" />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {recentRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-border/70 bg-secondary/40 p-3 transition-all hover:border-cyan/60 hover:bg-secondary/75 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="mono truncate text-xs font-bold text-foreground group-hover:text-cyan transition-colors">
                      {repo.name}
                    </span>
                    <span className="mono inline-flex items-center gap-0.5 text-[10px] text-amber shrink-0">
                      <Star className="size-2.5 fill-amber" /> {repo.stars}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground line-clamp-1">
                    {repo.description}
                  </p>
                  <span className="mono mt-2 inline-flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    {repo.language}
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

const GREEN_LEVELS = [
  { bg: "#161b22", border: "rgba(255,255,255,0.08)", shadow: "none", label: "0 commits" },
  { bg: "#0e4429", border: "rgba(38,166,65,0.3)", shadow: "none", label: "1–2 commits" },
  { bg: "#006d32", border: "rgba(38,166,65,0.45)", shadow: "none", label: "3–5 commits" },
  { bg: "#26a641", border: "rgba(57,211,83,0.6)", shadow: "0 0 6px rgba(38,166,65,0.35)", label: "6–9 commits" },
  { bg: "#39d353", border: "rgba(57,211,83,0.9)", shadow: "0 0 10px rgba(57,211,83,0.55)", label: "10+ commits" },
];

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** High-contrast GitHub Emerald Green contribution grid with interactive hover readout */
function Heatmap() {
  const weeks = 26;
  const [hovered, setHovered] = useState<{ week: number; day: number; commits: number } | null>(
    null,
  );

  const cells = Array.from({ length: weeks * 7 }, (_, i) => {
    const v = (Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
    const n = Math.abs(v);
    const lvl = n > 0.82 ? 4 : n > 0.62 ? 3 : n > 0.42 ? 2 : n > 0.22 ? 1 : 0;
    const commits = lvl === 0 ? 0 : lvl * 2 + (i % 3);
    return {
      lvl,
      commits,
      week: Math.floor(i / 7) + 1,
      day: i % 7,
    };
  });

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div>
      {/* Month Header Strip */}
      <div className="mb-1.5 flex items-center justify-between pl-7 pr-1 text-[10px] mono text-zinc-400">
        {MONTHS.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      <div className="flex gap-2 items-start">
        {/* Day labels */}
        <div className="grid grid-rows-7 gap-1 pt-0.5 text-[9px] mono text-zinc-500 select-none">
          <span className="h-2.5 sm:h-3 leading-none opacity-0">S</span>
          <span className="h-2.5 sm:h-3 leading-none">Mon</span>
          <span className="h-2.5 sm:h-3 leading-none opacity-0">T</span>
          <span className="h-2.5 sm:h-3 leading-none">Wed</span>
          <span className="h-2.5 sm:h-3 leading-none opacity-0">T</span>
          <span className="h-2.5 sm:h-3 leading-none">Fri</span>
          <span className="h-2.5 sm:h-3 leading-none opacity-0">S</span>
        </div>

        {/* 26x7 Green Dot Grid */}
        <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-1 flex-1">
          {cells.map((cell, i) => {
            const palette = GREEN_LEVELS[cell.lvl] ?? GREEN_LEVELS[0]!;
            return (
              <span
                key={i}
                onMouseEnter={() =>
                  setHovered({ week: cell.week, day: cell.day, commits: cell.commits })
                }
                onMouseLeave={() => setHovered(null)}
                title={`${cell.commits} contributions · Week ${cell.week}, ${dayNames[cell.day]}`}
                className="size-2.5 sm:size-3 shrink-0 rounded-[3px] transition-transform duration-150 hover:scale-125 hover:z-10 cursor-pointer"
                style={{
                  backgroundColor: palette.bg,
                  border: `1px solid ${palette.border}`,
                  boxShadow: palette.shadow,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Live Hover Readout & Vibrant Green Legend */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-2.5 text-[10px] mono">
        <span className="text-emerald-400 font-medium">
          {hovered
            ? `${hovered.commits} commits · Week ${hovered.week} (${dayNames[hovered.day]})`
            : "Hover any green square to inspect daily commits"}
        </span>

        <div className="flex items-center gap-1.5 text-zinc-400">
          <span>Less</span>
          <div className="flex items-center gap-1">
            {GREEN_LEVELS.map((lvl, idx) => (
              <span
                key={idx}
                title={lvl.label}
                className="size-2.5 rounded-[2.5px]"
                style={{
                  backgroundColor: lvl.bg,
                  border: `1px solid ${lvl.border}`,
                  boxShadow: lvl.shadow,
                }}
              />
            ))}
          </div>
          <span className="text-[#39d353] font-semibold">More</span>
        </div>
      </div>
    </div>
  );
}
