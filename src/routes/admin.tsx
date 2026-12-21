import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Lock,
  KeyRound,
  Plus,
  Trash2,
  Edit,
  Save,
  ArrowLeft,
  BookOpen,
  FolderGit2,
  Trophy,
  Award,
  BarChart3,
  ShieldCheck,
  Eye,
  Upload,
  Image as ImageIcon,
  Video,
  X,
  Mail,
  CheckCheck,
  Clock,
  TrendingUp,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { profile } from "@/data/portfolio";
import {
  getBlogs,
  saveBlog,
  deleteBlog,
  getProjects,
  saveProject,
  deleteProject,
  getExperiences,
  saveExperience,
  getImpactStats,
  saveImpactStats,
  getCertificates,
  saveCertificate,
  deleteCertificate,
  getDirectMessages,
  markMessageRead,
  markMessageReplied,
  deleteDirectMessage,
  ensureCompactImage,
  type BlogPost,
  type DynamicProject,
  type DynamicExperience,
  type DynamicCertificate,
  type DirectMessage,
  type ImpactStatItem,
} from "@/lib/supabase";
import {
  adminLoginFn,
  adminLogoutFn,
  checkAdminSessionFn,
  getAdminMessagesFn,
  markAdminMessageReadFn,
  markAdminMessageRepliedFn,
  deleteAdminMessageFn,
  getPortfolioVisitStatsFn,
} from "@/functions/public-actions";
import { toast } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: `Admin CMS — ${profile.name}` }],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [activeTab, setActiveTab] = useState<
    "messages" | "projects" | "hackathons" | "certificates" | "blogs" | "impact"
  >("messages");
  const [visitStats, setVisitStats] = useState({ lastYear: 0, last30Days: 0, today: 0 });
  const [unreadCount, setUnreadCount] = useState(0);

  const loadDashboardOverview = async () => {
    try {
      const stats = await getPortfolioVisitStatsFn();
      setVisitStats({
        lastYear: stats.lastYear,
        last30Days: stats.last30Days,
        today: stats.today,
      });
    } catch {
      // ignore
    }

    try {
      const [serverMsgs, localMsgs] = await Promise.all([
        getAdminMessagesFn().catch(() => [] as DirectMessage[]),
        getDirectMessages().catch(() => [] as DirectMessage[]),
      ]);
      const seen = new Set<string>();
      const merged: DirectMessage[] = [];
      for (const m of [...serverMsgs, ...localMsgs]) {
        const key = `${m.email.toLowerCase()}::${m.message}`;
        if (!seen.has(key)) {
          seen.add(key);
          merged.push(m);
        }
      }
      setUnreadCount(merged.filter((m) => !m.read).length);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    loadDashboardOverview();
    const onChange = () => loadDashboardOverview();
    window.addEventListener("portfolio_data_changed", onChange);
    return () => window.removeEventListener("portfolio_data_changed", onChange);
  }, [isAuthenticated]);

  useEffect(() => {
    let active = true;
    checkAdminSessionFn()
      .then((res) => {
        if (active) setIsAuthenticated(Boolean(res.authenticated));
      })
      .catch(() => {
        if (active) setIsAuthenticated(false);
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const passcode = passcodeInput.trim();
    if (!passcode) {
      toast.error("Please enter your passcode.");
      return;
    }
    setIsLoggingIn(true);
    try {
      await adminLoginFn({ data: { passcode } });
      setIsAuthenticated(true);
      setPasscodeInput("");
      toast.success("Admin access granted!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Incorrect passcode.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await adminLogoutFn();
    } finally {
      setIsAuthenticated(false);
      toast.info("Logged out of Admin panel.");
    }
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="text-sm text-muted-foreground">Verifying admin session...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="bg-cosmic flex min-h-screen items-center justify-center px-4 text-white">
        <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#120922]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-8">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg">
            <Lock className="size-6" />
          </div>
          <h1 className="text-center text-2xl font-extrabold tracking-tight">Admin Portal</h1>
          <p className="mt-2 text-center text-xs text-purple-200/75 sm:text-sm">
            Enter your passcode to manage Projects, Hackathons, Blogs, and Impact Stats.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-purple-300" />
              <input
                type="password"
                placeholder="Enter passcode..."
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-purple-200/50 focus:border-fuchsia-400 focus:outline-none"
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="btn-brand-gradient w-full rounded-full py-2.5 text-sm font-bold disabled:opacity-60"
            >
              {isLoggingIn ? "Verifying..." : "Unlock Dashboard"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-purple-200/75 hover:text-white"
            >
              <ArrowLeft className="size-3.5" /> Back to portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 pt-28 pb-20 sm:px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="size-3.5" /> Admin Mode
            </span>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Portfolio Content Manager
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-4 py-2 text-xs font-semibold hover:bg-secondary/80"
            >
              <Eye className="size-3.5" /> View Blog
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-500 hover:bg-rose-500/20"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Traffic & Inbox Summary Strip */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase text-muted-foreground">
              <span>Last 1 Year Visits</span>
              <Eye className="size-4 text-fuchsia-500" />
            </div>
            <div className="mt-2 text-2xl font-black">{visitStats.lastYear.toLocaleString()}</div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">365-day portfolio views</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase text-muted-foreground">
              <span>Last 30 Days</span>
              <TrendingUp className="size-4 text-emerald-500" />
            </div>
            <div className="mt-2 text-2xl font-black">{visitStats.last30Days.toLocaleString()}</div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">Monthly traffic</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase text-muted-foreground">
              <span>Today&apos;s Views</span>
              <Clock className="size-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl font-black">{visitStats.today.toLocaleString()}</div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">Active today</div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase text-muted-foreground">
              <span>Unread Messages</span>
              <Mail className="size-4 text-violet-500" />
            </div>
            <div className="mt-2 text-2xl font-black">{unreadCount}</div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">Direct inquiries</div>
          </div>
        </div>

        {/* Focused 6-Tab Navigation */}
        <div className="mb-8 flex flex-wrap gap-2">
          {[
            { id: "messages" as const, label: "Messages", Icon: Mail, badge: unreadCount },
            { id: "projects" as const, label: "Projects", Icon: FolderGit2 },
            { id: "hackathons" as const, label: "Hackathons", Icon: Trophy },
            { id: "certificates" as const, label: "Certificates", Icon: Award },
            { id: "blogs" as const, label: "Blogs", Icon: BookOpen },
            { id: "impact" as const, label: "Impact Stats (4 Cards)", Icon: BarChart3 },
          ].map(({ id, label, Icon, badge }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                activeTab === id
                  ? "btn-brand-gradient"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="size-4" />
              <span>{label}</span>
              {typeof badge === "number" && badge > 0 && (
                <span className="rounded-full bg-emerald-500 px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {activeTab === "messages" && <MessagesManager onChanged={loadDashboardOverview} />}
        {activeTab === "projects" && <ProjectsManager />}
        {activeTab === "hackathons" && <HackathonsManager />}
        {activeTab === "certificates" && <CertificatesManager />}
        {activeTab === "blogs" && <BlogsManager />}
        {activeTab === "impact" && <ImpactStatsManager />}
      </main>

      <Footer />
    </div>
  );
}

/* =========================================================
   0. DIRECT MESSAGES INBOX MANAGER
   ========================================================= */
function MessagesManager({ onChanged }: { onChanged: () => void }) {
  const [messages, setMessages] = useState<DirectMessage[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [serverMsgs, localMsgs] = await Promise.all([
        getAdminMessagesFn().catch(() => [] as DirectMessage[]),
        getDirectMessages().catch(() => [] as DirectMessage[]),
      ]);
      const merged: DirectMessage[] = [];
      const seen = new Set<string>();
      for (const m of [...serverMsgs, ...localMsgs]) {
        const key = `${m.email.toLowerCase()}::${m.message}`;
        if (!seen.has(key)) {
          seen.add(key);
          merged.push(m);
        }
      }
      merged.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setMessages(merged);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleMarkRead = async (m: DirectMessage) => {
    await markAdminMessageReadFn({ data: { id: m.id } }).catch(() => {});
    await markMessageRead(m.id).catch(() => {});
    toast.success("Marked as read");
    await load();
    onChanged();
  };

  const handleReply = async (m: DirectMessage) => {
    await markAdminMessageRepliedFn({ data: { id: m.id } }).catch(() => {});
    await markMessageReplied(m.id).catch(() => {});
    window.open(
      `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent(`Re: ${m.topic || "Portfolio Inquiry"}`)}`,
      "_blank",
    );
    await load();
    onChanged();
  };

  const handleDelete = async (m: DirectMessage) => {
    if (!confirm(`Delete message from ${m.name}?`)) return;
    await deleteAdminMessageFn({ data: { id: m.id } }).catch(() => {});
    await deleteDirectMessage(m.id).catch(() => {});
    toast.success("Message deleted");
    await load();
    onChanged();
  };

  const formatTime = (iso: string) => {
    try {
      return formatDistanceToNow(new Date(iso), { addSuffix: true });
    } catch {
      return "recently";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-5 shadow-xs">
        <div>
          <h2 className="text-lg font-extrabold">Direct Messages Inbox</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Messages submitted from the portfolio Contact section and quick message modal.
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          className="rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-bold hover:bg-secondary/80"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          Loading inbox...
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
          <Mail className="mx-auto size-10 text-muted-foreground/60" />
          <p className="mt-3 text-sm font-semibold text-foreground">No messages yet</p>
          <p className="mt-1 text-xs text-muted-foreground">
            When visitors submit the Contact form, their messages will appear right here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`rounded-2xl border p-5 shadow-xs transition-all ${
                m.read
                  ? "border-border bg-card"
                  : "border-fuchsia-500/40 bg-fuchsia-500/5 ring-1 ring-fuchsia-500/20"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {!m.read && (
                      <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">
                        New
                      </span>
                    )}
                    {m.replied && (
                      <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] font-bold text-violet-500">
                        Replied
                      </span>
                    )}
                    <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                      {m.topic || "General Inquiry"}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {formatTime(m.createdAt)}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-extrabold text-foreground">
                    {m.name}{" "}
                    <span className="text-xs font-medium text-muted-foreground">
                      &lt;{m.email}&gt;
                    </span>
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  {!m.read && (
                    <button
                      type="button"
                      onClick={() => handleMarkRead(m)}
                      className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold hover:bg-secondary"
                    >
                      <CheckCheck className="size-3.5 text-emerald-500" />
                      <span>Mark Read</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleReply(m)}
                    className="btn-brand-gradient inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold"
                  >
                    <Mail className="size-3.5" />
                    <span>Reply</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(m)}
                    aria-label={`Delete message from ${m.name}`}
                    className="rounded-lg border border-rose-500/30 p-1.5 text-rose-500 hover:bg-rose-500/10"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap rounded-xl border border-border/60 bg-secondary/30 p-3.5 text-sm leading-relaxed text-foreground">
                {m.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================
   1. PROJECTS MANAGER (Upload / Edit / Delete)
   ========================================================= */
function ProjectsManager() {
  const [projects, setProjects] = useState<DynamicProject[]>([]);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [category, setCategory] = useState("Full Stack");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [tech, setTech] = useState("React, TypeScript, Tailwind");
  const [live, setLive] = useState("");
  const [github, setGithub] = useState("");
  const [featured, setFeatured] = useState(false);

  const load = () => getProjects().then(setProjects);
  useEffect(() => {
    load();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      if (typeof ev.target?.result === "string") {
        const compact = await ensureCompactImage(ev.target.result, 960, 600, 0.85);
        setImage(compact);
        toast.success("Project image uploaded!");
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setEditingSlug(null);
    setTitle("");
    setTagline("");
    setCategory("Full Stack");
    setDescription("");
    setImage("");
    setTech("React, TypeScript, Tailwind");
    setLive("");
    setGithub("");
    setFeatured(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast.error("Title and description are required.");
      return;
    }

    const slug =
      editingSlug ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const techArr = tech
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    await saveProject({
      slug,
      title: title.trim(),
      tagline: tagline.trim(),
      category: category.trim() || "Full Stack",
      description: description.trim(),
      image:
        image.trim() ||
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=900&auto=format&fit=crop",
      tech: techArr,
      stack: techArr,
      ...(live.trim() ? { live: live.trim() } : {}),
      ...(github.trim() ? { github: github.trim() } : {}),
      featured,
    });

    toast.success(editingSlug ? "Project updated!" : "Project added!");
    resetForm();
    load();
  };

  const handleEdit = (p: DynamicProject) => {
    setEditingSlug(p.slug);
    setTitle(p.title);
    setTagline(p.tagline || "");
    setCategory(p.category || "Full Stack");
    setDescription(p.description);
    setImage(p.image);
    setTech(p.tech.join(", "));
    setLive(p.live || "");
    setGithub(p.github || "");
    setFeatured(Boolean(p.featured));
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("Delete this project?")) return;
    await deleteProject(slug);
    toast.success("Project deleted.");
    load();
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-border bg-card p-6 shadow-md space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">
            {editingSlug ? "Edit Project" : "Upload New Project"}
          </h2>
          {editingSlug && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            placeholder="Project Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Tagline (e.g. Home Service Marketplace)"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Category (Full Stack / Frontend / AI)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Tech Stack (comma separated)"
            value={tech}
            onChange={(e) => setTech(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="url"
            placeholder="Live Demo URL"
            value={live}
            onChange={(e) => setLive(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="url"
            placeholder="GitHub Repo URL"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="rounded-2xl border border-border bg-secondary/20 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold">
              <ImageIcon className="size-4 text-primary" /> Project Screenshot (URL or Upload)
            </span>
            <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary hover:bg-primary/20">
              <Upload className="size-3.5" />
              <span>Upload Image</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
          <input
            type="text"
            placeholder="Paste image URL or upload above..."
            value={image.startsWith("data:") ? "[Uploaded Image Ready]" : image}
            onChange={(e) => {
              if (!e.target.value.startsWith("[Uploaded")) setImage(e.target.value);
            }}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
          />
          {image && (
            <img src={image} alt="Preview" className="h-32 rounded-xl object-cover border border-border" />
          )}
        </div>

        <textarea
          rows={3}
          required
          placeholder="Project Description *"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
        />

        <div className="flex items-center justify-between">
          <label className="inline-flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="rounded"
            />
            <span>Featured Project</span>
          </label>

          <button
            type="submit"
            className="btn-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
          >
            <Save className="size-4" />
            <span>{editingSlug ? "Update Project" : "Add Project"}</span>
          </button>
        </div>
      </form>

      {/* Projects List */}
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <div
            key={p.slug}
            className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs"
          >
            <div className="flex items-center gap-3 min-w-0">
              <img src={p.image} alt={p.title} className="size-14 rounded-xl object-cover shrink-0" />
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold">{p.title}</h3>
                <p className="truncate text-xs text-muted-foreground">{p.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(p)}
                aria-label={`Edit ${p.title}`}
                className="rounded-lg border border-border p-2 hover:bg-secondary"
              >
                <Edit className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(p.slug)}
                aria-label={`Delete ${p.title}`}
                className="rounded-lg border border-rose-500/30 p-2 text-rose-500 hover:bg-rose-500/10"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   2. HACKATHONS MANAGER (Upload / Edit / Delete + Image)
   ========================================================= */
function HackathonsManager() {
  const [items, setItems] = useState<DynamicExperience[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [org, setOrg] = useState("");
  const [period, setPeriod] = useState("");
  const [highlight, setHighlight] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState("");
  const [live, setLive] = useState("");

  const load = () => getExperiences().then(setItems);
  useEffect(() => {
    load();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      if (typeof ev.target?.result === "string") {
        const compact = await ensureCompactImage(ev.target.result, 900, 560, 0.85);
        setImage(compact);
        toast.success("Hackathon card image uploaded!");
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setEditingIndex(null);
    setTitle("");
    setOrg("");
    setPeriod("");
    setHighlight("");
    setBody("");
    setImage("");
    setLive("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !org.trim() || !body.trim()) {
      toast.error("Title, organization, and summary are required.");
      return;
    }

    const finalTitle = title.toLowerCase().includes("hackathon")
      ? title.trim()
      : `${title.trim()} — Hackathon`;

    const entry: DynamicExperience = {
      title: finalTitle,
      org: org.trim(),
      period: period.trim() || "2026",
      status: "completed",
      tags: ["Hackathon"],
      body: body.trim(),
      ...(highlight.trim() ? { highlight: highlight.trim() } : {}),
      ...(image.trim() ? { image: image.trim() } : {}),
      ...(live.trim() ? { live: live.trim() } : {}),
    };

    const next =
      editingIndex !== null
        ? items.map((item, idx) => (idx === editingIndex ? entry : item))
        : [entry, ...items];

    await saveExperience(next as Parameters<typeof saveExperience>[0]);
    setItems(next);
    toast.success(editingIndex !== null ? "Hackathon updated!" : "Hackathon card added!");
    resetForm();
  };

  const handleDelete = async (idx: number) => {
    if (!confirm("Delete this entry?")) return;
    const next = items.filter((_, i) => i !== idx);
    await saveExperience(next as Parameters<typeof saveExperience>[0]);
    setItems(next);
    toast.success("Entry deleted.");
  };

  const handleEdit = (item: DynamicExperience, idx: number) => {
    setEditingIndex(idx);
    setTitle(item.title);
    setOrg(item.org);
    setPeriod(item.period);
    setHighlight(item.highlight || "");
    setBody(item.body);
    setImage(item.image || "");
    setLive(item.live || "");
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-border bg-card p-6 shadow-md space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">
            {editingIndex !== null ? "Edit Hackathon Card" : "Upload Hackathon Card"}
          </h2>
          {editingIndex !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            placeholder="Hackathon Name *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Team / Organizer *"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Date / Period (e.g. Jul 2026)"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Achievement Badge (e.g. 6th place out of 700+ teams)"
            value={highlight}
            onChange={(e) => setHighlight(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
        </div>

        <input
          type="url"
          placeholder="Live Demo / Project Link (optional)"
          value={live}
          onChange={(e) => setLive(e.target.value)}
          className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
        />

        <div className="rounded-2xl border border-border bg-secondary/20 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold">
              <ImageIcon className="size-4 text-primary" /> Hackathon Card Image (shown directly on card)
            </span>
            <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary hover:bg-primary/20">
              <Upload className="size-3.5" />
              <span>Upload Photo</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
          <input
            type="text"
            placeholder="Paste image URL or upload above..."
            value={image.startsWith("data:") ? "[Uploaded Image Ready]" : image}
            onChange={(e) => {
              if (!e.target.value.startsWith("[Uploaded")) setImage(e.target.value);
            }}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
          />
          {image && (
            <div className="relative inline-block">
              <img src={image} alt="Preview" className="h-32 rounded-xl object-cover border border-border" />
              <button
                type="button"
                onClick={() => setImage("")}
                className="absolute -top-2 -right-2 rounded-full bg-rose-600 p-1 text-white"
              >
                <X className="size-3" />
              </button>
            </div>
          )}
        </div>

        <textarea
          rows={3}
          required
          placeholder="What did you build & achieve? *"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
        />

        <button
          type="submit"
          className="btn-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
        >
          <Plus className="size-4" />
          <span>{editingIndex !== null ? "Update Hackathon" : "Add Hackathon Card"}</span>
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item, idx) => (
          <div
            key={`${item.title}-${idx}`}
            className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs"
          >
            <div className="flex items-center gap-3 min-w-0">
              {item.image ? (
                <img src={item.image} alt={item.title} className="size-14 rounded-xl object-cover shrink-0" />
              ) : (
                <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Trophy className="size-6" />
                </span>
              )}
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold">{item.title}</h3>
                <p className="truncate text-xs text-muted-foreground">
                  {item.org} · {item.period}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(item, idx)}
                className="rounded-lg border border-border p-2 hover:bg-secondary"
              >
                <Edit className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(idx)}
                className="rounded-lg border border-rose-500/30 p-2 text-rose-500 hover:bg-rose-500/10"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   3. BLOGS MANAGER (Upload / Edit / Delete)
   ========================================================= */
function BlogsManager() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Full Stack");
  const [tags, setTags] = useState("React, Next.js, Architecture");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [featured, setFeatured] = useState(false);

  const load = () => getBlogs().then(setBlogs);
  useEffect(() => {
    load();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      if (typeof ev.target?.result === "string") {
        const compact = await ensureCompactImage(ev.target.result, 1000, 620, 0.85);
        setCoverImage(compact);
        toast.success("Blog cover uploaded!");
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setCategory("Full Stack");
    setTags("React, Next.js, Architecture");
    setExcerpt("");
    setContent("");
    setCoverImage("");
    setVideoUrl("");
    setFeatured(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("Blog title and content are required.");
      return;
    }

    await saveBlog({
      ...(editingId ? { id: editingId } : {}),
      title: title.trim(),
      category: category.trim() || "Full Stack",
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      excerpt: excerpt.trim() || `${content.trim().slice(0, 140)}...`,
      content: content.trim(),
      ...(coverImage.trim() ? { coverImage: coverImage.trim() } : {}),
      ...(videoUrl.trim() ? { videoUrl: videoUrl.trim() } : {}),
      authorName: profile.name,
      authorRole: profile.subRole,
      authorAvatar: profile.photo,
      readTime: `${Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 180))} min read`,
      featured,
      published: true,
      status: "published",
    });

    toast.success(editingId ? "Blog updated!" : "Blog published!");
    resetForm();
    load();
  };

  const handleEdit = (b: BlogPost) => {
    setEditingId(b.id);
    setTitle(b.title);
    setCategory(b.category);
    setTags(b.tags.join(", "));
    setExcerpt(b.excerpt);
    setContent(b.content);
    setCoverImage(b.coverImage || "");
    setVideoUrl(b.videoUrl || "");
    setFeatured(Boolean(b.featured));
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this blog post?")) return;
    await deleteBlog(id);
    toast.success("Blog deleted.");
    load();
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-border bg-card p-6 shadow-md space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">
            {editingId ? "Edit Blog Post" : "Publish New Blog Post"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <input
          type="text"
          required
          placeholder="Blog Title *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm font-semibold"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Category (e.g. Full Stack, AI, Web Dev)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Tags (comma separated)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="rounded-2xl border border-border bg-secondary/20 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold">
              <ImageIcon className="size-4 text-primary" /> Cover Image (URL or Upload)
            </span>
            <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-bold text-primary hover:bg-primary/20">
              <Upload className="size-3.5" />
              <span>Upload Cover</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
          <input
            type="text"
            placeholder="Paste cover image URL..."
            value={coverImage.startsWith("data:") ? "[Uploaded Cover Ready]" : coverImage}
            onChange={(e) => {
              if (!e.target.value.startsWith("[Uploaded")) setCoverImage(e.target.value);
            }}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
          />
          {coverImage && (
            <img src={coverImage} alt="Cover" className="h-32 rounded-xl object-cover border border-border" />
          )}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-border bg-secondary/20 px-3.5 py-2">
          <Video className="size-4 text-rose-500 shrink-0" />
          <input
            type="text"
            placeholder="Optional YouTube / Video URL"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="w-full bg-transparent text-xs focus:outline-none"
          />
        </div>

        <textarea
          rows={2}
          placeholder="Short Excerpt (shown on card)"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
        />

        <textarea
          rows={6}
          required
          placeholder="Full Blog Content (Markdown & ```code blocks``` supported) *"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm font-mono"
        />

        <div className="flex items-center justify-between">
          <label className="inline-flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="rounded"
            />
            <span>Pin as Featured Post</span>
          </label>

          <button
            type="submit"
            className="btn-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
          >
            <Save className="size-4" />
            <span>{editingId ? "Update Post" : "Publish Post"}</span>
          </button>
        </div>
      </form>

      <div className="grid gap-4 sm:grid-cols-2">
        {blogs.map((b) => (
          <div
            key={b.id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs"
          >
            <div className="flex items-center gap-3 min-w-0">
              {b.coverImage ? (
                <img src={b.coverImage} alt={b.title} className="size-14 rounded-xl object-cover shrink-0" />
              ) : (
                <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="size-6" />
                </span>
              )}
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold">{b.title}</h3>
                <p className="truncate text-xs text-muted-foreground">{b.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(b)}
                className="rounded-lg border border-border p-2 hover:bg-secondary"
              >
                <Edit className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(b.id)}
                className="rounded-lg border border-rose-500/30 p-2 text-rose-500 hover:bg-rose-500/10"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   4. IMPACT STATS MANAGER (4 Highlight Cards)
   ========================================================= */
function ImpactStatsManager() {
  const [stats, setStats] = useState<ImpactStatItem[]>([]);

  useEffect(() => {
    setStats(getImpactStats());
  }, []);

  const updateField = (idx: number, field: keyof ImpactStatItem, val: string) => {
    setStats((prev) => prev.map((item, i) => (i === idx ? { ...item, [field]: val } : item)));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveImpactStats(stats);
    toast.success("Impact Stats updated on homepage!");
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-3xl border border-border bg-card p-6 shadow-md space-y-6"
    >
      <div>
        <h2 className="text-lg font-extrabold">Update 4 Impact Stat Cards</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Edit the numbers, titles, and subtitles shown on the 4 highlight cards on your homepage.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {stats.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-2xl border border-border bg-secondary/20 p-4 space-y-3"
          >
            <div className="font-mono text-[11px] font-bold uppercase text-primary">
              Card 0{idx + 1}
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-muted-foreground mb-1">
                Big Metric Value (e.g. 10+, 6th, 500+, 99%)
              </label>
              <input
                type="text"
                required
                value={item.value}
                onChange={(e) => updateField(idx, "value", e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-muted-foreground mb-1">
                Card Title
              </label>
              <input
                type="text"
                required
                value={item.title}
                onChange={(e) => updateField(idx, "title", e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-muted-foreground mb-1">
                Subtitle
              </label>
              <input
                type="text"
                required
                value={item.sub}
                onChange={(e) => updateField(idx, "sub", e.target.value)}
                className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs"
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="btn-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
      >
        <Save className="size-4" />
        <span>Save Impact Stats</span>
      </button>
    </form>
  );
}

/* =========================================================
   5. CERTIFICATES MANAGER (Add / Edit / Delete)
   ========================================================= */
function CertificatesManager() {
  const [certificates, setCertificates] = useState<DynamicCertificate[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [date, setDate] = useState("");
  const [badge, setBadge] = useState("Excellence");
  const [credentialId, setCredentialId] = useState("");
  const [image, setImage] = useState("");
  const [summary, setSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [verifyUrl, setVerifyUrl] = useState("");

  const load = () => getCertificates().then(setCertificates);
  useEffect(() => {
    load();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      if (typeof ev.target?.result === "string") {
        const compact = await ensureCompactImage(ev.target.result, 1200, 900, 0.88);
        setImage(compact);
        toast.success("Certificate image uploaded!");
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setIssuer("");
    setDate("");
    setBadge("Excellence");
    setCredentialId("");
    setImage("");
    setSummary("");
    setSkills("");
    setVerifyUrl("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim() || !date.trim()) {
      toast.error("Title, issuer, and date are required.");
      return;
    }

    const skillsArr = skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    await saveCertificate({
      id: editingId || `cert-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      date: date.trim(),
      badge: badge.trim() || "Verified",
      ...(credentialId.trim() ? { credentialId: credentialId.trim() } : {}),
      ...(image.trim() ? { image: image.trim() } : {}),
      ...(summary.trim() ? { summary: summary.trim() } : {}),
      ...(skillsArr.length > 0 ? { skills: skillsArr } : {}),
      ...(verifyUrl.trim() ? { verifyUrl: verifyUrl.trim() } : {}),
    });

    toast.success(editingId ? "Certificate updated!" : "Certificate added!");
    resetForm();
    load();
  };

  const handleEdit = (c: DynamicCertificate) => {
    setEditingId(c.id || c.title);
    setTitle(c.title);
    setIssuer(c.issuer);
    setDate(c.date);
    setBadge(c.badge || "Excellence");
    setCredentialId(c.credentialId || "");
    setImage(c.image || "");
    setSummary(c.summary || "");
    setSkills((c.skills || []).join(", "));
    setVerifyUrl(c.verifyUrl || "");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this certificate?")) return;
    await deleteCertificate(id);
    toast.success("Certificate deleted!");
    if (editingId === id) resetForm();
    load();
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-border bg-card p-6 shadow-md space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold">
            {editingId ? "Edit Certificate" : "Add New Certificate"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" /> Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            required
            placeholder="Certificate Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Issuer (e.g. Programming Hero · Batch 13) *"
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Date / Validity (e.g. Oct 2026) *"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <select
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          >
            <option value="Excellence">Excellence</option>
            <option value="Blackbelt">Blackbelt</option>
            <option value="Hackathon">Hackathon</option>
            <option value="Recommendation">Recommendation</option>
            <option value="Verified">Verified</option>
          </select>
          <input
            type="text"
            placeholder="Credential ID (e.g. L2B7-1067)"
            value={credentialId}
            onChange={(e) => setCredentialId(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Skills (comma-separated, e.g. React, Next.js)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
          />
        </div>

        <input
          type="text"
          placeholder="Optional Verification URL (https://...)"
          value={verifyUrl}
          onChange={(e) => setVerifyUrl(e.target.value)}
          className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
        />

        <div className="rounded-2xl border border-dashed border-border bg-secondary/20 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold">
              <ImageIcon className="size-4 text-primary" /> Certificate Image (Upload or URL)
            </span>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary/15 px-3.5 py-1.5 text-xs font-bold text-primary hover:bg-primary/25">
              <Upload className="size-3.5" />
              <span>Upload Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
          <input
            type="text"
            placeholder="Or paste certificate image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs"
          />
          {image && (
            <img
              src={image}
              alt="Certificate preview"
              className="h-36 rounded-xl object-contain border border-border bg-zinc-950 p-1"
            />
          )}
        </div>

        <textarea
          rows={3}
          placeholder="Short description / achievement summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-sm"
        />

        <button
          type="submit"
          className="btn-brand-gradient inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
        >
          <Plus className="size-4" />
          <span>{editingId ? "Update Certificate" : "Add Certificate"}</span>
        </button>
      </form>

      {/* Existing Certificates List */}
      <div className="grid gap-4 sm:grid-cols-2">
        {certificates.map((c) => {
          const cid = c.id || c.title;
          return (
            <div
              key={cid}
              className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                {c.image ? (
                  <img
                    src={c.image}
                    alt={c.title}
                    className="size-16 rounded-xl object-cover shrink-0 border border-border"
                  />
                ) : (
                  <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Award className="size-6" />
                  </span>
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    {c.badge && (
                      <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                        {c.badge}
                      </span>
                    )}
                    <span className="font-mono text-[10px] text-muted-foreground">{c.date}</span>
                  </div>
                  <h3 className="mt-1 truncate text-sm font-bold">{c.title}</h3>
                  <p className="truncate text-xs text-muted-foreground">{c.issuer}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleEdit(c)}
                  aria-label={`Edit ${c.title}`}
                  className="rounded-lg border border-border p-2 hover:bg-secondary"
                >
                  <Edit className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(cid)}
                  aria-label={`Delete ${c.title}`}
                  className="rounded-lg border border-rose-500/30 p-2 text-rose-500 hover:bg-rose-500/10"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
