import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { Link, useLocation } from "wouter";
import { slugifyStory, BUILTIN_STORIES } from "@/pages/StoryDetailPage";
import { usePageMeta } from "@/lib/usePageMeta";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStories } from "@/lib/cms";
import { API_BASE } from "@/lib/api-base";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoriesTypewriterHero from "@/components/StoriesTypewriterHero";
import ValuesInfographic from "@/components/ValuesInfographic";
import CollaborateCTA from "@/components/CollaborateCTA";
import {
  Trophy,
  ShieldAlert,
  Lightbulb,
  Rocket,
  CheckCircle2,
  AlertTriangle,
  Compass,
  PenTool,
  TrendingUp,
  Target,
  Users,
  Globe,
  Quote,
  Search,
  Code2,
  Cpu,
  BrainCircuit,
  ShieldCheck,
  Zap,
  Palette,
  CalendarCheck,
  ArrowRight,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ─── Data ────────────────────────────────────────────────────────────────────

const SUCCESS_STORIES = [
  {
    id: "success-1",
    tag: "Mobile App & Fleet Dispatch",
    title: "Quick Time Taxi (QTT Canada) — Dispatch Latency Slashed by 42%",
    desc: "A Canadian taxi fleet operator faced severe radio dispatch delays, inaccurate winter ETAs, and lost bookings. Time Global Tech built a unified mobile booking ecosystem (rider + driver) with sub-second WebSocket telemetry and automated geospatial dispatch algorithms, dropping latency below 120ms.",
    impact: "<120ms Latency · +34.8% Route Efficiency",
    challenge: "Manual radio dispatch workflows causing driver confusion, delayed customer pickups, and lost rides during peak Canadian winter commutes.",
    solution: "Engineered a dual-app mobile ecosystem (rider + driver) with sub-second WebSocket telemetry and automated geospatial driver-matching algorithms.",
    color: "from-emerald-500/20 to-teal-500/20",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200",
    icon: <Rocket className="text-primary" size={18} />,
  },
  {
    id: "success-2",
    tag: "Enterprise Automotive Portal",
    title: "ToyotaSure — Nationwide 203-Point Certified Inspection Engine",
    desc: "Toyota Indus Motors needed to establish nationwide consumer trust in Pakistan's certified pre-owned vehicle market. We built a standardized 203-checkpoint technician inspection engine, tamper-evident digital certificate generation, and nationwide real-time dealer marketplace portal.",
    impact: "203 Checkpoints · Nationwide Dealership Network",
    challenge: "Manual paper inspection checklists across disparate dealerships with zero unified transparency for used car buyers.",
    solution: "Built a centralized 203-point vehicle grading algorithm, digital inspection certification pipeline, and real-time dealer marketplace portal.",
    color: "from-blue-500/20 to-indigo-500/20",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200",
    icon: <Trophy className="text-primary" size={18} />,
  },
  {
    id: "success-3",
    tag: "Sports Management & Member Portal",
    title: "Ontario Tennis Association — Unified Tournament & Club Ecosystem",
    desc: "Provincial tennis operations were bottlenecked by disconnected club records, paper tournament entries, and manual ranking computations. We engineered an integrated digital platform connecting player profiles, automated tournament draw brackets, and live provincial rankings.",
    impact: "250+ Clubs · 15k+ Players · -75% Manual Work",
    challenge: "Fragmented club directories, manual paper draws, and siloed tournament registrations causing delays and administrative overhead.",
    solution: "Built a connected digital operations platform uniting player ratings, automated tournament bracket scheduling, and club membership management.",
    color: "from-teal-500/20 to-emerald-500/20",
    image: "/assets/projects/Ontario_Tennis_Association_Case_Study_Updated-img-2.webp",
    icon: <Rocket className="text-primary" size={18} />,
  },
  {
    id: "success-4",
    tag: "Big Data & Commercial PropTech",
    title: "Tampa Property Choice — Instant Cap Rate & Commercial RE Analytics",
    desc: "Commercial real estate brokers were losing valuable acquisition hours manually parsing county filings and spreadsheets. We engineered automated Python scrapers feeding an Elasticsearch index with on-the-fly mathematical Cap Rate valuations and integrated investor CRM pipelines.",
    impact: "10k+ Properties · <50ms Valuation Latency",
    challenge: "Commercial real estate brokers spending hours cross-referencing MLS listings, county tax records, and zoning laws to compute simple capitalization rates.",
    solution: "Automated distributed Python scrapers feeding an Elasticsearch index with live mathematical investment modeling and automated investor CRM pipelines.",
    color: "from-indigo-500/20 to-purple-500/20",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    icon: <Trophy className="text-primary" size={18} />,
  },
];

const FAILURE_STORIES = [
  {
    id: "failure-1",
    tag: "Enterprise Architecture",
    title: "Mega Poultry Company (MPC) — Why Process Architecture Must Precede Code",
    desc: "A massive agricultural enterprise pushed to fast-track commercial off-the-shelf ERP software across five hubs without formal cross-departmental process mapping. We intervened to pause software procurement and conduct exhaustive on-ground workflow audits from hatcheries to cold chain distribution.",
    lesson: "Software cannot fix an operational process that has not been defined on paper first.",
    challenge: "A rapid urge to deploy commercial off-the-shelf ERP software across 5 operational hubs without formal cross-departmental process mapping.",
    fix: "We paused software procurement to conduct exhaustive on-ground workflow audits from hatcheries to cold storage, preventing millions in mismatched software licensing.",
    color: "from-rose-500/20 to-orange-500/20",
    image: "/assets/projects/mpc-case-study-img-2.jpg",
    icon: <ShieldAlert className="text-amber-500" size={18} />,
  },
  {
    id: "failure-2",
    tag: "FinTech Compliance & Cloud Security",
    title: "Colliborate USA — Data Privacy & Compliance in Distributed Tax Advisory",
    desc: "Distributed accounting advisory teams were relying on ad-hoc cloud file sharing links for sensitive IRS tax filings. We re-architected the file exchange system into zero-trust client vaults with cryptographic audit trails, granular role permissions, and auto-expiring document access.",
    lesson: "In financial and tax software, user convenience must never compromise cryptographic auditability.",
    challenge: "Distributed accounting teams sharing sensitive IRS filings via ad-hoc cloud links, risking regulatory non-compliance.",
    fix: "Re-architected cloud storage into zero-trust client vaults with cryptographic audit trails, granular role permissions, and auto-expiring document access.",
    color: "from-amber-500/20 to-yellow-500/20",
    image: "/assets/projects/colliborate-case-study-img-1.jpg",
    icon: <AlertTriangle className="text-amber-500" size={18} />,
  },
];

function resolveStoryImage(story: any, fallback: string): string {
  const raw =
    (typeof story.image === "object" && story.image?.url ? story.image.url : "") ||
    story.imageUrl ||
    (typeof story.image === "string" ? story.image : "");
  if (!raw || typeof raw !== "string") return fallback;

  const isRunningLocally =
    typeof window !== "undefined" &&
    /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);

  // Rewrite accidental localhost upload URLs saved in DB when viewed on live domain
  const localMatch = raw.match(/^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(\/.*)$/i);
  if (localMatch && !isRunningLocally) {
    return `${API_BASE}${localMatch[1]}`;
  }
  if (raw.startsWith("/uploads/")) {
    return `${API_BASE}${raw}`;
  }
  return raw;
}

function getStoryIcon(story: any, index: number) {
  if (story.icon && typeof story.icon !== "string") return story.icon;
  if (story.type === "lesson") {
    return index % 2 === 0 ? (
      <ShieldAlert className="text-amber-500" size={18} />
    ) : (
      <AlertTriangle className="text-amber-500" size={18} />
    );
  }
  return index % 2 === 0 ? (
    <Trophy className="text-emerald-500" size={32} />
  ) : (
    <Rocket className="text-blue-500" size={32} />
  );
}

const GLOBAL_STATS = [
  { label: "Projects Delivered",   value: 120, suffix: "+", icon: <Rocket size={24} /> },
  { label: "Client Retention Rate", value: 98, suffix: "%", icon: <Users size={24} /> },
  { label: "Countries Served",      value: 16,  suffix: "+", icon: <Globe size={24} /> },
  { label: "Years in Business",     value: 13,  suffix: "+", icon: <CalendarCheck size={24} /> },
];

const PROCESS_STEPS = [
  {
    title: "Discovery",
    desc: "We map your goals, users, and constraints before writing a single line of code. No assumptions. No wasted sprints.",
    icon: <Search className="text-primary" size={24} />,
    color: "bg-blue-500/10",
  },
  {
    title: "Design",
    desc: "UI/UX built around how your users actually think — not what looks good in a portfolio. Every screen is validated before it is built.",
    icon: <Palette className="text-primary" size={24} />,
    color: "bg-violet-500/10",
  },
  {
    title: "Engineering",
    desc: "Web platforms, mobile apps, e-commerce stores — precision code built for where you are going, not just where you are today.",
    icon: <Code2 className="text-primary" size={24} />,
    color: "bg-emerald-500/10",
  },
  {
    title: "Launch & Scale",
    desc: "We don't disappear after go-live. Performance monitoring, AI integrations, and continuous improvement are part of every engagement.",
    icon: <BrainCircuit className="text-primary" size={24} />,
    color: "bg-amber-500/10",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function StoriesPage() {
  usePageMeta({ title: "Stories", description: "Wins we're proud of and lessons we earned — the honest record of a decade of shipping software." });

  const containerRef = useRef<HTMLDivElement>(null);
  const { data: stories } = useStories();

  const [, navigate] = useLocation();
  const [selectedStory, setSelectedStory] = useState<any | null>(null);

  useEffect(() => {
    if (!selectedStory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStory(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedStory]);

  const successStories = useMemo(() => {
    const filtered = (stories || []).filter(
      (s) => s.type !== "lesson" && s.status !== "draft" && s.status !== "archived"
    );
    return filtered.length > 0 ? filtered : SUCCESS_STORIES;
  }, [stories]);

  const failureStories = useMemo(() => {
    const filtered = (stories || []).filter(
      (s) => s.type === "lesson" && s.status !== "draft" && s.status !== "archived"
    );
    return filtered.length > 0 ? filtered : FAILURE_STORIES;
  }, [stories]);

  useEffect(() => {
    window.scrollTo(0, 0);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);

    const ctx = gsap.context(() => {
      // Hero
      gsap.fromTo(
        ".hero-text",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2 }
      );

      // Story cards — vertical reveal with clearProps so cards never get stuck off-screen
      const cards = gsap.utils.toArray(".story-anim-card");
      cards.forEach((card: any) => {
        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            once: true,
          },
        });
      });

      // Section headers: badge, heading and intro cascade in together.
      gsap.utils.toArray(".reveal-up").forEach((badge: any) => {
        const head = badge.parentElement;
        if (!head) return;
        gsap.fromTo(
          head.children,
          { y: 36, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out",
            scrollTrigger: { trigger: head, start: "top 85%" },
          }
        );
      });

      // Stat tiles rise in sequence before their counters start ticking.
      gsap.fromTo(
        ".stat-tile",
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: ".stats-section", start: "top 85%" },
        }
      );

      // Counters
      gsap.utils.toArray(".stat-counter").forEach((stat: any) => {
        const target    = parseFloat(stat.dataset.value || "0");
        const isDecimal = stat.dataset.value?.includes(".");
        gsap.fromTo(stat,
          { innerText: 0 },
          {
            innerText: target, duration: 2, ease: "power2.out",
            scrollTrigger: { trigger: ".stats-section", start: "top 80%" },
            onUpdate() {
              const v = parseFloat(this.targets()[0].innerText);
              stat.innerText = isDecimal ? v.toFixed(1) : Math.floor(v);
            },
          }
        );
      });

      // Process cards
      gsap.fromTo(".process-item",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out",
          scrollTrigger: { trigger: ".process-section", start: "top 90%" } }
      );

      // DNA
      gsap.fromTo(".dna-item",
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.4)",
          scrollTrigger: { trigger: ".dna-section", start: "top 90%" } }
      );
    }, containerRef);

    return () => { clearTimeout(timer); ctx.revert(); };
  }, [successStories, failureStories]);

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden" ref={containerRef}>
      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">

        {/* ── Hero (Full-Width Interactive Arcade Claw Machine) ── */}
        <StoriesTypewriterHero
          onSelectStory={(pickedTitle) => {
            const needle = pickedTitle.toLowerCase();
            const match = BUILTIN_STORIES.find((s) =>
              s.title.toLowerCase().includes(needle)
            );
            if (match) {
              navigate(`/stories/${match.slug}`);
            } else {
              document.getElementById("stories-grid")?.scrollIntoView({ behavior: "smooth" });
            }
          }}
        />

        {/* ── Stats (Elevated Architectural KPI Cards) ───────────── */}
        <section className="py-16 sm:py-20 stats-section border-y border-border/60 bg-secondary/40 relative overflow-hidden">
          {/* Subtle emerald ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[220px] rounded-full bg-primary/10 blur-[100px]"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {GLOBAL_STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="stat-tile group relative p-6 sm:p-8 bg-card border border-border hover:border-primary/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10 overflow-hidden"
                >
                  {/* Animated emerald top bar sliding in on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-[3px] w-0 bg-gradient-to-r from-primary via-emerald-400 to-teal-300 group-hover:w-full transition-all duration-500 ease-out"
                  />

                  {/* Top Row: Icon Badge + Index Number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-primary/10 border border-primary/25 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-105">
                      {stat.icon}
                    </div>
                    <span className="font-mono text-xs font-bold text-muted-foreground/45 group-hover:text-primary/70 transition-colors">
                      0{i + 1}
                    </span>
                  </div>

                  {/* Animated Counter Number */}
                  <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground flex items-baseline">
                    <span className="stat-counter" data-value={stat.value}>0</span>
                    <span className="text-primary">{stat.suffix}</span>
                  </div>

                  {/* Label */}
                  <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-muted-foreground mt-2">
                    {stat.label}
                  </div>

                  {/* Bottom Animated Progress Line */}
                  <div className="mt-5 h-[2px] w-full bg-border/60 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: "left" }}
                      className="h-full w-full bg-gradient-to-r from-primary to-emerald-400"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Success Stories (Editorial Case-Study Grid + Full Detail Modal) ── */}
        <section id="stories-grid" className="py-20 md:py-28 px-6 relative overflow-hidden scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <div className="reveal-up inline-block px-3.5 py-1.5 bg-primary/10 text-primary font-mono text-xs font-bold uppercase tracking-[0.16em] mb-4 border border-primary/25">
                  {"<Success Stories/>"}
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.06]">
                  Wins Worth <span className="text-primary italic">Sharing</span>
                </h2>
              </div>
              <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-md">
                Projects that transformed how our clients operate — click any card to read the complete challenge, architecture, and impact.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {successStories.map((story: any, i: number) => {
                const fallbackImg = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200";
                const storyImg = resolveStoryImage(story, fallbackImg);
                const storyImpact = story.impact || story.lesson || "";
                const storySolution = story.solution || story.fix || "";
                const storyPayload = { ...story, _img: storyImg, _impact: storyImpact, _solution: storySolution };

                const builtinMatch = BUILTIN_STORIES.find((b) =>
                  b.title.toLowerCase().includes(String(story.title || "").toLowerCase().slice(0, 14))
                );
                const storySlug = story.slug || builtinMatch?.slug || slugifyStory(story.title);

                return (
                  <motion.article
                    key={story._id || story.id || story.slug || i}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => navigate(`/stories/${storySlug}`)}
                    className="group relative flex flex-col bg-card border border-border hover:border-primary/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer overflow-hidden"
                  >
                    {/* Top Emerald Accent Bar on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[3px] w-0 bg-gradient-to-r from-primary to-emerald-400 group-hover:w-full transition-all duration-500 z-20"
                    />

                    {/* Crisp Landscape Image Frame */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                      <img
                        src={storyImg}
                        alt={story.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fallbackImg;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-3 py-1 bg-background/95 backdrop-blur-md border border-border/60 text-primary font-mono text-[11px] font-bold">
                          {story.tag}
                        </span>
                      </div>
                      <span className="absolute bottom-4 right-4 font-mono text-xs font-bold text-white/80">
                        0{i + 1}
                      </span>
                    </div>

                    {/* Clean Editorial Body */}
                    <div className="p-6 sm:p-8 flex flex-col flex-1">
                      <h3 className="font-display text-2xl sm:text-[26px] font-bold leading-snug text-foreground group-hover:text-primary transition-colors mb-3 line-clamp-2">
                        {story.title}
                      </h3>

                      <p className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-6 flex-1">
                        {story.desc}
                      </p>

                      {storyImpact && (
                        <div className="flex items-center gap-2 px-3.5 py-2 bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-6">
                          <Zap size={13} className="shrink-0" />
                          <span className="truncate">{storyImpact}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t border-border/70">
                        <Link
                          href={`/stories/${storySlug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-primary transition-colors cursor-pointer"
                        >
                          <span>Read Story in Detail</span>
                          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                        <div className="w-9 h-9 bg-secondary border border-border flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/40 transition-colors">
                          {getStoryIcon(story, i)}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Full Interactive Story Detail Modal (Portal at z-[9999]) */}
        {typeof document !== "undefined" &&
          createPortal(
            <AnimatePresence>
              {selectedStory && (
                <motion.div
                  key="story-modal-bg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedStory(null)}
                  className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
                >
                  <motion.div
                    key="story-modal-card"
                    initial={{ opacity: 0, scale: 0.92, y: 28 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 20 }}
                    transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-[780px] max-h-[90dvh] overflow-y-auto bg-card text-foreground border border-border shadow-2xl"
                  >
                    {/* Close Button */}
                    <button
                      type="button"
                      data-keep-radius="true"
                      onClick={() => setSelectedStory(null)}
                      aria-label="Close story details"
                      className="sticky top-4 float-right mr-4 z-30 w-10 h-10 rounded-full bg-background/90 backdrop-blur-md border border-border text-foreground flex items-center justify-center shadow-lg hover:border-primary hover:text-primary transition cursor-pointer"
                    >
                      <X size={18} />
                    </button>

                    {/* Cover Image */}
                    <div className="relative aspect-[16/8] w-full overflow-hidden bg-muted -mt-10">
                      <img
                        src={selectedStory._img}
                        alt={selectedStory.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                      <div className="absolute bottom-5 left-6 right-6">
                        <span className="inline-block px-3 py-1 bg-primary text-primary-foreground font-mono text-[11px] font-bold uppercase tracking-wider mb-2">
                          {selectedStory.tag}
                        </span>
                        <h3 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                          {selectedStory.title}
                        </h3>
                      </div>
                    </div>

                    {/* Story Body */}
                    <div className="p-6 sm:p-9 space-y-6">
                      {selectedStory._impact && (
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/25 text-primary font-mono text-xs sm:text-sm font-bold">
                          <Zap size={14} />
                          <span>{selectedStory._impact}</span>
                        </div>
                      )}

                      <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {selectedStory.desc}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        {selectedStory.challenge && (
                          <div className="p-5 bg-secondary/45 border border-border">
                            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-primary mb-2">
                              <Target size={15} />
                              <span>The Challenge</span>
                            </div>
                            <p className="font-sans text-sm text-foreground/90 leading-relaxed">
                              {selectedStory.challenge}
                            </p>
                          </div>
                        )}

                        {selectedStory._solution && (
                          <div className="p-5 bg-secondary/45 border border-border">
                            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-500 mb-2">
                              <CheckCircle2 size={15} />
                              <span>What We Built</span>
                            </div>
                            <p className="font-sans text-sm text-foreground/90 leading-relaxed">
                              {selectedStory._solution}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                        <Link
                          href="/contact"
                          onClick={() => setSelectedStory(null)}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition"
                        >
                          <span>Start a Similar Project</span>
                          <ArrowRight size={15} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setSelectedStory(null)}
                          className="px-5 py-3 bg-secondary border border-border text-sm font-semibold hover:border-primary transition cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}

        {/* ── Process (Interactive Swiss-Poster Expanding Columns) ── */}
        <section className="py-20 sm:py-28 px-6 process-section border-b border-border/50 bg-background relative z-20 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            {/* Massive edge-aligned poster heading matching reference */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-3 sm:mb-4">
              <motion.h2
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-black uppercase tracking-[-0.04em] leading-[0.86] text-[clamp(3.6rem,11vw,8.5rem)] text-foreground select-none"
              >
                Process
              </motion.h2>
              <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-xs sm:text-right pb-2 leading-relaxed">
                Four stages. Hover any pillar to inspect how we take your idea from brief to live.
              </p>
            </div>

            {/* 4 Tall Expanding Accordion Poster Columns */}
            <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 min-h-[420px] lg:h-[460px]">
              {[
                {
                  num: "01",
                  title: "Discover",
                  desc: "We begin by learning about your goals, audience, and constraints to build a rock-solid technical foundation for the project.",
                  detail: "Workshops · Audit · Architecture Scope",
                  icon: <Compass size={20} strokeWidth={1.8} />,
                  bg: "bg-primary text-primary-foreground",
                  muted: "text-primary-foreground/85",
                  chip: "bg-black/12 text-primary-foreground border-black/15",
                  iconBox: "bg-black/15 border-black/15 text-primary-foreground",
                },
                {
                  num: "02",
                  title: "Design",
                  desc: "We craft clean, conversion-focused interfaces and user flows that reflect your brand and eliminate friction across devices.",
                  detail: "Wireframes · UI System · Prototypes",
                  icon: <PenTool size={20} strokeWidth={1.8} />,
                  bg: "bg-secondary dark:bg-[#1e202d] text-foreground border border-border",
                  muted: "text-muted-foreground",
                  chip: "bg-background/70 text-foreground border-border",
                  iconBox: "bg-primary/10 border-primary/25 text-primary",
                },
                {
                  num: "03",
                  title: "Build",
                  desc: "Approved designs become fast, secure, and scalable production software — shipped in transparent weekly sprints.",
                  detail: "Full-Stack · AI Agents · Automated QA",
                  icon: <Code2 size={20} strokeWidth={1.8} />,
                  bg: "bg-foreground text-background",
                  muted: "text-background/75",
                  chip: "bg-background/12 text-background border-background/20",
                  iconBox: "bg-primary text-primary-foreground border-primary",
                },
                {
                  num: "04",
                  title: "Launch",
                  desc: "After rigorous testing and refinement, we deploy smoothly, monitor live performance, and support continuous growth.",
                  detail: "Cloud Rollout · Monitoring · Support",
                  icon: <Rocket size={20} strokeWidth={1.8} />,
                  bg: "bg-secondary dark:bg-[#1e202d] text-foreground border border-border",
                  muted: "text-muted-foreground",
                  chip: "bg-background/70 text-foreground border-border",
                  iconBox: "bg-primary/10 border-primary/25 text-primary",
                },
              ].map((col, idx) => (
                <motion.div
                  key={col.num}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`group relative flex-1 lg:hover:flex-[1.55] flex flex-col justify-between p-6 sm:p-8 min-h-[260px] lg:min-h-0 transition-[flex,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-2xl overflow-hidden cursor-default ${col.bg}`}
                >
                  <div>
                    <div className={`w-11 h-11 border flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105 ${col.iconBox}`}>
                      {col.icon}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                      {col.title}
                    </h3>
                    <p className={`font-sans text-xs sm:text-sm leading-relaxed max-w-[260px] ${col.muted}`}>
                      {col.desc}
                    </p>
                  </div>

                  <div className="pt-8">
                    {/* Crisp deliverable tag fading up on hover */}
                    <div
                      className={`inline-block px-3 py-1 border text-[10px] font-mono font-semibold uppercase tracking-wider mb-4 opacity-75 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300 ${col.chip}`}
                    >
                      {col.detail}
                    </div>

                    {/* Oversized Bold Swiss Poster Numeral */}
                    <div className="font-display text-6xl sm:text-7xl lg:text-[84px] font-bold leading-none tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-1.5 group-hover:scale-[1.03] origin-left">
                      {col.num}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Hard Lessons (Editorial 2-Column Grid + SEO Detail Pages) ── */}
        <section id="lessons-grid" className="py-20 md:py-28 px-6 failure-section bg-background border-t border-border/50 overflow-hidden scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <div className="reveal-up inline-block px-3.5 py-1.5 bg-rose-500/10 text-rose-500 dark:text-rose-400 font-mono text-xs font-bold uppercase tracking-[0.16em] mb-4 border border-rose-500/25">
                  {"<Hard Lessons/>"}
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.06]">
                  Wisdom from <span className="text-rose-500 italic">Failure</span>
                </h2>
              </div>
              <p className="font-sans text-base text-muted-foreground leading-relaxed max-w-md">
                Most agencies only show their wins. We share both — click any lesson to read what went wrong, how we fixed it, and the exact architecture takeaways.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {failureStories.map((story: any, i: number) => {
                const fallbackImg = "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200";
                const storyImg = resolveStoryImage(story, fallbackImg);
                const storyLesson = story.lesson || story.impact || "";
                const builtinMatch = BUILTIN_STORIES.find((b) =>
                  b.title.toLowerCase().includes(String(story.title || "").toLowerCase().slice(0, 14))
                );
                const storySlug = story.slug || builtinMatch?.slug || slugifyStory(story.title);

                return (
                  <motion.article
                    key={story._id || story.id || story.slug || i}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => navigate(`/stories/${storySlug}`)}
                    className="group relative flex flex-col bg-card border border-border hover:border-rose-500/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer overflow-hidden"
                  >
                    {/* Top Rose-Amber Accent Bar on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[3px] w-0 bg-gradient-to-r from-rose-500 to-amber-400 group-hover:w-full transition-all duration-500 z-20"
                    />

                    {/* Crisp Landscape Image Frame (subtle grayscale -> color on hover) */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                      <img
                        src={storyImg}
                        alt={story.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fallbackImg;
                        }}
                        className="w-full h-full object-cover grayscale-[45%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-background/95 backdrop-blur-md border border-border/60 text-rose-500 dark:text-rose-400 font-mono text-[11px] font-bold">
                          {story.tag}
                        </span>
                      </div>
                      <span className="absolute bottom-4 right-4 font-mono text-xs font-bold text-white/80">
                        0{i + 1}
                      </span>
                    </div>

                    {/* Clean Editorial Body */}
                    <div className="p-6 sm:p-8 flex flex-col flex-1">
                      <h3 className="font-display text-2xl sm:text-[26px] font-bold leading-snug text-foreground group-hover:text-rose-500 transition-colors mb-3 line-clamp-2">
                        {story.title}
                      </h3>

                      <p className="font-sans text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-6 flex-1">
                        {story.desc}
                      </p>

                      {storyLesson && (
                        <div className="flex items-start gap-2.5 px-3.5 py-2.5 bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-xs font-medium italic mb-6">
                          <Lightbulb size={14} className="shrink-0 mt-0.5" />
                          <span className="line-clamp-2">&ldquo;{storyLesson}&rdquo;</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t border-border/70">
                        <Link
                          href={`/stories/${storySlug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-rose-500 transition-colors cursor-pointer"
                        >
                          <span>Read Lesson in Detail</span>
                          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                        <div className="w-9 h-9 bg-secondary border border-border flex items-center justify-center group-hover:bg-rose-500/10 group-hover:border-rose-500/40 transition-colors">
                          {getStoryIcon(story, i)}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Our Values Infographic (Scroll-Driven Line Animation) ── */}
        <ValuesInfographic />

        <CollaborateCTA />
      </main>

      <Footer />
    </div>
  );
}