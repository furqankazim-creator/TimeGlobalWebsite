import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock, ArrowUpRight } from "lucide-react";
import { usePosts, type CmsPost } from "@/lib/cms";

const BLOG_POSTS = [
  {
    slug: "chatgpt-astra-ai-models-evolution-versions-2026",
    title: "ChatGPT, Astra & Next-Gen AI Models: Evolution & Versions",
    category: "AI Tools & Guides",
    date: "May 14, 2026",
    readTime: "9 min read",
    excerpt: "A clear breakdown of how ChatGPT evolved from GPT-3.5 and GPT-4o to reasoning models (o1/o3) and real-time multimodal Astra-class agents.",
    image: "/assets/blog/ai-models-evolution-2026.jpg",
  },
  {
    slug: "best-free-ai-tools-video-generators-2026",
    title: "Best Free AI Tools & Video Generators in 2026",
    category: "AI Tools & Guides",
    date: "May 9, 2026",
    readTime: "7 min read",
    excerpt: "A curated guide to the best free AI video generators, voiceovers, design assistants, and productivity tools trending on Google in 2026.",
    image: "/assets/blog/free-ai-video-tools-2026.jpg",
  },
  {
    slug: "top-github-repositories-software-engineers-2026",
    title: "Collaborating with AI: Top Open-Source GitHub Repos",
    category: "Developer Resources",
    date: "May 7, 2026",
    readTime: "8 min read",
    excerpt: "From AI agent frameworks and UI component systems to self-hosted DevOps and testing tools — essential GitHub repos saving engineers weeks.",
    image: "/assets/blog/github-open-source-engineering-2026.jpg",
  },
  {
    slug: "scalable-enterprise-architecture-guide",
    title: "Means & Methods: Scalable ERP Architecture",
    category: "Engineering",
    date: "May 3, 2026",
    readTime: "10 min read",
    excerpt: "Practical patterns for building resilient multi-tenant enterprise platforms with zero-downtime deploys and clean domain boundaries.",
    image: "/assets/blog/ai-models-evolution-2026.jpg",
  },
  {
    slug: "high-velocity-product-ui-system",
    title: "Interface Kit: Designing Systems That Ship",
    category: "Design Systems",
    date: "Apr 28, 2026",
    readTime: "6 min read",
    excerpt: "How we structure reusable React design tokens, typography scales, and accessible UI primitives across every client engagement.",
    image: "/assets/blog/free-ai-video-tools-2026.jpg",
  },
];

export type BlogCard = (typeof BLOG_POSTS)[0];

const CARD_THEMES = [
  { bg: "#cf4f24", text: "#ffffff", stroke: "rgba(255,255,255,0.72)", rot: -9, y: 18, z: 10 },
  { bg: "#efeae0", text: "#141414", stroke: "rgba(20,20,20,0.68)", rot: -3.5, y: 30, z: 20 },
  { bg: "#3676d6", text: "#ffffff", stroke: "rgba(255,255,255,0.72)", rot: -1, y: -14, z: 30 },
  { bg: "#6de87f", text: "#0c2010", stroke: "rgba(12,32,16,0.62)", rot: 1.5, y: 26, z: 40 },
  { bg: "#1c1e22", text: "#f4f4f5", stroke: "rgba(255,255,255,0.38)", rot: 7.5, y: 8, z: 25 },
];

function CardGeometricArt({ variant, stroke }: { variant: number; stroke: string }) {
  if (variant === 0) {
    // Curved vertical line fan (matches orange reference card)
    return (
      <svg viewBox="0 0 200 120" className="w-full h-full" fill="none">
        {Array.from({ length: 24 }).map((_, i) => {
          const x = 10 + i * 7.8;
          const wave = Math.sin((i / 23) * Math.PI) * 32;
          return (
            <g key={i}>
              <line x1={x} y1="10" x2={x} y2={62 - wave * 0.7} stroke={stroke} strokeWidth="1.6" />
              <line x1={x} y1={72 - wave * 0.35} x2={x} y2="112" stroke={stroke} strokeWidth="1.6" opacity="0.7" />
            </g>
          );
        })}
      </svg>
    );
  }
  if (variant === 1) {
    // Halftone pixel grid (matches cream reference card)
    return (
      <svg viewBox="0 0 200 120" className="w-full h-full" fill="none">
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 12 }).map((__, c) => {
            const op = 0.14 + ((Math.sin(r * 1.4 + c * 0.9) + 1) / 2) * 0.72;
            return (
              <rect
                key={`${r}-${c}`}
                x={8 + c * 15.6}
                y={8 + r * 13.5}
                width="13"
                height="11"
                fill={stroke}
                opacity={op.toFixed(2)}
              />
            );
          })
        )}
      </svg>
    );
  }
  if (variant === 2) {
    // Horizontal wave contours (matches cobalt blue reference card)
    return (
      <svg viewBox="0 0 200 120" className="w-full h-full" fill="none">
        {Array.from({ length: 18 }).map((_, i) => {
          const y = 8 + i * 6.2;
          const amp = 4 + Math.sin(i * 0.45) * 4;
          return (
            <path
              key={i}
              d={`M 6 ${y} C 60 ${y - amp}, 140 ${y + amp}, 194 ${y}`}
              stroke={stroke}
              strokeWidth="1.1"
              opacity={0.4 + (i / 18) * 0.5}
            />
          );
        })}
      </svg>
    );
  }
  if (variant === 3) {
    // Barcode matrix strips (matches mint green reference card)
    return (
      <svg viewBox="0 0 200 120" className="w-full h-full" fill="none">
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 34 }).map((__, col) => {
            const h = 14 + ((col * 17 + row * 11) % 8);
            const thick = (col + row) % 3 === 0 ? 2.4 : 1.1;
            return (
              <line
                key={`${row}-${col}`}
                x1={8 + col * 5.6}
                y1={10 + row * 27}
                x2={8 + col * 5.6}
                y2={10 + row * 27 + h}
                stroke={stroke}
                strokeWidth={thick}
                opacity={0.35 + ((col * 7) % 10) * 0.06}
              />
            );
          })
        )}
      </svg>
    );
  }
  // Minimal wireframe bento layout (matches obsidian dark reference card)
  return (
    <svg viewBox="0 0 200 120" className="w-full h-full" fill="none">
      <rect x="8" y="10" width="184" height="100" rx="4" stroke={stroke} strokeWidth="1.2" />
      <rect x="18" y="22" width="38" height="76" rx="2" stroke={stroke} strokeWidth="1.1" />
      <rect x="66" y="22" width="36" height="62" rx="2" stroke={stroke} strokeWidth="1.1" />
      <rect x="110" y="22" width="36" height="62" rx="2" stroke={stroke} strokeWidth="1.1" />
      <rect x="154" y="22" width="28" height="62" rx="2" stroke={stroke} strokeWidth="1.1" />
    </svg>
  );
}

/** ~200 wpm is the usual reading-speed convention. */
const readingTime = (p: CmsPost) => {
  const words = (p.excerpt ?? "").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
};

export function toPost(p: CmsPost): BlogCard {
  return {
    slug: p.slug,
    title: p.title,
    category: p.category?.name ?? "Article",
    date: p.publishedAt
      ? new Date(p.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      : "",
    readTime: p.readingTime ? `${p.readingTime} min read` : readingTime(p),
    excerpt: p.excerpt ?? "",
    image: p.featuredImage?.url || (p as any).externalImageUrl || "/assets/blog/ai-models-evolution-2026.jpg",
  };
}

/** Image-led card shared by the /blog listing. */
export function PostCard({ post, index = 0 }: { post: BlogCard; index?: number }) {
  const inner = (
    <motion.article
      initial={{ opacity: 0, y: 32, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group flex flex-col h-full rounded-2xl bg-card border border-border/50 hover:border-primary/60 hover:ring-1 hover:ring-primary/30 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/15 transition-[border-color,box-shadow] duration-300"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        {post.image ? (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallbackApplied) {
                img.style.display = "none";
                return;
              }
              img.dataset.fallbackApplied = "1";
              img.src = "/assets/blog/ai-models-evolution-2026.jpg";
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/15 to-secondary" />
        )}
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-primary text-xs font-mono font-bold">
          {post.category}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6 sm:p-7">
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          {post.date && (
            <>
              <span>{post.date}</span>
              <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            </>
          )}
          <span className="inline-flex items-center gap-1">
            <Clock size={12} /> {post.readTime}
          </span>
        </div>

        <h3 className="text-xl font-bold leading-snug mb-3 group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
          {post.excerpt}
        </p>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          <span className="relative after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 group-hover:after:scale-x-100">
            Read article
          </span>
          <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform duration-300" />
        </span>
      </div>
    </motion.article>
  );

  return post.slug ? (
    <Link href={`/blog/${post.slug}`} className="block h-full">
      {inner}
    </Link>
  ) : (
    inner
  );
}

export default function BlogPreview() {
  const [hovered, setHovered] = useState<number | null>(null);
  const { data: cms, isFallback } = usePosts();

  const cmsCards: BlogCard[] =
    !isFallback || cms.length > 0 ? cms.slice(0, 5).map(toPost) : [];
  const deckPosts: BlogCard[] = [...cmsCards, ...BLOG_POSTS]
    .filter((p, idx, arr) => arr.findIndex((x) => x.slug === p.slug) === idx)
    .slice(0, 5);

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-y border-border bg-secondary/25 dark:bg-[#090b0f]">
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Centered Editorial Header matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-5 border border-primary/25">
            {"<Latest Insights/>"}
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-4">
            Latest <span className="text-primary italic">Insights</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            A working library of AI guides, engineering notes, and architecture playbooks crafted with uncommon care.
          </p>
        </motion.div>

        {/* Desktop Fanned 5-Card Interactive Deck */}
        <div
          className="hidden lg:flex items-center justify-center pt-8 pb-10 min-h-[380px]"
          onMouseLeave={() => setHovered(null)}
        >
          {deckPosts.map((post, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const isActive = hovered === idx;
            const spreadOffset =
              hovered === null
                ? 0
                : idx < hovered
                ? -22
                : idx > hovered
                ? 22
                : 0;

            return (
              <motion.div
                key={post.slug || idx}
                initial={{ opacity: 0, y: 55, rotate: 0, x: (2 - idx) * 24 }}
                whileInView={{
                  opacity: 1,
                  y: isActive ? -36 : theme.y,
                  rotate: isActive ? 0 : theme.rot,
                  x: spreadOffset,
                  scale: isActive ? 1.07 : 1,
                }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 22,
                  delay: hovered === null ? idx * 0.06 : 0,
                }}
                onMouseEnter={() => setHovered(idx)}
                style={{
                  zIndex: isActive ? 50 : theme.z,
                  backgroundColor: theme.bg,
                  color: theme.text,
                }}
                className={`${
                  idx > 0 ? "-ml-10 xl:-ml-8" : ""
                } relative w-[250px] xl:w-[270px] h-[300px] xl:h-[320px] rounded-[18px] p-5 flex flex-col justify-between shadow-[0_24px_48px_rgba(0,0,0,0.32)] border border-white/10 cursor-pointer shrink-0 select-none`}
              >
                <Link
                  href={post.slug ? `/blog/${post.slug}` : "/blog"}
                  className="flex flex-col justify-between h-full"
                >
                  {/* Top Geometric Line-Art Graphic */}
                  <div className="w-full h-[140px] mb-4">
                    <CardGeometricArt variant={idx % 5} stroke={theme.stroke} />
                  </div>

                  {/* Bottom Title & Subtle Read Action */}
                  <div>
                    <h3 className="text-[21px] xl:text-[23px] font-bold leading-[1.15] tracking-tight line-clamp-3">
                      {post.title}
                    </h3>
                    <div
                      className={`mt-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] transition-opacity duration-200 ${
                        isActive ? "opacity-95" : "opacity-60"
                      }`}
                    >
                      <span>{post.readTime}</span>
                      <span className="inline-flex items-center gap-1">
                        Read <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Tablet & Mobile Responsive Grid */}
        <div className="grid lg:hidden sm:grid-cols-2 gap-5">
          {deckPosts.map((post, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            return (
              <motion.div
                key={post.slug || idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                style={{ backgroundColor: theme.bg, color: theme.text }}
                className="rounded-2xl p-6 flex flex-col justify-between min-h-[250px] shadow-lg"
              >
                <Link
                  href={post.slug ? `/blog/${post.slug}` : "/blog"}
                  className="flex flex-col justify-between h-full"
                >
                  <div className="w-full h-[105px] mb-4">
                    <CardGeometricArt variant={idx % 5} stroke={theme.stroke} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-snug line-clamp-2 mb-3">
                      {post.title}
                    </h3>
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em] opacity-80">
                      <span>{post.readTime}</span>
                      <span className="inline-flex items-center gap-1">
                        Read <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-7 py-3 bg-card border border-border hover:border-primary text-foreground hover:text-primary font-bold text-xs uppercase tracking-[0.16em] transition-colors"
          >
            <span>Explore Full Library</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
