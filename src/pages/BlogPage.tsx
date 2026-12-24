import { useEffect, useState, useMemo, useRef } from "react";
import { usePageMeta } from "@/lib/usePageMeta";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight, Clock, Search, Sparkles, Filter,
  BookOpen, ChevronRight, Share2, Tag, Calendar, User
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogBookshelf3D from "@/components/BlogBookshelf3D";
import { PostCard, toPost, type BlogCard } from "@/components/BlogPreview";
import { usePosts } from "@/lib/cms";

function FeaturedPost({ post }: { post: BlogCard }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      {/* Left: Crisp Landscape Image Frame (Zero cluttered badges) */}
      <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-muted border border-border/60 shadow-md">
        {post.image ? (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallbackApplied) return;
              img.dataset.fallbackApplied = "1";
              img.src = "/assets/blog/ai-models-evolution-2026.jpg";
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 via-secondary to-background" />
        )}
      </div>

      {/* Right: Airy Editorial Story Copy (Exact Overflow Storybook rhythm) */}
      <div className="lg:col-span-5 flex flex-col justify-center">
        <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-primary mb-3">
          {post.category}
        </span>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-foreground mb-4 group-hover:text-primary transition-colors">
          {post.title}
        </h2>

        <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed line-clamp-3 mb-5">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-5">
          <span className="font-medium text-foreground/80">Time Global Team</span>
          {post.date && (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.date}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all">
          <span>Read story</span>
          <ChevronRight size={16} />
        </span>
      </div>

      {post.slug && (
        <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-20">
          <span className="sr-only">Read {post.title}</span>
        </Link>
      )}
    </motion.article>
  );
}

/** Clean, airy 3-column editorial card matching Overflow Storybook reference */
function StoryCard({ post, index }: { post: BlogCard; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: Math.min(index % 3, 2) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col bg-card border border-border/75 hover:border-primary/45 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Clean Padded Inner Image Frame */}
      <div className="p-3.5 pb-0">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          {post.image ? (
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              onError={(e) => {
                const img = e.currentTarget;
                if (img.dataset.fallbackApplied) return;
                img.dataset.fallbackApplied = "1";
                img.src = "/assets/blog/ai-models-evolution-2026.jpg";
              }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/15 via-secondary to-background" />
          )}
        </div>
      </div>

      {/* Editorial Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-primary mb-2">
          {post.category}
        </span>

        <h3 className="font-display text-[17px] sm:text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2.5">
          {post.title}
        </h3>

        <p className="font-sans text-xs sm:text-[13px] text-muted-foreground leading-relaxed line-clamp-3 mb-5 flex-1">
          {post.excerpt}
        </p>

        {/* Bottom Metadata Row */}
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/60 text-[11px] text-muted-foreground">
          <span className="truncate">
            Time Global Team{post.date ? ` · ${post.date}` : ""}
          </span>
          <span className="inline-flex items-center gap-0.5 font-semibold text-primary shrink-0 opacity-0 group-hover:opacity-100 translate-x-[-4px] group-hover:translate-x-0 transition-all duration-200">
            Read <ChevronRight size={13} />
          </span>
        </div>
      </div>

      {post.slug && (
        <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-10">
          <span className="sr-only">Read {post.title}</span>
        </Link>
      )}
    </motion.article>
  );
}

function PostSkeleton() {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-4 space-y-4 animate-pulse">
      <div className="aspect-[16/9] w-full rounded-xl bg-muted" />
      <div className="h-4 bg-muted rounded w-1/3" />
      <div className="h-6 bg-muted rounded w-4/5" />
      <div className="h-4 bg-muted rounded w-full" />
      <div className="h-4 bg-muted rounded w-2/3" />
    </div>
  );
}

export default function BlogPage() {
  usePageMeta({
    title: "Blog & Engineering Insights",
    description: "Architectural lessons, product strategy, and technical insights from the Time Global team.",
  });

  const { data: cms, isLoading } = usePosts();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const allPosts = useMemo(() => cms.map(toPost), [cms]);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    allPosts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [allPosts]);

  // Filter posts based on category & search
  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" ||
        post.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [allPosts, selectedCategory, searchQuery]);

  const [featured, ...rest] = filteredPosts;

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const leftShelfY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -28]), { stiffness: 110, damping: 24 });
  const rightShelfY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 28]), { stiffness: 110, damping: 24 });

  const topicCount = Math.max(1, categories.length - 1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">
        {/* Hero Section (Exact reference colorful bookshelves left & right + centered editorial column) */}
        <section
          ref={heroRef}
          className="relative bg-background overflow-hidden border-b border-border/60 min-h-[600px] lg:min-h-[700px] flex items-center"
        >
          {/* Left Interactive 3D Bookshelf (Slides inward on load) */}
          <motion.div
            style={{ y: leftShelfY }}
            className="hidden lg:block absolute left-0 bottom-0 top-4 w-[225px] xl:w-[265px] 2xl:w-[295px] z-10 overflow-visible"
          >
            <BlogBookshelf3D
              side="left"
              onSelectTopic={(topic) => {
                setSearchQuery(topic);
                document.getElementById("blog-articles")?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </motion.div>

          {/* Right Interactive 3D Bookshelf (Slides inward on load) */}
          <motion.div
            style={{ y: rightShelfY }}
            className="hidden lg:block absolute right-0 bottom-0 top-4 w-[225px] xl:w-[265px] 2xl:w-[295px] z-10 overflow-visible"
          >
            <BlogBookshelf3D
              side="right"
              onSelectTopic={(topic) => {
                setSearchQuery(topic);
                document.getElementById("blog-articles")?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </motion.div>

          {/* Center Editorial Column (Rich colors, ambient aura & staggered motion) */}
          <div className="relative z-10 max-w-2xl mx-auto px-6 py-20 lg:py-24 text-center">
            {/* Soft ambient emerald + indigo radial spotlight behind headline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[360px] rounded-full bg-gradient-to-tr from-emerald-500/14 via-teal-400/10 to-indigo-500/12 blur-[100px] -z-10"
            />

            {/* Journal Emblem + Gradient Hairline Rule */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3.5 mb-9"
            >
              <div className="w-11 h-11 bg-primary/12 border border-primary/25 text-primary flex items-center justify-center shadow-sm">
                <BookOpen size={20} />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary font-semibold leading-none mb-1.5">
                  All about engineering &amp; AI
                </div>
                <div className="font-display text-2xl font-bold tracking-tight text-foreground leading-none pb-2 border-b-2 border-transparent [border-image:linear-gradient(90deg,#00c48c,#f59e0b,transparent)_1]">
                  Time Global Journal
                </div>
              </div>
            </motion.div>

            {/* Bold Multi-Tone Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold mb-6 leading-[1.1] tracking-[-0.03em] text-foreground"
            >
              Insights for building{" "}
              <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
                software, AI systems
              </span>{" "}
              &amp; modern products
            </motion.h1>

            {/* Clean Editorial Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.55 }}
              className="font-sans text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8"
            >
              Deep-dive engineering playbooks, AI tools guides, open-source developer resources, and strategic essays written directly by our builders.
            </motion.p>

            {/* Sleek Search Input with Count Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.55 }}
              className="max-w-lg mx-auto relative mb-9"
            >
              <div className="relative flex items-center group shadow-lg shadow-black/5 dark:shadow-black/30">
                <Search
                  size={16}
                  className="absolute left-4 z-10 pointer-events-none text-primary/80 group-focus-within:text-primary transition-colors"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles, AI tools, or topics..."
                  className="w-full h-12 pl-11 pr-28 rounded-none bg-card/95 backdrop-blur-md border border-border hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm font-sans text-foreground placeholder:text-muted-foreground transition-all outline-none"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 z-10 text-[11px] font-semibold text-foreground hover:text-primary px-3 py-1.5 bg-muted transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                ) : (
                  <span className="absolute right-2 z-10 pointer-events-none inline-flex items-center gap-1 px-3 py-1.5 bg-primary text-primary-foreground text-[11px] font-mono font-bold">
                    {allPosts.length} Guides
                  </span>
                )}
              </div>
            </motion.div>

            {/* Elevated 2-Stat Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="grid grid-cols-2 gap-4 max-w-sm mx-auto mb-7"
            >
              <div className="p-4 bg-card/85 backdrop-blur-md border border-border hover:border-emerald-500/50 transition-all hover:-translate-y-0.5 shadow-sm">
                <div className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent leading-none">
                  {allPosts.length}
                </div>
                <div className="text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground mt-1.5">
                  Articles
                </div>
              </div>
              <div className="p-4 bg-card/85 backdrop-blur-md border border-border hover:border-amber-500/50 transition-all hover:-translate-y-0.5 shadow-sm">
                <div className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-amber-500 to-orange-400 bg-clip-text text-transparent leading-none">
                  {topicCount}
                </div>
                <div className="text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground mt-1.5">
                  Topics
                </div>
              </div>
            </motion.div>

            {/* Colorful Quick-Filter Topic Chips */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-2.5 pt-2"
            >
              {[
                { label: "AI Tools & Models", cat: "AI Tools & Guides", dot: "bg-emerald-500", ring: "hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400" },
                { label: "Developer Playbooks", cat: "Developer Resources", dot: "bg-sky-500", ring: "hover:border-sky-500/60 hover:text-sky-600 dark:hover:text-sky-400" },
                { label: "Strategy & Growth", cat: "Business & AI", dot: "bg-amber-500", ring: "hover:border-amber-500/60 hover:text-amber-600 dark:hover:text-amber-400" },
              ].map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(t.cat);
                    document.getElementById("blog-articles")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 bg-card/80 border border-border text-xs font-medium text-foreground/85 transition-all cursor-pointer ${t.ring}`}
                >
                  <span className={`w-2 h-2 rounded-full ${t.dot}`} />
                  <span>{t.label}</span>
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Content Section (Clean Overflow Storybook Editorial Layout) */}
        <section id="blog-articles" className="max-w-6xl mx-auto px-6 py-14 sm:py-20">
          {/* Minimal Centered Category Filter Pills */}
          <div className="mb-12 sm:mb-16">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-xs font-medium transition-all cursor-pointer border ${
                      isActive
                        ? "bg-foreground text-background border-foreground shadow-sm"
                        : "bg-card text-muted-foreground border-border/80 hover:text-foreground hover:border-foreground/40"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            {(searchQuery || selectedCategory !== "All") && (
              <div className="text-center mt-4 text-xs text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredPosts.length}</span>{" "}
                {filteredPosts.length === 1 ? "article" : "articles"}
                {searchQuery ? ` for “${searchQuery}”` : ""}
              </div>
            )}
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              <PostSkeleton />
              <PostSkeleton />
              <PostSkeleton />
            </div>
          )}

          {/* Empty State */}
          {!isLoading && filteredPosts.length === 0 && (
            <div className="border border-dashed border-border p-16 text-center max-w-xl mx-auto my-12 bg-card/40">
              <BookOpen size={36} className="mx-auto text-muted-foreground/50 mb-4" />
              <h3 className="font-display font-bold text-lg mb-1">No articles match your criteria</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Try searching for different keywords or select a different category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-5 py-2.5 bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Featured Story (Clean 2-Column Editorial Spread) */}
          {!isLoading && featured && !searchQuery && selectedCategory === "All" && (
            <div className="mb-16 sm:mb-20 pb-14 sm:pb-16 border-b border-border/60">
              <FeaturedPost post={featured} />
            </div>
          )}

          {/* 3-Column Editorial Article Grid */}
          {!isLoading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {(!searchQuery && selectedCategory === "All" ? rest : filteredPosts).map(
                (post, i) => (
                  <StoryCard key={post.slug || post.title} post={post} index={i} />
                )
              )}
            </div>
          )}

          {/* Clean Editorial Newsletter Strip */}
          <div className="mt-20 sm:mt-24 bg-secondary/60 border border-border p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-primary font-mono text-[11px] font-bold uppercase tracking-[0.18em] block mb-2">
                Stay Ahead
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2">
                Engineering breakdowns, direct to your inbox.
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                No spam, no pitches — just clean AI guides, technical write-ups, and real product case studies.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing to Time Global Insights!");
              }}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:min-w-[380px]"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                className="h-11 px-4 rounded-none bg-background border border-border text-sm focus:outline-none focus:border-primary flex-1"
              />
              <button
                type="submit"
                className="h-11 px-6 bg-foreground text-background font-semibold text-sm hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
