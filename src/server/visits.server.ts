import { promises as fs } from "node:fs";
import path from "node:path";
import { getServerSupabaseClient } from "./auth.server";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const ONE_YEAR_MS = 365 * ONE_DAY_MS;
const DATA_DIR = path.join(process.cwd(), ".data");
const VISITS_FILE = path.join(DATA_DIR, "portfolio-visits.json");

let memoryVisits: number[] = [];

export interface VisitStats {
  lastYear: number;
  last30Days: number;
  today: number;
  source: "supabase" | "server" | "memory";
}

async function readLocalVisits(): Promise<number[]> {
  try {
    const raw = await fs.readFile(VISITS_FILE, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      const valid = parsed.filter((n): n is number => typeof n === "number" && Number.isFinite(n));
      memoryVisits = valid;
      return valid;
    }
  } catch {
    // file may not exist yet or fs unavailable
  }
  return [...memoryVisits];
}

async function writeLocalVisits(timestamps: number[]): Promise<boolean> {
  memoryVisits = timestamps;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(VISITS_FILE, JSON.stringify(timestamps), "utf8");
    return true;
  } catch {
    return false;
  }
}

function summarizeTimestamps(timestamps: number[], now = Date.now(), source: VisitStats["source"]): VisitStats {
  const yearAgo = now - ONE_YEAR_MS;
  const monthAgo = now - 30 * ONE_DAY_MS;
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);
  const dayStart = startOfDay.getTime();

  let lastYear = 0;
  let last30Days = 0;
  let today = 0;

  for (const ts of timestamps) {
    if (ts >= yearAgo) lastYear += 1;
    if (ts >= monthAgo) last30Days += 1;
    if (ts >= dayStart) today += 1;
  }

  return { lastYear, last30Days, today, source };
}

export async function recordPortfolioVisit(): Promise<VisitStats> {
  const now = Date.now();
  const yearAgoIso = new Date(now - ONE_YEAR_MS).toISOString();

  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { error: insertErr } = await supabase
        .from("portfolio_visits")
        .insert({ visited_at: new Date(now).toISOString() });

      if (!insertErr) {
        const { data, error: selectErr } = await supabase
          .from("portfolio_visits")
          .select("visited_at")
          .gte("visited_at", yearAgoIso);

        if (!selectErr && Array.isArray(data)) {
          const timestamps = data
            .map((row: { visited_at?: string }) => (row.visited_at ? Date.parse(row.visited_at) : NaN))
            .filter((n) => Number.isFinite(n));
          return summarizeTimestamps(timestamps, now, "supabase");
        }
      }
    } catch {
      // fall through to local file/memory store
    }
  }

  const existing = await readLocalVisits();
  const pruned = existing.filter((ts) => ts >= now - ONE_YEAR_MS);
  pruned.push(now);
  const wrote = await writeLocalVisits(pruned);
  return summarizeTimestamps(pruned, now, wrote ? "server" : "memory");
}

export async function getPortfolioVisitStats(): Promise<VisitStats> {
  const now = Date.now();
  const yearAgoIso = new Date(now - ONE_YEAR_MS).toISOString();

  const supabase = getServerSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("portfolio_visits")
        .select("visited_at")
        .gte("visited_at", yearAgoIso);

      if (!error && Array.isArray(data)) {
        const timestamps = data
          .map((row: { visited_at?: string }) => (row.visited_at ? Date.parse(row.visited_at) : NaN))
          .filter((n) => Number.isFinite(n));
        return summarizeTimestamps(timestamps, now, "supabase");
      }
    } catch {
      // fall through
    }
  }

  const existing = await readLocalVisits();
  const pruned = existing.filter((ts) => ts >= now - ONE_YEAR_MS);
  return summarizeTimestamps(pruned, now, memoryVisits.length > 0 ? "server" : "memory");
}
