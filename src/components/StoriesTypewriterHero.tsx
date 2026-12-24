import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Play, Sparkles, X, Trophy, RotateCcw } from "lucide-react";

interface ArcadeStory {
  id: string;
  title: string;
  tag: string;
  impact: string;
  summary: string;
  color: string;
  textColor: string;
  tilt: number;
  xPercent: number;
}

const ARCADE_STORIES: ArcadeStory[] = [
  {
    id: "qtt",
    title: "QTT Canada",
    tag: "Fleet Dispatch",
    impact: "-42% Dispatch Latency",
    summary:
      "Replaced delayed radio dispatch with a unified rider + driver mobile ecosystem using sub-second WebSocket telemetry and geospatial routing.",
    color: "#00C48C",
    textColor: "#ffffff",
    tilt: -2.5,
    xPercent: 14,
  },
  {
    id: "toyotasure",
    title: "ToyotaSure",
    tag: "Auto Portal",
    impact: "203-Pt Grading Engine",
    summary:
      "Digitized nationwide pre-owned vehicle inspections with tamper-evident certificates and a real-time certified dealer marketplace.",
    color: "#0ea5e9",
    textColor: "#ffffff",
    tilt: -1.2,
    xPercent: 32,
  },
  {
    id: "ota",
    title: "Ontario Tennis",
    tag: "Sports Ops",
    impact: "250+ Clubs · 15k+ Players",
    summary:
      "Connected provincial clubs, automated tournament draw brackets, and live rankings — eliminating 75% of manual administrative work.",
    color: "#10b981",
    textColor: "#ffffff",
    tilt: 0.4,
    xPercent: 50,
  },
  {
    id: "tampa",
    title: "Tampa Property",
    tag: "PropTech AI",
    impact: "10k+ Listings · <50ms",
    summary:
      "Engineered automated county-filing scrapers feeding live Cap Rate valuations and an integrated investor CRM pipeline.",
    color: "#6366f1",
    textColor: "#ffffff",
    tilt: 1.5,
    xPercent: 68,
  },
  {
    id: "mpc",
    title: "Mega Poultry",
    tag: "ERP Strategy",
    impact: "5 Hubs Audited First",
    summary:
      "Paused premature ERP rollout to map hatcheries-to-cold-chain workflows first — saving millions in mismatched licensing.",
    color: "#f59e0b",
    textColor: "#ffffff",
    tilt: 2.5,
    xPercent: 86,
  },
];

type GamePhase = "idle" | "moving" | "dropping" | "grabbing" | "lifting" | "revealed";

/** Photorealistic brushed-chrome articulated 3-prong arcade claw matching reference geometry */
function RealisticChromeClaw({ closed }: { closed: boolean }) {
  return (
    <svg
      viewBox="0 0 140 132"
      className="w-[140px] sm:w-[172px] lg:w-[190px] h-auto block drop-shadow-[0_12px_22px_rgba(0,0,0,0.3)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="clawChromeCyl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="22%" stopColor="#e2e8f0" />
          <stop offset="40%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#94a3b8" />
          <stop offset="88%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="clawChromeArm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="45%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      {/* Stepped upper piston cylinder */}
      <rect x="61" y="0" width="18" height="36" rx="1.5" fill="url(#clawChromeCyl)" stroke="#334155" strokeWidth="1" />
      <rect x="57" y="34" width="26" height="6" rx="1.5" fill="url(#clawChromeCyl)" stroke="#334155" strokeWidth="1" />
      <rect x="60" y="40" width="20" height="8" rx="1" fill="url(#clawChromeCyl)" stroke="#334155" strokeWidth="0.9" />
      <rect x="55" y="47" width="30" height="5" rx="2" fill="url(#clawChromeCyl)" stroke="#334155" strokeWidth="1" />

      {/* Center drop rod & bottom pivot hub */}
      <rect x="67.5" y="52" width="5" height="22" fill="url(#clawChromeCyl)" stroke="#334155" strokeWidth="0.7" />
      <circle cx="70" cy="72" r="5" fill="url(#clawChromeCyl)" stroke="#334155" strokeWidth="1" />

      {/* Left articulated scissor arm & curved grabber prong */}
      <motion.g
        animate={{ rotate: closed ? 16 : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "57px 49px" }}
      >
        {/* Upper link strut */}
        <path
          d="M57 49 L40 67 L44 70 L61 52 Z"
          fill="url(#clawChromeArm)"
          stroke="#334155"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        {/* Lower hinge strut connecting to center hub */}
        <path
          d="M42 68 L69 72"
          stroke="#64748b"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M42 68 L69 72"
          stroke="#f1f5f9"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Curved brushed-chrome left prong */}
        <path
          d="M42 66 C26 78, 17 94, 15 120 L20 122 C23 99, 31 84, 46 70 Z"
          fill="url(#clawChromeArm)"
          stroke="#334155"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <circle cx="42" cy="68" r="3" fill="#e2e8f0" stroke="#334155" strokeWidth="0.9" />
      </motion.g>

      {/* Right articulated scissor arm & curved grabber prong */}
      <motion.g
        animate={{ rotate: closed ? -16 : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "83px 49px" }}
      >
        <path
          d="M83 49 L100 67 L96 70 L79 52 Z"
          fill="url(#clawChromeArm)"
          stroke="#334155"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M98 68 L71 72"
          stroke="#64748b"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M98 68 L71 72"
          stroke="#f1f5f9"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M98 66 C114 78, 123 94, 125 120 L120 122 C117 99, 109 84, 94 70 Z"
          fill="url(#clawChromeArm)"
          stroke="#334155"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <circle cx="98" cy="68" r="3" fill="#e2e8f0" stroke="#334155" strokeWidth="0.9" />
      </motion.g>

      {/* Center vertical front prong */}
      <motion.g
        animate={{ scaleY: closed ? 1.04 : 0.96 }}
        transition={{ duration: 0.28 }}
        style={{ transformOrigin: "70px 72px" }}
      >
        <path
          d="M67.5 72 L67 123 L70 127 L73 123 L72.5 72 Z"
          fill="url(#clawChromeCyl)"
          stroke="#334155"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Top pivot rivets */}
      <circle cx="57" cy="49" r="2.2" fill="#e2e8f0" stroke="#334155" strokeWidth="0.8" />
      <circle cx="83" cy="49" r="2.2" fill="#e2e8f0" stroke="#334155" strokeWidth="0.8" />
      <circle cx="70" cy="72" r="2.4" fill="#f8fafc" stroke="#334155" strokeWidth="0.8" />
    </svg>
  );
}

export default function StoriesTypewriterHero({
  onSelectStory,
}: {
  onSelectStory?: (storyTitle: string) => void;
}) {
  const [phase, setPhase] = useState<GamePhase>("idle");
  const [targetIdx, setTargetIdx] = useState<number>(2);
  const [clawX, setClawX] = useState<number>(50);
  const [revealedStory, setRevealedStory] = useState<ArcadeStory | null>(null);

  useEffect(() => {
    if (phase !== "idle") return;
    let dir = 1;
    let pos = 50;
    const interval = setInterval(() => {
      pos += dir * 0.85;
      if (pos > 82) dir = -1;
      if (pos < 18) dir = 1;
      setClawX(pos);
    }, 32);
    return () => clearInterval(interval);
  }, [phase]);

  const runClawGame = useCallback(
    (forcedIdx?: number) => {
      if (phase !== "idle" && phase !== "revealed") return;
      const pick =
        typeof forcedIdx === "number"
          ? forcedIdx
          : Math.floor(Math.random() * ARCADE_STORIES.length);
      const story = ARCADE_STORIES[pick];

      setRevealedStory(null);
      setTargetIdx(pick);
      setPhase("moving");
      setClawX(story.xPercent);

      setTimeout(() => setPhase("dropping"), 650);
      setTimeout(() => setPhase("grabbing"), 1350);
      setTimeout(() => setPhase("lifting"), 1650);
      setTimeout(() => {
        setPhase("revealed");
        setRevealedStory(story);
      }, 2400);
    },
    [phase]
  );

  useEffect(() => {
    if (!revealedStory) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setRevealedStory(null);
        setPhase("idle");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealedStory]);

  const cableHeight =
    phase === "dropping" || phase === "grabbing" ? 390 : phase === "lifting" ? 135 : 95;
  const clawClosed = phase === "grabbing" || phase === "lifting";

  return (
    <>
      {/* Full-Width Edge-to-Edge Brand Theme Frame — Exact Full Viewport Height */}
      <section className="relative w-full min-h-[calc(100dvh-72px)] flex flex-col bg-primary border-y-[3.5px] border-foreground/90 overflow-hidden">
        {/* Top Theme Marquee */}
        <div className="relative flex items-center justify-between px-5 sm:px-10 py-5 sm:py-6 border-b-[3.5px] border-foreground/90 bg-primary">
          <span className="w-3.5 h-3.5 rounded-full bg-background border-2 border-foreground/90 shrink-0" />
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.025em] text-primary-foreground text-center leading-none"
            style={{
              textShadow: "2.5px 2.5px 0 rgba(10,10,10,0.85)",
            }}
          >
            Let&apos;s pick our next story!
          </motion.h1>
          <span className="w-3.5 h-3.5 rounded-full bg-background border-2 border-foreground/90 shrink-0" />
        </div>

        {/* Full-Width Theme-Native Playfield (Claw hangs directly from top border) */}
        <div className="relative flex-1 mx-0 sm:mx-4 border-x-[3.5px] border-foreground/90 bg-background text-foreground overflow-hidden flex flex-col justify-between">
          {/* Photorealistic Articulated Chrome Claw anchored directly to the TOP black border */}
          <motion.div
            animate={{ left: `${clawX}%` }}
            transition={
              phase === "moving"
                ? { duration: 0.62, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.04, ease: "linear" }
            }
            className="pointer-events-none absolute top-0 -translate-x-1/2 z-20 flex flex-col items-center"
          >
            {/* Braided steel cable anchored to top black border */}
            <motion.div
              animate={{ height: cableHeight }}
              transition={{ duration: phase === "lifting" ? 0.7 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-[7px] bg-[repeating-linear-gradient(180deg,#f1f5f9_0px,#f1f5f9_2px,#64748b_2px,#64748b_4px)] border-x border-slate-700/50"
            />
            <div className="-mt-1">
              <RealisticChromeClaw closed={clawClosed} />
            </div>
          </motion.div>

          {/* Center Copy + Action Buttons (Matches site-wide display font scale) */}
          <div className="relative z-30 text-center max-w-4xl mx-auto px-6 pt-10 sm:pt-14 pb-6">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] leading-[1.05] text-foreground">
              Wins We&apos;re Proud Of.{" "}
              <span className="text-primary italic">Lessons We Earned.</span>
            </h2>
            <p className="font-sans text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mt-4 leading-relaxed">
              Real client challenges, bold engineering decisions, and measurable results — pick any story below to explore the journey behind the build.
            </p>

            {/* Buttons right after paragraph */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mt-6">
              <button
                type="button"
                onClick={() => runClawGame()}
                disabled={phase !== "idle" && phase !== "revealed"}
                className="inline-flex items-center gap-2 px-7 py-3 bg-primary text-primary-foreground border-2 border-foreground/90 shadow-[3px_3px_0_rgba(0,0,0,0.65)] font-display font-bold text-sm uppercase tracking-wide hover:brightness-105 transition disabled:opacity-60 cursor-pointer"
              >
                <Play size={14} fill="currentColor" />
                <span>{phase === "idle" || phase === "revealed" ? "Pick a Story" : "Grabbing…"}</span>
              </button>

              <a
                href="#stories-grid"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-foreground text-background border-2 border-foreground font-display font-semibold text-xs uppercase tracking-wider hover:opacity-90 transition"
              >
                <span>Browse All Stories</span>
                <ArrowDown size={14} />
              </a>
            </div>
          </div>

          {/* Card Stage */}
          <div className="relative flex-1 flex flex-col justify-end min-h-[320px]">
            {/* Bottom Tray of 5 Colorful Story Cards */}
            <div className="relative z-20 w-full max-w-[1480px] mx-auto px-4 sm:px-8 pt-28 pb-5 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-5 items-end">
              {ARCADE_STORIES.map((story, idx) => {
                const isGrabbed =
                  (phase === "grabbing" || phase === "lifting") && targetIdx === idx;
                return (
                  <motion.button
                    key={story.id}
                    type="button"
                    data-keep-radius="true"
                    onClick={() => runClawGame(idx)}
                    initial={{ opacity: 0, y: 36, rotate: story.tilt }}
                    animate={{
                      opacity: 1,
                      y: isGrabbed ? (phase === "lifting" ? -120 : -10) : 0,
                      rotate: isGrabbed ? 0 : story.tilt,
                      scale: isGrabbed ? 1.06 : 1,
                    }}
                    whileHover={
                      phase === "idle"
                        ? { y: -10, rotate: 0, scale: 1.05 }
                        : undefined
                    }
                    transition={
                      isGrabbed
                        ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                        : { duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }
                    }
                    className={`group relative flex flex-col justify-between text-left h-[175px] sm:h-[215px] lg:h-[245px] p-4 sm:p-5 bg-card text-foreground border border-border hover:border-primary/70 transition-colors cursor-pointer focus:outline-none overflow-hidden ${
                      idx === 4 ? "col-span-2 sm:col-span-1" : ""
                    }`}
                  >
                    {/* Crisp theme accent top bar matching site-wide cards */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-[3.5px]"
                      style={{ backgroundColor: story.color }}
                    />
                    <div className="flex items-center justify-between gap-1 pt-1">
                      <span
                        className="text-[10px] font-mono font-semibold uppercase tracking-[0.12em]"
                        style={{ color: story.color }}
                      >
                        {story.tag}
                      </span>
                      <Sparkles size={13} className="text-muted-foreground/60 group-hover:text-primary transition-colors" />
                    </div>
                    <div className="my-auto py-2">
                      <div className="font-display text-lg sm:text-xl font-bold leading-tight tracking-tight text-foreground group-hover:text-primary transition-colors">
                        {story.title}
                      </div>
                      <p className="font-sans text-[11px] sm:text-xs text-muted-foreground leading-relaxed line-clamp-2 mt-2">
                        {story.summary}
                      </p>
                    </div>
                    <div className="font-mono text-[10px] font-semibold text-foreground/85 pt-2.5 border-t border-border/70">
                      {story.impact}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Theme Frame Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-10 py-4 border-t-[3.5px] border-foreground/90 bg-primary">
          <span className="w-3.5 h-3.5 rounded-full bg-background border-2 border-foreground/90 shrink-0" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground text-center">
            120+ Projects Delivered · Real Client Stories
          </span>
          <span className="w-3.5 h-3.5 rounded-full bg-background border-2 border-foreground/90 shrink-0" />
        </div>
      </section>

      {/* Grabbed Story Celebration Modal (Portal at z-[9999]) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {revealedStory && (
              <motion.div
                key="story-reveal-bg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setRevealedStory(null);
                  setPhase("idle");
                }}
                className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
              >
                <motion.div
                  key="story-reveal-card"
                  initial={{ opacity: 0, scale: 0.72, y: 40, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 20 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[480px] bg-card text-foreground border border-border overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full"
                    style={{ backgroundColor: revealedStory.color }}
                  />
                  <button
                    type="button"
                    data-keep-radius="true"
                    onClick={() => {
                      setRevealedStory(null);
                      setPhase("idle");
                    }}
                    aria-label="Close story card"
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-secondary border border-border text-foreground flex items-center justify-center hover:border-primary hover:text-primary transition cursor-pointer"
                  >
                    <X size={16} />
                  </button>

                  <div className="p-7 sm:p-8">
                    <div
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 border border-primary/25 text-primary text-[10px] font-mono font-bold uppercase tracking-widest mb-4"
                    >
                      <Trophy size={12} />
                      <span>Story Picked · {revealedStory.tag}</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-bold leading-tight mb-2 text-foreground">
                      {revealedStory.title}
                    </h3>

                    <div className="text-sm font-semibold text-primary pb-4 mb-4 border-b border-border">
                      {revealedStory.impact}
                    </div>

                    <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-7">
                      {revealedStory.summary}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => runClawGame()}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-secondary border border-border text-foreground text-xs font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition cursor-pointer"
                      >
                        <RotateCcw size={14} />
                        <span>Pick Again</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const pickedTitle = revealedStory.title;
                          setRevealedStory(null);
                          setPhase("idle");
                          if (onSelectStory) {
                            onSelectStory(pickedTitle);
                          } else {
                            document
                              .getElementById("stories-grid")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider hover:opacity-90 transition cursor-pointer"
                      >
                        <span>Read Full Record</span>
                        <ArrowDown size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
