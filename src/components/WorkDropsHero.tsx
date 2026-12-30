import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Code2,
  Cpu,
  Smartphone,
  Cloud,
  ShieldCheck,
  Globe,
  Layers,
  Zap,
  CheckCircle2,
} from "lucide-react";

interface ShowcaseDrop {
  id: string;
  title: string;
  category: string;
  metric: string;
  accent: string;
  image: string;
}

const DROPS: ShowcaseDrop[] = [
  {
    id: "vaultpay",
    title: "VaultPay Core",
    category: "FinTech SaaS",
    metric: "99.99% Settlement Uptime",
    accent: "linear-gradient(160deg, #0ea5e9 0%, #0369a1 100%)",
    image: "/assets/products/vaultpay-core.jpg",
  },
  {
    id: "orgpyur",
    title: "Orgpyur Organics",
    category: "E-Commerce",
    metric: "+210% Direct Orders",
    accent: "linear-gradient(160deg, #10b981 0%, #047857 100%)",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "ota",
    title: "Ontario Tennis",
    category: "Sports Portal",
    metric: "250+ Clubs · 15k+ Players",
    accent: "linear-gradient(160deg, #14b8a6 0%, #0f766e 100%)",
    image: "/assets/projects/Ontario_Tennis_Association_Case_Study_Updated-img-2.webp",
  },
  {
    id: "toyotasure",
    title: "ToyotaSure",
    category: "Flagship Auto Portal",
    metric: "203-Pt Grading Engine",
    accent: "linear-gradient(160deg, #00c48c 0%, #0f172a 100%)",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "qtt",
    title: "QTT Canada",
    category: "Fleet Dispatch",
    metric: "-42% Dispatch Latency",
    accent: "linear-gradient(160deg, #3b82f6 0%, #1e3a8a 100%)",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "dataguard",
    title: "DataGuard AI",
    category: "AI Security",
    metric: "Real-Time Threat Defense",
    accent: "linear-gradient(160deg, #7c3aed 0%, #4c1d95 100%)",
    image: "/assets/products/dataguard-ai.jpg",
  },
  {
    id: "tampa",
    title: "Tampa Property",
    category: "PropTech Analytics",
    metric: "10k+ Live Parcels",
    accent: "linear-gradient(160deg, #f59e0b 0%, #b45309 100%)",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: "timeflow",
    title: "TimeFlow ERP",
    category: "Enterprise Cloud",
    metric: "5x Faster Reporting",
    accent: "linear-gradient(160deg, #6366f1 0%, #312e81 100%)",
    image: "/assets/products/timeflow-erp.jpg",
  },
  {
    id: "amz",
    title: "AMZ Properties",
    category: "Real Estate",
    metric: "Global Buyer Portal",
    accent: "linear-gradient(160deg, #ec4899 0%, #9d174d 100%)",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000",
  },
];

// Symmetric stepped staircase geometry matching Drops reference (soft rounded tops)
const STEP_SLOTS = [
  { w: "w-[140px] sm:w-[190px] lg:w-[225px]", h: "h-[165px] sm:h-[215px] lg:h-[245px]", z: 10, ml: "ml-0" },
  { w: "w-[155px] sm:w-[215px] lg:w-[255px]", h: "h-[200px] sm:h-[260px] lg:h-[300px]", z: 20, ml: "-ml-10 sm:-ml-14" },
  { w: "w-[175px] sm:w-[245px] lg:w-[295px]", h: "h-[240px] sm:h-[305px] lg:h-[355px]", z: 30, ml: "-ml-10 sm:-ml-14" },
  { w: "w-[230px] sm:w-[330px] lg:w-[400px]", h: "h-[285px] sm:h-[365px] lg:h-[420px]", z: 40, ml: "-ml-12 sm:-ml-16" },
  { w: "w-[175px] sm:w-[245px] lg:w-[295px]", h: "h-[240px] sm:h-[305px] lg:h-[355px]", z: 30, ml: "-ml-12 sm:-ml-16" },
  { w: "w-[155px] sm:w-[215px] lg:w-[255px]", h: "h-[200px] sm:h-[260px] lg:h-[300px]", z: 20, ml: "-ml-10 sm:-ml-14" },
  { w: "w-[140px] sm:w-[190px] lg:w-[225px]", h: "h-[165px] sm:h-[215px] lg:h-[245px]", z: 10, ml: "-ml-10 sm:-ml-14" },
];

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000";

export default function WorkDropsHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatic smooth rotating spotlight carousel every 1 second (pauses cleanly on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setOffset((prev) => (prev + 1) % DROPS.length);
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 95, damping: 24 });

  const centerLift = useTransform(smoothScroll, [0, 1], [0, -52]);
  const innerLift = useTransform(smoothScroll, [0, 1], [0, -32]);
  const outerLift = useTransform(smoothScroll, [0, 1], [0, -14]);

  const getLift = (slotIdx: number) => {
    if (slotIdx === 3) return centerLift;
    if (slotIdx === 2 || slotIdx === 4) return innerLift;
    return outerLift;
  };

  const activeDropIndex = (3 + offset) % DROPS.length;

  return (
    <section
      ref={heroRef}
      className="relative pt-16 sm:pt-20 pb-0 bg-background text-foreground overflow-hidden border-b border-border/60"
    >
      {/* Interactive Floating Service Cards + Animated Circuit Traces (Wide Desktop — zero text overlap) */}
      <div className="pointer-events-none hidden min-[1380px]:block absolute inset-x-0 top-12 h-[338px] max-w-[1560px] mx-auto px-6 z-20">
        {/* Subtle Architectural Circuit Traces + Traveling Pulses */}
        <svg
          viewBox="0 0 1560 338"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-40 dark:opacity-55"
          fill="none"
          aria-hidden="true"
        >
          {/* Left side traces */}
          <path d="M 244 42 H 310 L 348 80 H 410" stroke="url(#trace-l1)" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M 236 168 H 355" stroke="url(#trace-l2)" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M 252 290 H 320 L 352 256 H 410" stroke="url(#trace-l3)" strokeWidth="1" strokeDasharray="4 4" />
          {/* Right side traces */}
          <path d="M 1316 42 H 1250 L 1212 80 H 1150" stroke="url(#trace-r1)" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M 1324 168 H 1205" stroke="url(#trace-r2)" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M 1308 290 H 1240 L 1208 256 H 1150" stroke="url(#trace-r3)" strokeWidth="1" strokeDasharray="4 4" />
          {/* Tiny terminal anchor nodes */}
          <circle cx="410" cy="80" r="2.5" fill="#10b981" />
          <circle cx="355" cy="168" r="2.5" fill="#0ea5e9" />
          <circle cx="410" cy="256" r="2.5" fill="#8b5cf6" />
          <circle cx="1150" cy="80" r="2.5" fill="#f59e0b" />
          <circle cx="1205" cy="168" r="2.5" fill="#06b6d4" />
          <circle cx="1150" cy="256" r="2.5" fill="#f43f5e" />
          {/* Animated traveling signal pulses */}
          <motion.circle r="3" fill="#10b981" animate={{ cx: [244, 410], cy: [42, 80], opacity: [0, 1, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} />
          <motion.circle r="3" fill="#0ea5e9" animate={{ cx: [236, 355], cy: [168, 168], opacity: [0, 1, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }} />
          <motion.circle r="3" fill="#8b5cf6" animate={{ cx: [252, 410], cy: [290, 256], opacity: [0, 1, 0] }} transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 1.4 }} />
          <motion.circle r="3" fill="#f59e0b" animate={{ cx: [1316, 1150], cy: [42, 80], opacity: [0, 1, 0] }} transition={{ duration: 3.3, repeat: Infinity, ease: "easeInOut", delay: 0.4 }} />
          <motion.circle r="3" fill="#06b6d4" animate={{ cx: [1324, 1205], cy: [168, 168], opacity: [0, 1, 0] }} transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut", delay: 1.1 }} />
          <motion.circle r="3" fill="#f43f5e" animate={{ cx: [1308, 1150], cy: [290, 256], opacity: [0, 1, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.8 }} />
          <defs>
            <linearGradient id="trace-l1" x1="244" y1="0" x2="410" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#10b981" /><stop offset="1" stopColor="#10b981" stopOpacity="0.1" /></linearGradient>
            <linearGradient id="trace-l2" x1="236" y1="0" x2="355" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#0ea5e9" /><stop offset="1" stopColor="#0ea5e9" stopOpacity="0.1" /></linearGradient>
            <linearGradient id="trace-l3" x1="252" y1="0" x2="410" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#8b5cf6" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0.1" /></linearGradient>
            <linearGradient id="trace-r1" x1="1316" y1="0" x2="1150" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#f59e0b" /><stop offset="1" stopColor="#f59e0b" stopOpacity="0.1" /></linearGradient>
            <linearGradient id="trace-r2" x1="1324" y1="0" x2="1205" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#06b6d4" /><stop offset="1" stopColor="#06b6d4" stopOpacity="0.1" /></linearGradient>
            <linearGradient id="trace-r3" x1="1308" y1="0" x2="1150" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#f43f5e" /><stop offset="1" stopColor="#f43f5e" stopOpacity="0.1" /></linearGradient>
          </defs>
        </svg>

        {[
          {
            idx: "01",
            icon: Code2,
            label: "Full-Stack",
            sub: "Web & Custom APIs",
            href: "/services/custom-software-development",
            pos: "left-6 top-2",
            delay: 0.1,
            dur: 4.6,
            accent: "#10b981",
            color: "text-emerald-500 border-emerald-500/35 bg-emerald-500/10",
            side: "left" as const,
          },
          {
            idx: "02",
            icon: Cpu,
            label: "AI Systems",
            sub: "LLMs & Automation",
            href: "/services/ai-solutions",
            pos: "left-4 top-[134px]",
            delay: 0.35,
            dur: 5.0,
            accent: "#0ea5e9",
            color: "text-sky-500 border-sky-500/35 bg-sky-500/10",
            side: "left" as const,
          },
          {
            idx: "03",
            icon: ShieldCheck,
            label: "Enterprise QA",
            sub: "Security & Audits",
            href: "/services/it-consulting",
            pos: "left-8 top-[256px]",
            delay: 0.6,
            dur: 4.8,
            accent: "#8b5cf6",
            color: "text-violet-500 border-violet-500/35 bg-violet-500/10",
            side: "left" as const,
          },
          {
            idx: "04",
            icon: Smartphone,
            label: "Mobile Apps",
            sub: "iOS, Android & Flutter",
            href: "/services/mobile-app-development",
            pos: "right-6 top-2",
            delay: 0.2,
            dur: 4.7,
            accent: "#f59e0b",
            color: "text-amber-500 border-amber-500/35 bg-amber-500/10",
            side: "right" as const,
          },
          {
            idx: "05",
            icon: Cloud,
            label: "Cloud & DevOps",
            sub: "AWS, ERP & CI/CD",
            href: "/services/erp-and-enterprise-platforms",
            pos: "right-4 top-[134px]",
            delay: 0.45,
            dur: 5.2,
            accent: "#06b6d4",
            color: "text-cyan-500 border-cyan-500/35 bg-cyan-500/10",
            side: "right" as const,
          },
          {
            idx: "06",
            icon: Globe,
            label: "Global Scale",
            sub: "16+ Countries Live",
            href: "/services/web-development",
            pos: "right-8 top-[256px]",
            delay: 0.7,
            dur: 4.9,
            accent: "#f43f5e",
            color: "text-rose-500 border-rose-500/35 bg-rose-500/10",
            side: "right" as const,
          },
        ].map(({ idx, icon: Icon, label, sub, href, pos, delay, dur, accent, color, side }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: side === "left" ? -24 : 24, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1, y: [0, -6, 0] }}
            transition={{
              opacity: { duration: 0.55, delay },
              x: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.55, delay },
              y: { duration: dur, delay, repeat: Infinity, ease: "easeInOut" },
            }}
            className={`absolute ${pos} pointer-events-auto`}
          >
            <Link
              href={href}
              className="group relative flex items-center gap-3 min-w-[222px] px-3.5 py-3 bg-card/95 hover:bg-card backdrop-blur-xl border border-border hover:border-foreground/25 shadow-[0_12px_32px_rgba(0,0,0,0.18)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)] hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer"
            >
              {/* Colored vertical accent edge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2.5px] opacity-70 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: accent }}
              />
              {/* Sliding top sheen accent */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-0 group-hover:w-full transition-all duration-400"
                style={{ backgroundColor: accent }}
              />
              {/* Subtle corner brand glow on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(150px circle at 20% 50%, ${accent}22, transparent 70%)`,
                }}
              />

              <span className={`relative z-10 w-10 h-10 shrink-0 border flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${color}`}>
                <Icon size={18} />
              </span>

              <span className="relative z-10 min-w-0 flex-1 text-left">
                <span className="flex items-center gap-1.5">
                  <span className="text-[12.5px] font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                    {label}
                  </span>
                  <span
                    className="w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity"
                    style={{ backgroundColor: accent }}
                  />
                </span>
                <span className="block text-[10.5px] text-muted-foreground leading-tight mt-0.5 truncate">
                  {sub}
                </span>
              </span>

              <span className="relative z-10 flex flex-col items-end justify-between gap-1 shrink-0">
                <span className="text-[9px] font-bold tracking-[0.14em] text-muted-foreground/50 group-hover:text-foreground/70 transition-colors">
                  {idx}
                </span>
                <ArrowUpRight
                  size={13}
                  className="text-muted-foreground/45 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Exact Requested Hero Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center mb-10 sm:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-7 border border-primary/25"
        >
          <Layers size={14} />
          <span>{"<Our Work/>"}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-6xl md:text-8xl font-bold mb-6 leading-[1.04] tracking-tight text-foreground"
        >
          We Build Software <br />
          <span className="text-primary italic">That Ships.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="font-sans text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8"
        >
          Real results from real engagements — 120+ projects delivered across finance, healthcare, retail, and logistics since 2013.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="flex flex-col items-center gap-5"
        >
          <a
            href="#selected-work"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-semibold text-sm sm:text-base hover:opacity-90 transition shadow-lg shadow-primary/25"
          >
            <span>Explore Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Zap size={13} className="text-primary" /> Fast Sprint Delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers size={13} className="text-primary" /> End-to-End Engineering
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-primary" /> NDA Protected
            </span>
          </div>
        </motion.div>
      </div>

      {/* Auto-Running 7-Card Rounded Stepped Showcase Deck */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative z-10 w-full flex items-end justify-center overflow-hidden pt-10 -mx-4 sm:mx-0"
      >
        {STEP_SLOTS.map((slot, slotIdx) => {
          const dropIdx = (slotIdx + offset) % DROPS.length;
          const drop = DROPS[dropIdx];
          const isCenter = slotIdx === 3;

          return (
            <motion.div
              key={slotIdx}
              style={{
                y: getLift(slotIdx),
                zIndex: slot.z,
              }}
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1 + Math.abs(slotIdx - 3) * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative shrink-0 ${slot.ml} ${
                slotIdx === 0 || slotIdx === 6 ? "hidden sm:block" : ""
              }`}
            >
              <a
                href="#selected-work"
                data-keep-radius="true"
                className={`group relative block ${slot.w} ${slot.h} rounded-t-[26px] sm:rounded-t-[32px] overflow-hidden border-t border-x border-white/25 dark:border-white/15 shadow-[0_-14px_45px_rgba(0,0,0,0.3)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-5 hover:z-50 ${
                  isCenter
                    ? "ring-2 ring-primary/80"
                    : "hover:ring-2 hover:ring-white/60"
                }`}
                style={{ background: drop.accent }}
              >
                <motion.img
                  key={drop.id}
                  src={drop.image}
                  alt={drop.title}
                  initial={{ opacity: 0.3, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fallbackApplied) return;
                    img.dataset.fallbackApplied = "1";
                    img.src = FALLBACK_IMG;
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Smooth cinematic gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/20 to-black/10" />

                {/* Subtle top-right frosted index counter */}
                {isCenter && (
                  <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold text-white/90">
                    <Sparkles size={10} className="text-emerald-400" />
                    <span>
                      {String(activeDropIndex + 1).padStart(2, "0")} /{" "}
                      {String(DROPS.length).padStart(2, "0")}
                    </span>
                  </div>
                )}

                {/* Glassmorphic project info card on center spotlight & hover */}
                <motion.div
                  key={`meta-${drop.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: isCenter ? 1 : 0, y: isCenter ? 0 : 10 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute bottom-10 left-3.5 right-3.5 p-3.5 sm:p-4 rounded-2xl bg-black/55 backdrop-blur-md border border-white/15 ${
                    isCenter
                      ? ""
                      : "group-hover:!opacity-100 group-hover:!translate-y-0"
                  }`}
                >
                  <span className="inline-block px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-[9px] font-mono font-bold uppercase tracking-wider mb-1.5">
                    {drop.category}
                  </span>
                  <div className="font-display text-base sm:text-xl font-bold text-white leading-tight truncate">
                    {drop.title}
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-1.5 pt-1.5 border-t border-white/15">
                    <span className="text-[10px] sm:text-[11px] text-white/75 truncate">
                      {drop.metric}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 shrink-0">
                      <span>View</span>
                      <ArrowRight size={11} />
                    </span>
                  </div>
                </motion.div>
              </a>
            </motion.div>
          );
        })}
      </div>

      {/* Sleek Carousel Progress Dots */}
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15">
        {DROPS.map((d, i) => (
          <button
            key={d.id}
            type="button"
            data-keep-radius="true"
            onClick={() => setOffset((i - 3 + DROPS.length) % DROPS.length)}
            aria-label={`Spotlight ${d.title}`}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              activeDropIndex === i
                ? "w-5 bg-primary"
                : "w-1.5 bg-white/45 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
