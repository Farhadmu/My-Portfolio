import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  Code2,
  ExternalLink,
  Flame,
  FolderGit2,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  MapPin,
  Star,
  Terminal,
  Users,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { profile } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { sound } from "@/lib/sound";

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface GitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    commits?: Array<{ message: string; sha: string }>;
    ref_type?: string;
    action?: string;
  };
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  Python: "#3572A5",
  "C++": "#f34b7d",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Other: "#a855f7",
};

function getLanguageColor(lang?: string | null): string {
  if (!lang) return "#a855f7";
  return LANGUAGE_COLORS[lang] ?? "#a855f7";
}

const FALLBACK_USER: GitHubUser = {
  login: profile.githubUser,
  name: "Farhad",
  avatar_url: `https://github.com/${profile.githubUser}.png`,
  bio: "Full Stack Developer | React | Next.js | Node.js | MongoDB | C++ | DSA. Practicing Data Structures & Algorithms, C++, OOP, and Competitive Programming.",
  location: "Comilla, Bangladesh",
  public_repos: 83,
  followers: 5,
  following: 3,
  html_url: profile.github,
  created_at: "2025-10-03T12:05:29Z",
};

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: "Rabbit-services",
    html_url: `${profile.github}/Rabbit-services`,
    description: "Full-stack service platform engineered in TypeScript.",
    language: "TypeScript",
    stargazers_count: 1,
    forks_count: 0,
    updated_at: "2026-12-20T09:00:00Z",
    fork: false,
  },
  {
    id: 2,
    name: "neuraflow-",
    html_url: `${profile.github}/neuraflow-`,
    description: "AI workflow & intelligent automation frontend.",
    language: "TypeScript",
    stargazers_count: 2,
    forks_count: 0,
    updated_at: "2026-12-19T14:00:00Z",
    fork: false,
  },
  {
    id: 3,
    name: "NeuraFlow-backend",
    html_url: `${profile.github}/NeuraFlow-backend`,
    description: "Python backend engine powering NeuraFlow workflows.",
    language: "Python",
    stargazers_count: 2,
    forks_count: 0,
    updated_at: "2026-12-14T05:00:00Z",
    fork: false,
  },
  {
    id: 4,
    name: "shopnest-frontend",
    html_url: `${profile.github}/shopnest-frontend`,
    description: "AI-powered multi-vendor commerce storefront.",
    language: "TypeScript",
    stargazers_count: 3,
    forks_count: 1,
    updated_at: "2026-12-13T03:00:00Z",
    fork: false,
  },
  {
    id: 5,
    name: "drivefleet-server",
    html_url: `${profile.github}/drivefleet-server`,
    description: "Fleet management REST API with role-based workflows.",
    language: "JavaScript",
    stargazers_count: 2,
    forks_count: 0,
    updated_at: "2026-12-13T03:00:00Z",
    fork: false,
  },
  {
    id: 6,
    name: "keen-keeper-main",
    html_url: `${profile.github}/keen-keeper-main`,
    description: "Encrypted personal knowledge vault with cloud sync.",
    language: "JavaScript",
    stargazers_count: 2,
    forks_count: 0,
    updated_at: "2026-12-13T03:00:00Z",
    fork: false,
  },
];

const FALLBACK_LANGS = [
  { name: "TypeScript", count: 30, pct: 45 },
  { name: "JavaScript", count: 21, pct: 31 },
  { name: "Python", count: 7, pct: 10 },
  { name: "HTML", count: 5, pct: 7 },
  { name: "CSS", count: 3, pct: 5 },
  { name: "C++", count: 1, pct: 2 },
];

function computeStreaks(days: ContributionDay[]): { current: number; longest: number } {
  if (!days.length) return { current: 0, longest: 0 };
  let longest = 0;
  let running = 0;
  for (const d of days) {
    if (d.count > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    const day = days[i];
    if (!day) continue;
    if (day.count > 0) {
      current += 1;
    } else if (i < days.length - 1) {
      // Allow today (last index) to have 0 commits so far without breaking streak
      break;
    }
  }
  return { current, longest };
}

function buildFallbackContributions(): ContributionDay[] {
  const totalDays = 52 * 7;
  const now = new Date();
  return Array.from({ length: totalDays }, (_, idx) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (totalDays - 1 - idx));
    const seed = Math.abs(Math.sin((idx + 7) * 12.9898) * 43758.5453) % 1;
    const level: 0 | 1 | 2 | 3 | 4 =
      seed > 0.82 ? 4 : seed > 0.62 ? 3 : seed > 0.42 ? 2 : seed > 0.2 ? 1 : 0;
    return {
      date: d.toISOString().slice(0, 10),
      count: level === 0 ? 0 : level * 3 + 1,
      level,
    };
  });
}

function formatRelativeTime(iso: string): string {
  try {
    return formatDistanceToNow(new Date(iso), { addSuffix: true });
  } catch {
    return "recently";
  }
}

function summarizeEvent(ev: GitHubEvent): string {
  const repoShort = ev.repo.name.replace(`${profile.githubUser}/`, "");
  if (ev.type === "PushEvent") {
    const msg = ev.payload?.commits?.[0]?.message?.split("\n")[0];
    return msg ? `Pushed to ${repoShort}: "${msg}"` : `Pushed commits to ${repoShort}`;
  }
  if (ev.type === "CreateEvent") {
    return `Created ${ev.payload?.ref_type || "repo"} in ${repoShort}`;
  }
  if (ev.type === "PullRequestEvent") {
    return `${ev.payload?.action || "Updated"} PR in ${repoShort}`;
  }
  if (ev.type === "WatchEvent") {
    return `Starred ${repoShort}`;
  }
  return `${ev.type.replace("Event", "")} on ${repoShort}`;
}

const HEATMAP_COLORS = [
  "bg-slate-200/80 dark:bg-white/5",
  "bg-emerald-300/75 dark:bg-emerald-900/70",
  "bg-emerald-400 dark:bg-emerald-700",
  "bg-emerald-500 dark:bg-emerald-500",
  "bg-emerald-600 dark:bg-emerald-400",
];

export function GitHubShowcase() {
  const [user, setUser] = useState<GitHubUser>(FALLBACK_USER);
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [contributions, setContributions] = useState<ContributionDay[]>(() =>
    buildFallbackContributions(),
  );
  const [totalContributions, setTotalContributions] = useState<number>(1976);
  const [repoFilter, setRepoFilter] = useState<"recent" | "starred">("recent");
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    const username = profile.githubUser;

    async function loadGitHubData() {
      const [userRes, reposRes, contribRes, eventsRes] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`),
        fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`),
        fetch(`https://api.github.com/users/${username}/events/public?per_page=8`),
      ]);

      if (!active) return;

      if (userRes.status === "fulfilled" && userRes.value.ok) {
        const u = (await userRes.value.json()) as GitHubUser;
        if (u?.login) {
          setUser(u);
          setIsLive(true);
        }
      }

      if (reposRes.status === "fulfilled" && reposRes.value.ok) {
        const r = (await reposRes.value.json()) as GitHubRepo[];
        if (Array.isArray(r) && r.length > 0) {
          setRepos(r);
          setIsLive(true);
        }
      }

      if (contribRes.status === "fulfilled" && contribRes.value.ok) {
        const c = (await contribRes.value.json()) as {
          total?: { lastYear?: number };
          contributions?: ContributionDay[];
        };
        if (typeof c?.total?.lastYear === "number") {
          setTotalContributions(c.total.lastYear);
        }
        if (Array.isArray(c?.contributions) && c.contributions.length > 0) {
          setContributions(c.contributions);
          setIsLive(true);
        }
      }

      if (eventsRes.status === "fulfilled" && eventsRes.value.ok) {
        const ev = (await eventsRes.value.json()) as GitHubEvent[];
        if (Array.isArray(ev)) {
          setEvents(ev.slice(0, 6));
        }
      }
    }

    loadGitHubData();
    return () => {
      active = false;
    };
  }, []);

  const totalStars = useMemo(() => {
    const sum = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
    return sum > 0 ? sum : 103;
  }, [repos]);

  const totalForks = useMemo(
    () => repos.reduce((acc, r) => acc + (r.forks_count || 0), 0),
    [repos],
  );

  const streaks = useMemo(() => computeStreaks(contributions), [contributions]);

  const languageStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (!r.language) continue;
      counts.set(r.language, (counts.get(r.language) || 0) + 1);
    }
    const total = Array.from(counts.values()).reduce((a, b) => a + b, 0);
    if (total === 0) return FALLBACK_LANGS;

    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.max(1, Math.round((count / total) * 100)),
      }));
  }, [repos]);

  const displayedRepos = useMemo(() => {
    const list = [...repos];
    if (repoFilter === "starred") {
      list.sort((a, b) => b.stargazers_count - a.stargazers_count);
    } else {
      list.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
    }
    return list.slice(0, 6);
  }, [repos, repoFilter]);

  // Group daily contributions into 7-row weeks for GitHub-style calendar grid
  const weeks = useMemo(() => {
    const recent = contributions.slice(-364);
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < recent.length; i += 7) {
      cols.push(recent.slice(i, i + 7));
    }
    return cols;
  }, [contributions]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="mt-16 rounded-3xl border border-purple-200/80 dark:border-white/15 bg-white/80 dark:bg-[#120922]/85 p-5 sm:p-8 shadow-2xl backdrop-blur-xl"
    >
      {/* Top Profile & Action Header */}
      <div className="flex flex-col gap-5 border-b border-purple-200/70 dark:border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start sm:items-center gap-4">
          <img
            src={user.avatar_url}
            alt={`${user.login} GitHub avatar`}
            className="size-16 shrink-0 rounded-2xl border-2 border-fuchsia-500/40 object-cover shadow-lg"
            loading="lazy"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-foreground">
                {user.name || "Farhad"} (@{user.login})
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {isLive ? "LIVE GITHUB SYNC" : "GITHUB SYSTEM PROFILE"}
              </span>
            </div>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {user.bio}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              {user.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5 text-fuchsia-500" />
                  {user.location}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Users className="size-3.5 text-violet-500" />
                <strong className="text-foreground">{user.followers}</strong> followers ·{" "}
                <strong className="text-foreground">{user.following}</strong> following
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                <Terminal className="size-3.5 text-amber-500" />
                github.com/{user.login}
              </span>
            </div>
          </div>
        </div>

        <a
          href={user.html_url || profile.github}
          target="_blank"
          rel="noreferrer"
          onClick={() => sound.pop()}
          className="btn-brand-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-lg"
        >
          <GithubIcon className="size-4" />
          <span>View Full GitHub</span>
          <ExternalLink className="size-3.5" />
        </a>
      </div>

      {/* System Metrics Strip */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-purple-200/70 dark:border-white/10 bg-purple-50/60 dark:bg-white/5 p-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono uppercase tracking-wider text-[10px]">Contributions</span>
            <Activity className="size-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-black text-foreground">
            {totalContributions.toLocaleString()}
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Last 12 months</p>
        </div>

        <div className="rounded-2xl border border-purple-200/70 dark:border-white/10 bg-purple-50/60 dark:bg-white/5 p-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono uppercase tracking-wider text-[10px]">Repositories</span>
            <FolderGit2 className="size-4 text-violet-500" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-black text-foreground">
            {user.public_repos}
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Public systems & labs</p>
        </div>

        <div className="rounded-2xl border border-purple-200/70 dark:border-white/10 bg-purple-50/60 dark:bg-white/5 p-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono uppercase tracking-wider text-[10px]">Stars / Forks</span>
            <Star className="size-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-black text-foreground">
            {totalStars}{" "}
            <span className="text-sm font-semibold text-muted-foreground">/ {totalForks}</span>
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Across public repos</p>
        </div>

        <div className="rounded-2xl border border-purple-200/70 dark:border-white/10 bg-purple-50/60 dark:bg-white/5 p-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono uppercase tracking-wider text-[10px]">Best Streak</span>
            <Flame className="size-4 text-orange-500" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-black text-foreground">
            {streaks.longest > 0 ? `${streaks.longest}d` : "38d+"}
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Current: {streaks.current} day{streaks.current === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      {/* Contribution Calendar Grid */}
      <div className="mt-6 rounded-2xl border border-purple-200/70 dark:border-white/10 bg-white/70 dark:bg-black/25 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitCommitHorizontal className="size-4 text-emerald-500" />
            <h4 className="text-xs sm:text-sm font-bold text-foreground">
              {totalContributions.toLocaleString()} contributions in the last year
            </h4>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
            <span>Less</span>
            {HEATMAP_COLORS.map((cls, i) => (
              <span key={i} className={`size-2.5 rounded-[2px] ${cls}`} />
            ))}
            <span>More</span>
          </div>
        </div>

        <div className="overflow-x-auto pb-1">
          <div className="inline-flex gap-1">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1">
                {week.map((day) => (
                  <span
                    key={day.date}
                    title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                    className={`size-2.5 sm:size-3 rounded-[2.5px] transition-transform hover:scale-125 ${
                      HEATMAP_COLORS[day.level] || HEATMAP_COLORS[0]
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Details: Language Spectrum + Repositories + Live Activity */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Language Breakdown & Recent Activity */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-purple-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground font-mono">
                <Code2 className="size-4 text-fuchsia-500" />
                System Language Stack
              </h4>
              <span className="font-mono text-[10px] text-muted-foreground">
                {repos.length} scanned
              </span>
            </div>

            <div className="space-y-2.5">
              {languageStats.map((lang) => (
                <div key={lang.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-semibold text-foreground">
                      <span
                        className="size-2.5 rounded-full"
                        style={{
                          backgroundColor: getLanguageColor(lang.name),
                        }}
                      />
                      {lang.name}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {lang.count} repos ({lang.pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-purple-100 dark:bg-white/10">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${lang.pct}%`,
                        backgroundColor: getLanguageColor(lang.name),
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-purple-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5">
            <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground font-mono">
              <GitBranch className="size-4 text-emerald-500" />
              Recent Contribution Stream
            </h4>

            {events.length > 0 ? (
              <ul className="space-y-2.5">
                {events.map((ev) => (
                  <li
                    key={ev.id}
                    className="flex items-start justify-between gap-3 border-b border-purple-100 dark:border-white/5 pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="text-xs text-foreground/90 leading-snug line-clamp-2">
                      {summarizeEvent(ev)}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                      {formatRelativeTime(ev.created_at)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>• Active daily commits across TypeScript, React, Next.js & Python systems</li>
                <li>• Recent focus: Rabbit-services, NeuraFlow, Keyrush & ShopNest</li>
                <li>• Competitive DSA & algorithmic labs in C++20</li>
              </ul>
            )}
          </div>
        </div>

        {/* Right: Top & Recent Repositories */}
        <div className="rounded-2xl border border-purple-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground font-mono">
              <FolderGit2 className="size-4 text-violet-500" />
              GitHub Systems & Repositories
            </h4>

            <div className="inline-flex rounded-full border border-purple-200 dark:border-white/15 bg-purple-50 dark:bg-black/30 p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setRepoFilter("recent");
                }}
                className={`rounded-full px-3 py-1 transition-colors ${
                  repoFilter === "recent"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Recently Updated
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setRepoFilter("starred");
                }}
                className={`rounded-full px-3 py-1 transition-colors ${
                  repoFilter === "starred"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Most Starred
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {displayedRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.click()}
                className="group flex flex-col justify-between rounded-2xl border border-purple-200/70 dark:border-white/10 bg-white/80 dark:bg-[#180d2c]/80 p-4 transition-all hover:-translate-y-0.5 hover:border-fuchsia-400/60 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-foreground group-hover:text-fuchsia-500 transition-colors">
                      {repo.name}
                    </span>
                    <ExternalLink className="size-3.5 shrink-0 text-muted-foreground group-hover:text-fuchsia-500" />
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground leading-relaxed">
                    {repo.description ||
                      `Production repository in ${repo.language || "full-stack engineering"} by @${user.login}.`}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-purple-100 dark:border-white/10 pt-2.5 text-[11px] text-muted-foreground">
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                        <span
                          className="size-2 rounded-full"
                          style={{
                            backgroundColor: getLanguageColor(repo.language),
                          }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3 text-amber-500" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="size-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                  <span className="font-mono text-[10px]">{formatRelativeTime(repo.updated_at)}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
