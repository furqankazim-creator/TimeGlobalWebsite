import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ArrowRight,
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
      {/* Floating Subtle Engineering Icon Badges flanking headline (Wide Desktop only — zero text overlap) */}
      <div aria-hidden="true" className="pointer-events-none hidden min-[1380px]:block absolute inset-x-0 top-10 h-[320px] max-w-[1560px] mx-auto px-6 z-10">
        {[
          { icon: Code2, label: "Full-Stack", pos: "left-6 top-4", delay: 0.1, dur: 4.4, color: "text-emerald-500 border-emerald-500/25 bg-emerald-500/10" },
          { icon: Cpu, label: "AI Systems", pos: "left-4 top-36", delay: 0.4, dur: 5.0, color: "text-sky-500 border-sky-500/25 bg-sky-500/10" },
          { icon: ShieldCheck, label: "Enterprise QA", pos: "left-10 top-64", delay: 0.7, dur: 4.7, color: "text-violet-500 border-violet-500/25 bg-violet-500/10" },
          { icon: Smartphone, label: "Mobile Apps", pos: "right-6 top-6", delay: 0.25, dur: 4.6, color: "text-amber-500 border-amber-500/25 bg-amber-500/10" },
          { icon: Cloud, label: "Cloud & DevOps", pos: "right-4 top-36", delay: 0.55, dur: 5.2, color: "text-cyan-500 border-cyan-500/25 bg-cyan-500/10" },
          { icon: Globe, label: "Global Scale", pos: "right-10 top-64", delay: 0.85, dur: 4.8, color: "text-rose-500 border-rose-500/25 bg-rose-500/10" },
        ].map(({ icon: Icon, label, pos, delay, dur, color }) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
            transition={{
              opacity: { duration: 0.5, delay },
              scale: { duration: 0.5, delay },
              y: { duration: dur, delay, repeat: Infinity, ease: "easeInOut" },
            }}
            className={`absolute ${pos} inline-flex items-center gap-2.5 px-3.5 py-2 bg-card/90 backdrop-blur-md border border-border shadow-md`}
          >
            <span className={`w-8 h-8 border flex items-center justify-center ${color}`}>
              <Icon size={16} />
            </span>
            <span className="text-xs font-semibold text-foreground/90 whitespace-nowrap">
              {label}
            </span>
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
