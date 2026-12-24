import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";

interface FloatingTile {
  id: string;
  label: string;
  sublabel: string;
  accent: string;
  rotate: number;
  xPercent: number;
  yOffset: number;
  depth: number;
  floatDuration: number;
  floatDelay: number;
  bg: string;
  href?: string;
  action?: "form" | "email" | "whatsapp";
  icon: React.ReactNode;
}

const FLOATING_TILES: FloatingTile[] = [
  {
    id: "whatsapp",
    label: "WhatsApp Direct",
    sublabel: "Instant chat with our team",
    accent: "#25D366",
    rotate: -14,
    xPercent: -44,
    yOffset: 48,
    depth: 1.35,
    floatDuration: 4.1,
    floatDelay: 0.1,
    bg: "linear-gradient(145deg, #25D366 0%, #128C7E 100%)",
    action: "whatsapp",
    href: "https://wa.me/923148455431?text=I%20visited%20your%20website%20and%20would%20like%20to%20connect",
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M16 5C9.9 5 5 9.7 5 15.5c0 2.1.6 4.1 1.8 5.8L5.5 26.5l5.4-1.4c1.6.9 3.3 1.3 5.1 1.3 6.1 0 11-4.7 11-10.9C27 9.7 22.1 5 16 5Z"
          fill="#fff"
          fillOpacity="0.96"
        />
        <path
          d="M13.2 12.1c-.3-.6-.5-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.1 1.4 3.3c.2.2 2.3 3.6 5.6 4.9 2.7 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.7-.4s-1.9-.9-2.2-1c-.3-.1-.5-.2-.7.2-.2.4-.8 1-.9 1.2-.2.2-.3.2-.7 0-.4-.2-1.4-.5-2.7-1.6-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7.2-.2.3-.4.5-.6.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.6-1.5-.9-2Z"
          fill="#128C7E"
        />
      </svg>
    ),
  },
  {
    id: "brief",
    label: "48h Scope Brief",
    sublabel: "Architecture + fixed estimate",
    accent: "#F59E0B",
    rotate: -9,
    xPercent: -29,
    yOffset: 8,
    depth: 1.05,
    floatDuration: 4.8,
    floatDelay: 0.4,
    bg: "linear-gradient(180deg, #FEF9C3 0%, #FFFFFF 36%)",
    action: "form",
    icon: (
      <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
        <rect width="32" height="9" fill="#FACC15" />
        <line x1="6" y1="14.5" x2="26" y2="14.5" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="6" y1="19.5" x2="26" y2="19.5" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="6" y1="24.5" x2="20" y2="24.5" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "24h Email Reply",
    sublabel: "info@timeglobaltech.com",
    accent: "#EA4335",
    rotate: -5,
    xPercent: -15,
    yOffset: 30,
    depth: 0.85,
    floatDuration: 3.9,
    floatDelay: 0.2,
    bg: "#ffffff",
    action: "email",
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path d="M5 10.5V22a1.5 1.5 0 0 0 1.5 1.5H9V14l7 5.2L23 14v9.5h2.5A1.5 1.5 0 0 0 27 22V10.5L16 18.5 5 10.5Z" fill="#EA4335" />
        <path d="M5 10.5A1.5 1.5 0 0 1 7.4 9.3L16 15.8l8.6-6.5A1.5 1.5 0 0 1 27 10.5l-11 8-11-8Z" fill="#C5221F" />
        <path d="M5 10.5V22a1.5 1.5 0 0 0 1.5 1.5H9V14L5 10.5Z" fill="#4285F4" />
        <path d="M27 10.5V22a1.5 1.5 0 0 1-1.5 1.5H23V14l4-3.5Z" fill="#34A853" />
      </svg>
    ),
  },
  {
    id: "discovery",
    label: "Discovery Call",
    sublabel: "30-min technical kickoff",
    accent: "#2563EB",
    rotate: 2,
    xPercent: 0,
    yOffset: 10,
    depth: 1.15,
    floatDuration: 4.5,
    floatDelay: 0.6,
    bg: "#ffffff",
    action: "form",
    icon: (
      <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
        <circle cx="16" cy="16" r="12" fill="url(#contactCompassGrad)" />
        <defs>
          <linearGradient id="contactCompassGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <polygon points="16,7.5 19.2,16 16,14.4 12.8,16" fill="#EF4444" transform="rotate(35 16 16)" />
        <polygon points="16,24.5 19.2,16 16,17.6 12.8,16" fill="#ffffff" transform="rotate(35 16 16)" />
      </svg>
    ),
  },
  {
    id: "slack",
    label: "Dedicated Slack",
    sublabel: "Direct access to engineers",
    accent: "#2EB67D",
    rotate: 7,
    xPercent: 15,
    yOffset: 34,
    depth: 0.9,
    floatDuration: 4.2,
    floatDelay: 0.3,
    bg: "#ffffff",
    action: "form",
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect x="7" y="13.5" width="7" height="3" rx="1.5" fill="#E01E5A" />
        <rect x="13.5" y="7" width="3" height="7" rx="1.5" fill="#36C5F0" />
        <rect x="18" y="15.5" width="7" height="3" rx="1.5" fill="#2EB67D" />
        <rect x="15.5" y="18" width="3" height="7" rx="1.5" fill="#ECB22E" />
        <circle cx="11.5" cy="10.5" r="1.5" fill="#36C5F0" />
        <circle cx="21.5" cy="11.5" r="1.5" fill="#2EB67D" />
        <circle cx="20.5" cy="21.5" r="1.5" fill="#ECB22E" />
        <circle cx="10.5" cy="20.5" r="1.5" fill="#E01E5A" />
      </svg>
    ),
  },
  {
    id: "sprint",
    label: "Weekly Sprints",
    sublabel: "Transparent staging demos",
    accent: "#6366F1",
    rotate: -9,
    xPercent: 29,
    yOffset: 8,
    depth: 1.1,
    floatDuration: 4.7,
    floatDelay: 0.5,
    bg: "linear-gradient(145deg, #6366F1 0%, #4F46E5 100%)",
    action: "form",
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <path
          d="M23.5 10.5A15 15 0 0 0 19.6 9.3l-.5 1a13 13 0 0 1 3.4 1.1c-3.5-1.6-9.5-1.6-13 0A13 13 0 0 1 12.9 10.3l-.5-1a15 15 0 0 0-3.9 1.2C6 14.3 5.3 18 5.6 21.6a15.2 15.2 0 0 0 4.6 2.3l1-1.6a10 10 0 0 1-1.6-.8l.4-.3c3.8 1.8 8.2 1.8 12 0l.4.3c-.5.3-1.1.6-1.6.8l1 1.6a15.2 15.2 0 0 0 4.6-2.3c.4-4.2-.7-7.8-2.9-11.1Z"
          fill="#fff"
        />
        <circle cx="12.5" cy="17.2" r="1.6" fill="#4F46E5" />
        <circle cx="19.5" cy="17.2" r="1.6" fill="#4F46E5" />
      </svg>
    ),
  },
  {
    id: "roadmap",
    label: "Launch Roadmap",
    sublabel: "Milestones to production",
    accent: "#F43F5E",
    rotate: 13,
    xPercent: 44,
    yOffset: 46,
    depth: 1.3,
    floatDuration: 4.4,
    floatDelay: 0.7,
    bg: "#ffffff",
    action: "form",
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <circle cx="16" cy="10.5" r="3.4" fill="#F43F5E" />
        <circle cx="10.5" cy="20.5" r="3.4" fill="#FB7185" />
        <circle cx="21.5" cy="20.5" r="3.4" fill="#F43F5E" />
      </svg>
    ),
  },
];

function RealHeadSculpture() {
  return (
    <div className="relative w-full mx-auto">
      {/* Subtle luminous emerald aura rising from inside the open crown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[2%] -translate-x-1/2 w-[78%] h-[22%] rounded-full bg-primary/18 dark:bg-primary/28 blur-2xl"
      />
      <img
        src="/assets/contact-head-sculpture.png"
        alt="Monochrome stippled open-head engineering illustration"
        draggable={false}
        className="relative z-10 w-full h-auto block dark:hidden select-none"
      />
      <img
        src="/assets/contact-head-sculpture-dark.png"
        alt="Monochrome stippled open-head engineering illustration"
        draggable={false}
        className="relative z-10 w-full h-auto hidden dark:block select-none"
      />
    </div>
  );
}

export default function ContactHeadArtwork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredTile, setHoveredTile] = useState<FloatingTile | null>(null);

  // Smooth cursor parallax across the stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 20 });

  const stageTiltY = useTransform(smoothX, [-1, 1], [-5, 5]);
  const stageTiltX = useTransform(smoothY, [-1, 1], [4, -4]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const iconsRiseY = useTransform(smoothScroll, [0, 1], [18, -28]);
  const headScale = useTransform(smoothScroll, [0, 0.5, 1], [0.96, 1.02, 0.99]);

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleStageLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredTile(null);
  };

  const handleTileClick = (tile: FloatingTile) => {
    if (tile.action === "whatsapp" && tile.href) {
      window.open(tile.href, "_blank", "noopener,noreferrer");
      return;
    }
    const formEl = document.getElementById("enquiry-form");
    formEl?.scrollIntoView({ behavior: "smooth" });
    if (tile.action === "email") {
      setTimeout(() => {
        document.getElementById("contact-email")?.focus();
      }, 600);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleStageMove}
      onPointerLeave={handleStageLeave}
      className="relative mx-auto w-full max-w-[840px] pt-8 sm:pt-12 select-none [perspective:1200px]"
    >
      {/* Dynamic floating status pill when hovering any channel tile */}
      <div className="h-7 flex items-center justify-center mb-1">
        <AnimatePresence mode="wait">
          {hoveredTile && (
            <motion.div
              key={hoveredTile.id}
              initial={{ opacity: 0, y: 6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-card/90 backdrop-blur-md border border-border text-xs shadow-sm"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: hoveredTile.accent }}
              />
              <span className="font-semibold text-foreground">{hoveredTile.label}</span>
              <span className="text-muted-foreground hidden sm:inline">· {hoveredTile.sublabel}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        style={{
          rotateX: stageTiltX,
          rotateY: stageTiltY,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >

        {/* Floating App / Channel Tiles Arc */}
        <motion.div
          style={{ y: iconsRiseY }}
          className="relative z-20 mx-auto h-[104px] sm:h-[144px] md:h-[152px] w-full flex items-center justify-center"
        >
          {FLOATING_TILES.map((tile, idx) => {
            const isHovered = hoveredTile?.id === tile.id;
            return (
              <motion.button
                key={tile.id}
                type="button"
                data-keep-radius="true"
                onClick={() => handleTileClick(tile)}
                onMouseEnter={() => setHoveredTile(tile)}
                onMouseLeave={() => setHoveredTile(null)}
                initial={{ opacity: 0, y: 42, scale: 0.65, rotate: 0 }}
                animate={{
                  opacity: 1,
                  y: tile.yOffset,
                  scale: 1,
                  rotate: tile.rotate,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.18 + idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  left: `calc(50% + ${tile.xPercent}%)`,
                  x: "-50%",
                }}
                className="absolute top-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
                aria-label={`${tile.label} — ${tile.sublabel}`}
              >
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: tile.floatDuration,
                    delay: tile.floatDelay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{
                    scale: 1.2,
                    rotate: 0,
                    y: -12,
                    transition: { type: "spring", stiffness: 360, damping: 18 },
                  }}
                  whileTap={{ scale: 0.96 }}
                  className="relative"
                >
                  {/* Accent glow ring on hover */}
                  <div
                    className="absolute -inset-1.5 rounded-[20px] blur-lg transition-opacity duration-300 pointer-events-none"
                    style={{
                      backgroundColor: tile.accent,
                      opacity: isHovered ? 0.45 : 0,
                    }}
                  />
                  <div
                    className="relative w-9 h-9 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl overflow-hidden flex items-center justify-center border border-black/10 dark:border-white/20 shadow-[0_14px_28px_rgba(0,0,0,0.16)] dark:shadow-[0_18px_36px_rgba(0,0,0,0.6)] ring-1 ring-white/40 dark:ring-white/10 [&>svg]:scale-[0.76] sm:[&>svg]:scale-100"
                    style={{ background: tile.bg }}
                  >
                    {tile.icon}
                  </div>
                </motion.div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Photorealistic Stippled Open-Head Sculpture */}
        <motion.div
          style={{ scale: headScale }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto w-[260px] sm:w-[440px] md:w-[500px] -mt-6 sm:-mt-14 md:-mt-16"
        >
          <RealHeadSculpture />
        </motion.div>
      </motion.div>
    </div>
  );
}
