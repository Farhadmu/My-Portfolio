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
  BarChart3,
  ShieldCheck,
  Eye,
  Upload,
  Image as ImageIcon,
  Video,
  X,
} from "lucide-react";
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
  ensureCompactImage,
  type BlogPost,
  type DynamicProject,
  type DynamicExperience,
  type ImpactStatItem,
} from "@/lib/supabase";
import { adminLoginFn, adminLogoutFn, checkAdminSessionFn } from "@/functions/public-actions";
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
  const [activeTab, setActiveTab] = useState<"projects" | "hackathons" | "blogs" | "impact">(
    "projects",
  );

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

        {/* Focused 4-Tab Navigation */}
        <div className="mb-8 flex flex-wrap gap-2">
          {[
            { id: "projects" as const, label: "Projects", Icon: FolderGit2 },
            { id: "hackathons" as const, label: "Hackathons", Icon: Trophy },
            { id: "blogs" as const, label: "Blogs", Icon: BookOpen },
            { id: "impact" as const, label: "Impact Stats (4 Cards)", Icon: BarChart3 },
          ].map(({ id, label, Icon }) => (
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
            </button>
          ))}
        </div>

        {activeTab === "projects" && <ProjectsManager />}
        {activeTab === "hackathons" && <HackathonsManager />}
        {activeTab === "blogs" && <BlogsManager />}
        {activeTab === "impact" && <ImpactStatsManager />}
      </main>

      <Footer />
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
