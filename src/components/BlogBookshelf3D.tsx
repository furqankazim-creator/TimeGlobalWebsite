import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, BookOpen, Sparkles } from "lucide-react";

export interface BookSpec {
  w: number;
  h: number;
  color: string;
  accent: string;
  label: string;
  tilt?: number;
  stripe?: "top" | "center" | "dual" | "none";
}

// Dense, rich, edge-to-edge color palette matching a real curated library shelf
const BASE_BOOKS: Omit<BookSpec, "tilt">[] = [
  { w: 14, h: 78, color: "#9b1c1c", accent: "#fde68a", label: "System Design", stripe: "dual" },
  { w: 11, h: 66, color: "#1e3a5f", accent: "#93c5fd", label: "AI Agents", stripe: "top" },
  { w: 16, h: 82, color: "#d97706", accent: "#fffbeb", label: "LLM Ops", stripe: "center" },
  { w: 11, h: 68, color: "#1f2937", accent: "#e5e7eb", label: "Clean Code", stripe: "top" },
  { w: 14, h: 76, color: "#065f46", accent: "#a7f3d0", label: "TypeScript", stripe: "dual" },
  { w: 12, h: 70, color: "#7f1d1d", accent: "#fca5a5", label: "Rust Intro", stripe: "center" },
  { w: 15, h: 79, color: "#e8e2d5", accent: "#1e293b", label: "UX Patterns", stripe: "top" },
  { w: 11, h: 65, color: "#312e81", accent: "#c7d2fe", label: "GraphQL", stripe: "dual" },
  { w: 14, h: 74, color: "#b45309", accent: "#fef3c7", label: "Cloud Native", stripe: "center" },
  { w: 12, h: 63, color: "#0f766e", accent: "#ccfbf1", label: "DevOps", stripe: "top" },
  { w: 13, h: 72, color: "#4b5563", accent: "#f3f4f6", label: "Git Mastery", stripe: "dual" },
  { w: 15, h: 80, color: "#be123c", accent: "#ffe4e6", label: "Product AI", stripe: "dual" },
  { w: 11, h: 67, color: "#eab308", accent: "#1c1917", label: "JS Guide", stripe: "top" },
  { w: 13, h: 75, color: "#1d4ed8", accent: "#dbeafe", label: "React 19", stripe: "center" },
  { w: 14, h: 71, color: "#f3efe6", accent: "#334155", label: "Design Systems", stripe: "top" },
  { w: 12, h: 66, color: "#7c2d12", accent: "#fed7aa", label: "SQL Tuning", stripe: "dual" },
  { w: 14, h: 77, color: "#111827", accent: "#10b981", label: "Security", stripe: "center" },
  { w: 13, h: 69, color: "#c2410c", accent: "#ffedd5", label: "SaaS Scale", stripe: "top" },
  { w: 12, h: 73, color: "#4338ca", accent: "#e0e7ff", label: "CI/CD", stripe: "dual" },
  { w: 15, h: 78, color: "#15803d", accent: "#dcfce7", label: "Node.js", stripe: "center" },
  { w: 11, h: 64, color: "#dc2626", accent: "#fef2f2", label: "Prompt Eng.", stripe: "top" },
  { w: 14, h: 75, color: "#581c87", accent: "#f3e8ff", label: "Vector DB", stripe: "dual" },
];

function buildRow(seed: number, count: number, tiltProfile: "upright" | "mixed" | "leaning"): BookSpec[] {
  const row: BookSpec[] = [];
  for (let i = 0; i < count; i++) {
    const base = BASE_BOOKS[(i * 3 + seed * 5) % BASE_BOOKS.length];
    let tilt = 0;
    if (tiltProfile === "mixed") {
      if (i === count - 2) tilt = -5;
      if (i === count - 1) tilt = -8;
      if (i === 4) tilt = 3;
    } else if (tiltProfile === "leaning") {
      if (i < 3) tilt = 8 - i * 2;
      else if (i > count - 4) tilt = -(i - (count - 4)) * 4;
      else tilt = (i % 3 === 0 ? -3 : i % 3 === 1 ? 2 : 0);
    }
    row.push({ ...base, tilt });
  }
  return row;
}

const LEFT_SHELVES: BookSpec[][] = [
  buildRow(0, 18, "upright"),
  buildRow(2, 18, "upright"),
  buildRow(4, 17, "mixed"),
  buildRow(6, 17, "leaning"),
  buildRow(8, 17, "leaning"),
];

const RIGHT_SHELVES: BookSpec[][] = [
  buildRow(1, 18, "upright"),
  buildRow(3, 18, "upright"),
  buildRow(5, 17, "mixed"),
  buildRow(7, 17, "leaning"),
  buildRow(9, 17, "leaning"),
];

/** True if a hex color is bright enough that dark ink is needed for crisp readability. */
function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 155;
}

/** Interactive 3D Hardcover Book Opening Modal — rendered via Portal at z-[9999] */
export function OpenBook3DModal({
  book,
  onClose,
  onExplore,
}: {
  book: BookSpec | null;
  onClose: () => void;
  onExplore: (topic: string) => void;
}) {
  useEffect(() => {
    if (!book) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [book, onClose]);

  if (typeof document === "undefined") return null;

  const lightCover = book ? isLightHex(book.color) : false;

  return createPortal(
    <AnimatePresence>
      {book && (
        <motion.div
          key="book-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            key="book-3d-stage"
            initial={{ opacity: 0, scale: 0.68, rotateX: 16, y: 48 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.78, rotateX: -10, y: 30 }}
            transition={{ type: "spring", stiffness: 250, damping: 23 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[660px] [perspective:1600px]"
          >
            {/* Floating Close Button */}
            <button
              type="button"
              data-keep-radius="true"
              onClick={onClose}
              aria-label="Close book"
              className="absolute -top-3.5 -right-3.5 z-50 w-10 h-10 rounded-full bg-card border border-border text-foreground flex items-center justify-center shadow-xl hover:border-primary hover:text-primary transition cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Outer Hardcover Leather Frame */}
            <div
              className="relative p-2 sm:p-2.5 shadow-[0_38px_80px_rgba(0,0,0,0.65)]"
              style={{
                backgroundColor: book.color,
                transformStyle: "preserve-3d",
                boxShadow:
                  "0 38px 80px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 6px rgba(0,0,0,0.35)",
              }}
            >
              {/* Open Two-Page Spread */}
              <div
                className="relative grid grid-cols-1 sm:grid-cols-2 overflow-hidden"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Left Hardcover Inside / Title Spread swinging open in 3D */}
                <motion.div
                  initial={{ rotateY: 160 }}
                  animate={{ rotateY: 0 }}
                  transition={{ duration: 0.78, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformOrigin: "right center",
                    backgroundColor: book.color,
                    backfaceVisibility: "visible",
                  }}
                  className={`relative p-7 sm:p-9 flex flex-col justify-between min-h-[300px] sm:min-h-[340px] overflow-hidden ${
                    lightCover ? "text-slate-900" : "text-white"
                  }`}
                >
                  {/* Realistic cover sheen + central spine crease shadow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${
                      lightCover
                        ? "from-white/30 via-transparent to-black/15"
                        : "from-white/18 via-transparent to-black/38"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/35 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-3 border ${
                      lightCover ? "border-slate-900/15" : "border-white/15"
                    }`}
                  />

                  <div className="relative z-10 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] opacity-80">
                    <BookOpen size={13} />
                    <span>Time Global Press</span>
                  </div>

                  <div className="relative z-10 my-6">
                    <div
                      className="w-12 h-1 mb-4 opacity-90"
                      style={{ backgroundColor: book.accent }}
                    />
                    <h3 className="font-display text-3xl sm:text-4xl font-bold leading-[1.08] tracking-tight">
                      {book.label}
                    </h3>
                    <p className="text-xs sm:text-[13px] mt-3 opacity-80 leading-relaxed">
                      Curated engineering guides, AI playbooks &amp; battle-tested production notes.
                    </p>
                  </div>

                  <div
                    className={`relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-70 pt-3 border-t ${
                      lightCover ? "border-slate-900/15" : "border-white/15"
                    }`}
                  >
                    <span>2026 Edition</span>
                    <span>Journal Vol. IV</span>
                  </div>
                </motion.div>

                {/* Right Cream Paper Page with realistic page-stack edge */}
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.18 }}
                  className="relative bg-[#fbf8f1] text-slate-900 p-7 sm:p-9 flex flex-col justify-between min-h-[300px] sm:min-h-[340px]"
                  style={{
                    boxShadow:
                      "inset 18px 0 28px -14px rgba(0,0,0,0.28), inset -4px 0 0 #e6dfd0, inset -7px 0 0 #f4efe4, inset -10px 0 0 #ddd5c3",
                  }}
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-amber-700 font-semibold mb-3">
                      <Sparkles size={11} />
                      <span>Chapter Preview</span>
                    </div>
                    <h4 className="font-display text-2xl font-bold text-slate-900 mb-3 leading-tight">
                      Inside {book.label}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-5">
                      Dive into practical frameworks, architecture breakdowns, and real-world engineering lessons covering <strong className="text-slate-900">{book.label}</strong>.
                    </p>

                    {/* Clean faux-editorial paragraph lines */}
                    <div className="space-y-2 border-t border-slate-200 pt-4">
                      <div className="flex items-center gap-2 text-[11px] font-medium text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span>Actionable production patterns</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-medium text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span>Benchmarks &amp; real client takeaways</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-medium text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span>Written by Time Global engineers</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onExplore(book.label);
                      onClose();
                    }}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 text-white text-xs font-semibold tracking-wide hover:bg-emerald-600 transition-colors cursor-pointer"
                  >
                    <span>Explore {book.label} Articles</span>
                    <ArrowRight size={14} />
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

interface BlogBookshelf3DProps {
  side: "left" | "right";
  onSelectTopic?: (topic: string) => void;
}

export default function BlogBookshelf3D({ side, onSelectTopic }: BlogBookshelf3DProps) {
  const [selectedBook, setSelectedBook] = useState<BookSpec | null>(null);
  const shelves = side === "left" ? LEFT_SHELVES : RIGHT_SHELVES;
  const isLeft = side === "left";

  return (
    <>
      {/* Slow cinematic choreography: wait for books to load, glide close while scaling up, pause, then return home */}
      <motion.div
        initial={{ opacity: 0.92, x: 0, scale: 1 }}
        animate={{
          opacity: [0.92, 1, 1, 1],
          x: isLeft ? [0, 220, 220, 0] : [0, -220, -220, 0],
          scale: [1, 1.14, 1.14, 1],
        }}
        transition={{
          delay: 0.75,
          duration: 4.2,
          times: [0, 0.42, 0.62, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          transformOrigin: isLeft ? "left center" : "right center",
        }}
        className={`relative flex flex-col justify-between gap-6 h-full w-full py-3 [perspective:1200px] ${
          isLeft ? "pr-1" : "pl-1"
        }`}
      >
        {/* Real 3D Vertical Wall-Mounted Tracks behind the shelves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[18%] w-[5px] bg-gradient-to-r from-[#d1d5db] via-[#f3f4f6] to-[#9ca3af] dark:from-[#1f222e] dark:via-[#2f3344] dark:to-[#13151d] opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-[18%] w-[5px] bg-gradient-to-r from-[#d1d5db] via-[#f3f4f6] to-[#9ca3af] dark:from-[#1f222e] dark:via-[#2f3344] dark:to-[#13151d] opacity-75"
        />

        {shelves.map((row, rowIdx) => (
          <div
            key={rowIdx}
            className="relative w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Subtle recessed wall shadow cast by books onto the wall behind them */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[14px] h-[54px] bg-gradient-to-t from-black/15 via-black/5 to-transparent dark:from-black/45 dark:via-black/15"
            />

            {/* Edge-to-edge dense row of 3D hardcover books */}
            <div
              className="relative z-10 flex items-end justify-between w-full px-1 overflow-visible"
              style={{ transformStyle: "preserve-3d" }}
            >
              {row.map((book, bIdx) => (
                <motion.button
                  key={`${rowIdx}-${bIdx}`}
                  type="button"
                  data-keep-radius="true"
                  onClick={() => setSelectedBook(book)}
                  initial={{ opacity: 0, y: -8, rotate: book.tilt ?? 0 }}
                  animate={{ opacity: 1, y: 0, rotate: book.tilt ?? 0 }}
                  transition={{
                    duration: 0.28,
                    delay: rowIdx * 0.03 + bIdx * 0.008,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -14,
                    z: 36,
                    rotate: 0,
                    rotateX: -7,
                    scale: 1.12,
                    zIndex: 40,
                    transition: { type: "spring", stiffness: 360, damping: 18 },
                  }}
                  whileTap={{ scale: 0.94, rotateY: -22 }}
                  title={`Open "${book.label}"`}
                  aria-label={`Open ${book.label}`}
                  style={{
                    width: `${book.w}px`,
                    height: `${book.h}px`,
                    backgroundColor: book.color,
                    transformOrigin: "bottom center",
                    transformStyle: "preserve-3d",
                    boxShadow:
                      "inset -3px 0 6px rgba(0,0,0,0.32), inset 2px 0 3px rgba(255,255,255,0.22), 2px 5px 10px rgba(0,0,0,0.26)",
                  }}
                  className="group relative shrink-0 cursor-pointer border-t border-white/25 rounded-[1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {/* 3D Cream Paper Page Top Edge */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[4px] inset-x-[1px] h-[4px] bg-gradient-to-b from-[#f6f1e7] to-[#d9d0be] rounded-t-[1px] opacity-95"
                    style={{ transform: "rotateX(55deg)", transformOrigin: "bottom" }}
                  />

                  {/* Foil spine stripes */}
                  {book.stripe === "top" && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2 inset-x-0 h-[4px] opacity-80"
                      style={{ backgroundColor: book.accent }}
                    />
                  )}
                  {book.stripe === "center" && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 -translate-y-1/2 inset-x-0 h-[11px] opacity-25"
                      style={{ backgroundColor: book.accent }}
                    />
                  )}
                  {book.stripe === "dual" && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2 inset-x-0 h-[2.5px] opacity-80"
                        style={{ backgroundColor: book.accent }}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-2.5 inset-x-0 h-[2.5px] opacity-80"
                        style={{ backgroundColor: book.accent }}
                      />
                    </>
                  )}

                  {/* Real vertical embossed book title right on the spine */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-3 left-1/2 -translate-x-1/2 flex items-center justify-center text-[6px] font-bold uppercase tracking-[0.06em] whitespace-nowrap overflow-hidden text-ellipsis opacity-85"
                    style={{
                      color: book.accent,
                      writingMode: "vertical-rl",
                      textOrientation: "mixed",
                      transform: "translateX(-50%) rotate(180deg)",
                    }}
                  >
                    {book.label}
                  </span>

                  {/* Subtle cloth headband stitching top & bottom */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[1px] inset-x-[1px] h-[1.5px] bg-white/30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[1px] inset-x-[1px] h-[1.5px] bg-black/35"
                  />

                  {/* Spine highlight sheen */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-[2px] w-[2px] bg-white/15"
                  />

                  {/* Hover tooltip label */}
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 bg-foreground text-background text-[10px] font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-40">
                    {book.label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Real 3D Beveled Architectural Shelf Deck (Top plane + thick front fascia + cast shadow + brackets) */}
            <div className="relative z-0 -mt-[1px]">
              {/* Receding top deck surface */}
              <div
                aria-hidden="true"
                className="h-[6px] w-full bg-gradient-to-b from-[#d8dce3] to-[#f4f5f7] dark:from-[#1d202b] dark:to-[#2f3344]"
                style={{ transform: "perspective(200px) rotateX(28deg)", transformOrigin: "bottom" }}
              />
              {/* Thick 3D front shelf fascia */}
              <div className="h-[11px] w-full bg-gradient-to-b from-white via-[#ebedf1] to-[#cfd4dc] dark:from-[#363a4d] dark:via-[#262938] dark:to-[#161822] border-y border-black/15 dark:border-white/12 shadow-[0_8px_18px_rgba(0,0,0,0.2)] dark:shadow-[0_10px_22px_rgba(0,0,0,0.65)]" />
              {/* Heavy-duty triangular wall brackets anchored to tracks */}
              <div className="flex justify-between px-[16.5%]">
                <div
                  className="w-[10px] h-[14px] bg-gradient-to-b from-[#cbd5e1] to-[#64748b] dark:from-[#475569] dark:to-[#1e293b] shadow-sm"
                  style={{ clipPath: "polygon(0 0, 100% 0, 62% 100%, 38% 100%)" }}
                />
                <div
                  className="w-[10px] h-[14px] bg-gradient-to-b from-[#cbd5e1] to-[#64748b] dark:from-[#475569] dark:to-[#1e293b] shadow-sm"
                  style={{ clipPath: "polygon(0 0, 100% 0, 62% 100%, 38% 100%)" }}
                />
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Interactive 3D Open-Book Preview Modal */}
      <OpenBook3DModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
        onExplore={(topic) => onSelectTopic?.(topic)}
      />
    </>
  );
}
