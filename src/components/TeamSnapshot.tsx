import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { Link } from "wouter";
import { useTeam, type CmsTeamMember } from "@/lib/cms";
import { API_BASE } from "@/lib/api-base";

interface TeamCardData {
  name: string;
  role: string;
  bio: string;
  skills: string[];
  photo?: string;
  backdrop: string;
  accent: string;
  tilt: number;
  cordHeight: number;
}

const DEFAULT_BACKDROPS = [
  "linear-gradient(160deg, #f5d0fe 0%, #c084fc 55%, #e9d5ff 100%)",
  "linear-gradient(160deg, #e2e8f0 0%, #cbd5e1 55%, #f1f5f9 100%)",
  "linear-gradient(160deg, #fef08a 0%, #f59e0b 55%, #fde68a 100%)",
  "linear-gradient(160deg, #e0e7ff 0%, #c4b5fd 55%, #f5f3ff 100%)",
];

const DEFAULT_ACCENTS = ["#a855f7", "#475569", "#d97706", "#6366f1"];
const DEFAULT_TILTS = [-2.8, 2.2, -1.6, 2.8];
const DEFAULT_CORDS = [30, 56, 36, 48];

const DEFAULT_TEAM: TeamCardData[] = [
  {
    name: "Furqan Kazim",
    role: "Founder & Principal Architect",
    bio: "Leads system architecture, enterprise delivery, and technical strategy across 120+ shipped platforms since 2013.",
    skills: ["Architecture", "AI Systems", "Cloud"],
    backdrop: DEFAULT_BACKDROPS[0],
    accent: DEFAULT_ACCENTS[0],
    tilt: DEFAULT_TILTS[0],
    cordHeight: DEFAULT_CORDS[0],
  },
  {
    name: "Engineering Lead",
    role: "Full-Stack & API Engineering",
    bio: "Oversees scalable React, Node.js, and database engineering with strict code reviews and sub-second latency standards.",
    skills: ["React / Next.js", "Node.js", "PostgreSQL"],
    backdrop: DEFAULT_BACKDROPS[1],
    accent: DEFAULT_ACCENTS[1],
    tilt: DEFAULT_TILTS[1],
    cordHeight: DEFAULT_CORDS[1],
  },
  {
    name: "AI Solutions Lead",
    role: "LLM Agents & Automation",
    bio: "Designs production RAG pipelines, autonomous workflow agents, and custom AI integrations that save real team hours.",
    skills: ["LLM Ops", "Python", "Automation"],
    backdrop: DEFAULT_BACKDROPS[2],
    accent: DEFAULT_ACCENTS[2],
    tilt: DEFAULT_TILTS[2],
    cordHeight: DEFAULT_CORDS[2],
  },
  {
    name: "Product Design Lead",
    role: "UI/UX & Design Systems",
    bio: "Crafts clean, high-converting web and mobile experiences focused on clarity, trust, and seamless interactions.",
    skills: ["Figma", "Design Systems", "Prototyping"],
    backdrop: DEFAULT_BACKDROPS[3],
    accent: DEFAULT_ACCENTS[3],
    tilt: DEFAULT_TILTS[3],
    cordHeight: DEFAULT_CORDS[3],
  },
];

function resolvePhoto(raw?: string): string | undefined {
  if (!raw || typeof raw !== "string") return undefined;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.startsWith("/uploads/")) return `${API_BASE}${raw}`;
  return raw;
}

function toCardData(m: CmsTeamMember, i: number): TeamCardData {
  const anyM = m as unknown as Record<string, unknown>;
  const rawPhoto =
    (typeof anyM.photo === "string" && anyM.photo) ||
    (typeof anyM.avatar === "string" && anyM.avatar) ||
    (typeof anyM.image === "string" && anyM.image) ||
    undefined;
  const rawBio =
    (typeof anyM.bio === "string" && anyM.bio) ||
    "Key member of Time Global Tech delivering resilient, production-ready digital products for clients worldwide.";

  return {
    name: m.name,
    role: m.role,
    bio: rawBio,
    skills: ["Engineering", "Delivery", "Quality"],
    photo: resolvePhoto(rawPhoto),
    backdrop: DEFAULT_BACKDROPS[i % DEFAULT_BACKDROPS.length],
    accent: DEFAULT_ACCENTS[i % DEFAULT_ACCENTS.length],
    tilt: DEFAULT_TILTS[i % DEFAULT_TILTS.length],
    cordHeight: DEFAULT_CORDS[i % DEFAULT_CORDS.length],
  };
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

function HangingBadge({
  member,
  index,
}: {
  member: TeamCardData;
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "top center" }}
      className="w-full flex flex-col items-center relative"
    >
      {/* Vertical Cord + Metallic Clip Loop (Desktop hangs straight from wire) */}
      <div className="hidden lg:flex flex-col items-center pointer-events-none select-none">
        {/* Top crimp dot on wire */}
        <span className="w-2.5 h-2.5 rounded-full bg-zinc-400 dark:bg-zinc-500 border border-white/60 shadow-sm -mt-1.5" />
        {/* Hanging cord */}
        <span
          className="w-[1.5px] bg-zinc-400/80 dark:bg-zinc-500/80"
          style={{ height: `${member.cordHeight}px` }}
        />
        {/* Clip ring */}
        <span className="w-5 h-3.5 rounded-t-full border-[2px] border-zinc-400 dark:border-zinc-500 border-b-0 -mb-1" />
      </div>

      {/* Gentle Pendulum Sway Wrapper */}
      <motion.div
        animate={{
          rotate: flipped ? 0 : [member.tilt, member.tilt * -0.55, member.tilt],
        }}
        transition={{
          rotate: {
            duration: 5.2 + index * 0.6,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        whileHover={{
          rotate: 0,
          y: -8,
          transition: { type: "spring", stiffness: 260, damping: 20 },
        }}
        style={{ transformOrigin: "top center" }}
        className="w-full max-w-[330px] [perspective:1200px]"
      >
        {/* 3D Flip Container (div role="button" avoids global button overflow:hidden breaking preserve-3d) */}
        <motion.div
          role="button"
          tabIndex={0}
          onClick={() => setFlipped((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((v) => !v);
            }
          }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          aria-label={`Flip ${member.name} profile badge`}
          className="group relative w-full text-left cursor-pointer focus:outline-none rounded-[24px]"
        >
          {/* ── FRONT OF BADGE ── */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="relative w-full h-[415px] flex flex-col justify-between rounded-[24px] bg-white dark:bg-card text-slate-900 dark:text-foreground border border-black/8 dark:border-white/15 p-4 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.18)] dark:shadow-[0_24px_54px_-12px_rgba(0,0,0,0.58)] overflow-hidden"
          >
            <div>
              {/* Lanyard slot hole */}
              <div className="mx-auto w-10 h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 border border-black/10 dark:border-white/10 mb-2.5" />

              {/* Card Header micro-bar */}
              <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.16em] text-slate-400 dark:text-muted-foreground px-0.5 mb-2.5">
                <span>People · Studio</span>
                <span>#0{index + 1}</span>
              </div>

              {/* Pastel Portrait Frame with Holographic Shimmer on Hover */}
              <div
                className="relative aspect-[1/0.94] w-full rounded-[16px] overflow-hidden flex items-center justify-center mb-4"
                style={{ background: member.backdrop }}
              >
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-900/85">
                    <div className="w-[84px] h-[84px] rounded-full bg-white/85 backdrop-blur-sm border border-white shadow-lg flex items-center justify-center font-display text-2xl font-bold tracking-tight">
                      {getInitials(member.name)}
                    </div>
                  </div>
                )}

                {/* Holographic diagonal shimmer sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg]"
                />
              </div>
            </div>

            {/* Name & Role */}
            <div className="px-1">
              <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-foreground leading-tight truncate">
                {member.name}
              </h3>
              <p className="font-sans text-xs text-slate-500 dark:text-muted-foreground mt-0.5 truncate">
                {member.role}
              </p>

              {/* Footer Action Row matching reference */}
              <div className="flex items-center justify-between pt-3.5 mt-3.5 border-t border-slate-100 dark:border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 dark:text-muted-foreground group-hover:text-primary transition-colors">
                  View Profile
                </span>
                <span className="w-8 h-8 rounded-full bg-slate-900 dark:bg-primary text-white dark:text-primary-foreground flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </div>

          {/* ── BACK OF BADGE (Shown cleanly on Click/Tap Flip) ── */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 rounded-[24px] bg-slate-950 text-white border border-white/15 p-5 flex flex-col justify-between overflow-hidden shadow-[0_22px_50px_-14px_rgba(0,0,0,0.45)]"
          >
            <div>
              <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-[0.18em] text-white/55 pb-3 border-b border-white/10 mb-4">
                <span>Time Global · #0{index + 1}</span>
                <RotateCw size={12} className="text-emerald-400" />
              </div>

              <h3 className="font-display text-xl font-bold leading-tight mb-1 truncate">
                {member.name}
              </h3>
              <p className="text-xs text-emerald-400 font-medium mb-3.5 truncate">
                {member.role}
              </p>
              <p className="font-sans text-xs text-white/75 leading-relaxed line-clamp-5 mb-4">
                {member.bio}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {member.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono text-white/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
              <span className="text-[9px] font-mono uppercase tracking-[0.14em] text-white/55 whitespace-nowrap">
                Tap to flip back
              </span>
              <Link
                href="/contact"
                data-keep-radius="true"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-bold hover:bg-emerald-400 transition shrink-0"
              >
                <span>Talk</span>
                <ArrowUpRight size={11} />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function TeamSnapshot() {
  const { data: cms, isFallback } = useTeam();
  const members: TeamCardData[] =
    !isFallback && cms.length > 0
      ? cms.slice(0, 4).map(toCardData)
      : DEFAULT_TEAM;

  return (
    <section className="py-20 sm:py-28 px-6 bg-background text-foreground relative overflow-hidden border-t border-border/50">
      <div className="max-w-[1380px] mx-auto relative z-10">
        {/* Top Split Header matching reference */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Our Team · The People</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] leading-[1.03] text-foreground">
              Meet the people
              <br />
              <span className="text-primary/80 dark:text-primary/90 font-medium">
                behind the work.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="max-w-xs md:text-right"
          >
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3">
              Different minds, shared curiosity. A dedicated engineering team building thoughtful software together.
            </p>
            <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>0{members.length} People, One Team</span>
            </div>
          </motion.div>
        </div>

        {/* Curved Horizontal Hanging Wire (Desktop) */}
        <div className="relative">
          <svg
            viewBox="0 0 1200 38"
            className="hidden lg:block w-full h-[38px] overflow-visible pointer-events-none select-none -mb-3"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 40 6 Q 600 36 1160 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              className="text-zinc-400/70 dark:text-zinc-500/70"
            />
          </svg>

          {/* 4 Hanging 3D Lanyard Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-start justify-items-stretch relative z-10">
            {members.map((member, idx) => (
              <HangingBadge key={`${member.name}-${idx}`} member={member} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
