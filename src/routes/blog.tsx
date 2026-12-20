import { useState, useEffect, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Search,
  Heart,
  Share2,
  ArrowUpRight,
  BookOpen,
  Check,
  X,
  Send,
  ThumbsUp,
  Lightbulb,
  Award,
  Copy,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { profile } from "@/data/portfolio";
import { useDynamicBlogs } from "@/hooks/usePortfolioData";
import {
  reactToBlogPost,
  addCommentToBlogPost,
  incrementBlogViews,
  clapForBlogPost,
  type BlogPost,
} from "@/lib/supabase";
import { blogCommentSchema } from "@/lib/validation/schemas";
import { Footer } from "@/components/Footer";
import { sound } from "@/lib/sound";
import { toast } from "sonner";

function parseVideoEmbed(url: string) {
  if (!url || typeof url !== "string") return null;
  const cleanUrl = url.trim();

  const ytMatch = cleanUrl.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/i,
  );
  if (ytMatch && ytMatch[1]) {
    return {
      type: "youtube" as const,
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0`,
    };
  }

  const vimeoMatch = cleanUrl.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: "vimeo" as const,
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    };
  }

  if (
    cleanUrl.match(/\.(mp4|webm|ogg)($|\?)/i) ||
    cleanUrl.startsWith("blob:") ||
    cleanUrl.startsWith("data:video")
  ) {
    return { type: "direct" as const, embedUrl: cleanUrl };
  }

  return { type: "iframe" as const, embedUrl: cleanUrl };
}

function VideoPlayer({ url, title }: { url: string; title: string }) {
  const parsed = parseVideoEmbed(url);
  if (!parsed) return null;

  if (parsed.type === "direct") {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-black shadow-lg">
        <video src={parsed.embedUrl} controls playsInline className="h-full w-full object-contain" />
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-black shadow-lg">
      <iframe
        src={parsed.embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  );
}

const POSTS_PER_PAGE = 6;

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: `Blogs — ${profile.name}` },
      {
        name: "description",
        content: `Read technical articles, system design deep-dives, and development notes by ${profile.name}.`,
      },
      { property: "og:title", content: `Blogs — ${profile.name}` },
      { property: "og:type", content: "blog" },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { blogs, loading, error, reload } = useDynamicBlogs();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedSnippetIdx, setCopiedSnippetIdx] = useState<number | null>(null);
  const [readProgress, setReadProgress] = useState(0);

  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || blogs.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const postSlug = params.get("post");
    if (postSlug) {
      const match = blogs.find((b) => b.slug === postSlug || b.id === postSlug);
      if (match) {
        setSelectedBlog(match);
        incrementBlogViews(match.id);
      }
    }
  }, [blogs.length]);

  useEffect(() => {
    if (selectedBlog) {
      const refreshed = blogs.find((b) => b.id === selectedBlog.id);
      if (refreshed) setSelectedBlog(refreshed);
    }
  }, [blogs, selectedBlog]);

  const publishedBlogs = useMemo(() => {
    return blogs.filter((b) => b.published !== false && b.status !== "draft");
  }, [blogs]);

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    publishedBlogs.forEach((b) => {
      if (b.category) set.add(b.category);
    });
    return Array.from(set);
  }, [publishedBlogs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return publishedBlogs.filter((b) => {
      if (selectedCategory !== "All" && b.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [publishedBlogs, selectedCategory, search]);

  const featuredPost = useMemo(() => {
    return filtered.find((b) => b.featured) ?? filtered[0] ?? null;
  }, [filtered]);

  const gridSource = useMemo(() => {
    if (!featuredPost) return [];
    const rest = filtered.filter((b) => b.id !== featuredPost.id);
    return rest.length > 0 ? rest : filtered;
  }, [filtered, featuredPost]);

  const totalPages = Math.max(1, Math.ceil(gridSource.length / POSTS_PER_PAGE));
  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return gridSource.slice(start, start + POSTS_PER_PAGE);
  }, [gridSource, currentPage]);

  const openPost = (blog: BlogPost) => {
    sound.click();
    setSelectedBlog(blog);
    setReadProgress(0);
    incrementBlogViews(blog.id);
    reload();
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("post", blog.slug);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const closePost = () => {
    sound.click();
    setSelectedBlog(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("post");
      window.history.replaceState({}, "", url.toString());
    }
  };

  const handleShare = async (blog: BlogPost) => {
    const shareUrl = `${window.location.origin}/blog?post=${blog.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(blog.id);
      toast.success("Article link copied!");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("Could not copy link.");
    }
  };

  const handleReaction = async (
    blogId: string,
    type: "like" | "love" | "insightful" | "celebrate",
  ) => {
    sound.pop();
    await reactToBlogPost(blogId, type);
    reload();
    toast.success("Reaction saved!");
  };

  const handleClap = async (blogId: string) => {
    sound.pop();
    await clapForBlogPost(blogId);
    reload();
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBlog) return;

    const parsed = blogCommentSchema.safeParse({
      postId: selectedBlog.id,
      name: commentName.trim(),
      text: commentText.trim(),
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || "Please check your comment.");
      return;
    }

    setSubmittingComment(true);
    try {
      await addCommentToBlogPost(selectedBlog.id, {
        name: parsed.data.name,
        text: parsed.data.text,
      });
      setCommentName("");
      setCommentText("");
      sound.success();
      toast.success("Comment posted!");
      reload();
    } catch {
      toast.error("Failed to post comment.");
    } finally {
      setSubmittingComment(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#090512] text-slate-900 dark:text-white">
      {/* Top Soft Lavender-Pink Editorial Header & Featured Post (matching Programming Hero Blog UI) */}
      <div className="bg-gradient-to-b from-[#f3d9fa] via-[#f8edff] to-white dark:from-[#210d3b] dark:via-[#120822] dark:to-[#090512] pb-12">
        {/* Clean Editorial Top Bar */}
        <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6">
          <Link to="/" onClick={() => sound.click()} className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-xs font-extrabold text-white shadow-md">
              {profile.initials}
            </span>
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              Farhad<span className="text-violet-600 dark:text-fuchsia-400">.dev</span>
            </span>
          </Link>

          <nav className="flex items-center gap-5 text-sm font-semibold text-slate-700 dark:text-purple-100">
            <Link to="/" className="hover:text-violet-700 dark:hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-violet-700 dark:text-fuchsia-400 font-bold">Blogs</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 rounded-full border border-violet-200 dark:border-white/15 bg-white/70 dark:bg-white/10 px-3 py-1 text-xs font-bold text-violet-700 dark:text-purple-100 hover:bg-white dark:hover:bg-white/15"
            >
              <ShieldCheck className="size-3.5" />
              <span>Admin</span>
            </Link>
          </nav>

          {/* Search Box on Right */}
          <div className="relative w-full sm:w-64">
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search..."
              aria-label="Search blogs"
              className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#140c26] py-2 pl-4 pr-9 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 shadow-xs focus:border-violet-500 focus:outline-none"
            />
            <Search className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-violet-600 dark:text-fuchsia-400" />
          </div>
        </header>

        {/* Featured Blog Card */}
        <div className="mx-auto mt-2 max-w-6xl px-5">
          {loading ? (
            <div className="h-72 animate-pulse rounded-2xl bg-white/80 dark:bg-white/5 shadow-sm" />
          ) : featuredPost ? (
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 items-center gap-7 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#140c26] p-5 sm:p-7 shadow-[0_12px_40px_-15px_rgba(124,58,237,0.16)] lg:grid-cols-[0.44fr_0.56fr]"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
                {featuredPost.coverImage ? (
                  <img
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="grid size-full place-items-center bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white">
                    <BookOpen className="size-10 opacity-75" />
                  </div>
                )}
              </div>

              <div>
                <h1 className="text-2xl font-extrabold leading-snug text-slate-900 dark:text-white sm:text-3xl">
                  {featuredPost.title}
                </h1>

                <p className="mt-2 text-xs font-medium text-slate-500 dark:text-purple-200/70">
                  {featuredPost.authorName} ·{" "}
                  {new Date(featuredPost.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>

                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-purple-100/80">
                  {featuredPost.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => openPost(featuredPost)}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#9333ea] px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-500/25 transition-all hover:brightness-110"
                >
                  Read More
                </button>
              </div>
            </motion.article>
          ) : null}
        </div>
      </div>

      {/* Recent Blogs Section */}
      <main className="mx-auto max-w-6xl px-5 py-10 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Recent Blogs
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  sound.click();
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  selectedCategory === cat
                    ? "bg-violet-600 text-white"
                    : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-purple-200 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearch("");
                setCurrentPage(1);
              }}
              className="ml-2 inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-fuchsia-400 underline underline-offset-4"
            >
              <span>See More Blog</span>
              <span className="grid size-6 place-items-center rounded-md bg-violet-600 text-white">
                <ArrowUpRight className="size-3.5" />
              </span>
            </button>
          </div>
        </div>

        {error ? (
          <div className="rounded-2xl border border-rose-300 bg-rose-50 dark:bg-rose-950/30 p-8 text-center">
            <p className="text-sm font-semibold text-rose-600">{error}</p>
            <button
              type="button"
              onClick={reload}
              className="mt-3 rounded-lg bg-violet-600 px-4 py-2 text-xs font-bold text-white"
            >
              Retry
            </button>
          </div>
        ) : paginatedPosts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-12 text-center">
            <BookOpen className="mx-auto size-10 text-slate-300" />
            <p className="mt-3 text-sm font-bold">No blog posts found</p>
          </div>
        ) : (
          <>
            {/* 3-Column Clean Editorial Cards (matching Programming Hero screenshot) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => openPost(post)}
                  className="group cursor-pointer flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#140c26] p-4 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
                      {post.coverImage ? (
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="grid size-full place-items-center bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
                          <BookOpen className="size-8 opacity-75" />
                        </div>
                      )}
                    </div>

                    <span className="mt-4 inline-block rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 px-3 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-purple-200">
                      {post.category}
                    </span>

                    <h3 className="mt-3 line-clamp-2 text-base font-extrabold leading-snug text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-fuchsia-400 transition-colors">
                      {post.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-purple-200/75">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    <span className="text-xs font-bold text-violet-700 dark:text-fuchsia-400 underline underline-offset-4">
                      Read More
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Numbered Pagination (1 2 3 ... Next ») */}
            {totalPages > 1 && (
              <div className="mt-10 flex flex-wrap items-center gap-1.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setCurrentPage(page);
                      window.scrollTo({ top: 320, behavior: "smooth" });
                    }}
                    className={`rounded-md border px-3 py-1.5 text-xs font-bold transition-colors ${
                      currentPage === page
                        ? "border-violet-600 bg-violet-600 text-white"
                        : "border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-purple-100 hover:bg-slate-200"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                {currentPage < totalPages && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setCurrentPage((p) => Math.min(totalPages, p + 1));
                    }}
                    className="rounded-md border border-slate-200 dark:border-white/15 bg-slate-100/80 dark:bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-purple-100 hover:bg-slate-200"
                  >
                    Next »
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-md"
            onClick={closePost}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              onScroll={(e) => {
                const el = e.currentTarget;
                const max = el.scrollHeight - el.clientHeight;
                if (max > 0) setReadProgress(Math.round((el.scrollTop / max) * 100));
              }}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#120922] shadow-2xl"
            >
              <div className="sticky top-0 z-20 h-1 w-full bg-purple-100 dark:bg-white/10">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-400 transition-all duration-150"
                  style={{ width: `${readProgress}%` }}
                />
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-purple-100 dark:bg-purple-500/20 px-3 py-1 text-xs font-bold text-violet-700 dark:text-fuchsia-300">
                    {selectedBlog.category}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleShare(selectedBlog)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/10"
                    >
                      {copiedId === selectedBlog.id ? (
                        <Check className="size-3.5 text-emerald-500" />
                      ) : (
                        <Share2 className="size-3.5" />
                      )}
                      <span>Share</span>
                    </button>
                    <button
                      type="button"
                      onClick={closePost}
                      aria-label="Close article"
                      className="grid size-8 place-items-center rounded-full border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/10"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                </div>

                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  {selectedBlog.title}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-purple-200/70">
                  <span className="font-semibold text-slate-800 dark:text-white">
                    {selectedBlog.authorName}
                  </span>
                  <span>·</span>
                  <span>{selectedBlog.readTime}</span>
                  <span>·</span>
                  <span>{selectedBlog.views ?? 0} views</span>
                </div>

                {selectedBlog.coverImage && (
                  <img
                    src={selectedBlog.coverImage}
                    alt={selectedBlog.title}
                    className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover shadow-md"
                  />
                )}

                {selectedBlog.videoUrl && (
                  <div className="mt-6">
                    <VideoPlayer url={selectedBlog.videoUrl} title={selectedBlog.title} />
                  </div>
                )}

                <div className="mt-7 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-purple-100/90 sm:text-base">
                  {selectedBlog.content.split(/```([\s\S]*?)```/g).map((segment, i) => {
                    if (i % 2 === 1) {
                      const lines = segment.trim().split("\n");
                      const codeBody = lines.slice(1).join("\n") || segment;
                      return (
                        <div
                          key={i}
                          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0617] p-4 font-mono text-xs text-purple-100"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(codeBody);
                              setCopiedSnippetIdx(i);
                              setTimeout(() => setCopiedSnippetIdx(null), 1500);
                            }}
                            className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[10px] font-semibold text-white hover:bg-white/20"
                          >
                            {copiedSnippetIdx === i ? (
                              <Check className="size-3 text-emerald-400" />
                            ) : (
                              <Copy className="size-3" />
                            )}
                            <span>{copiedSnippetIdx === i ? "Copied" : "Copy"}</span>
                          </button>
                          <pre className="overflow-x-auto pr-14">{codeBody}</pre>
                        </div>
                      );
                    }
                    return (
                      <div key={i} className="whitespace-pre-wrap">
                        {segment}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { type: "like" as const, label: "Like", Icon: ThumbsUp },
                      { type: "love" as const, label: "Love", Icon: Heart },
                      { type: "insightful" as const, label: "Insightful", Icon: Lightbulb },
                      { type: "celebrate" as const, label: "Celebrate", Icon: Award },
                    ].map(({ type, label, Icon }) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleReaction(selectedBlog.id, type)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-bold hover:border-violet-500"
                      >
                        <Icon className="size-3.5 text-violet-600 dark:text-fuchsia-400" />
                        <span>{label}</span>
                        <span className="font-mono text-[11px] text-slate-500">
                          {selectedBlog.reactions?.[type] ?? 0}
                        </span>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleClap(selectedBlog.id)}
                    className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
                  >
                    <Sparkles className="size-3.5" />
                    <span>Clap ({selectedBlog.claps ?? 0})</span>
                  </button>
                </div>

                <div className="mt-8 border-t border-slate-200 dark:border-white/10 pt-6">
                  <h3 className="text-base font-extrabold">
                    Comments ({selectedBlog.comments?.length ?? 0})
                  </h3>

                  <form onSubmit={handleCommentSubmit} className="mt-4 space-y-3">
                    <input
                      type="text"
                      required
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                      placeholder="Your name..."
                      className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 px-3.5 py-2 text-xs focus:border-violet-500 focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      required
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Share your thoughts on this article..."
                      className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 px-3.5 py-2 text-xs focus:border-violet-500 focus:outline-none resize-none"
                    />
                    <button
                      type="submit"
                      disabled={submittingComment}
                      className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold disabled:opacity-60"
                    >
                      <Send className="size-3.5" />
                      <span>{submittingComment ? "Posting..." : "Post Comment"}</span>
                    </button>
                  </form>

                  <div className="mt-5 space-y-3">
                    {(selectedBlog.comments ?? []).map((c) => (
                      <div
                        key={c.id}
                        className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-3.5"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold">{c.name}</span>
                          <span className="font-mono text-[10px] text-slate-400">
                            {new Date(c.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-purple-200/80">
                          {c.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
