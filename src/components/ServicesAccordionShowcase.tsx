import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export interface AccordionServiceItem {
  slug: string;
  title: string;
  desc: string;
  badge: string;
  features: string[];
  metric: { value: string; label: string };
  image?: string;
}

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=85&w=900", // Web / Code
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=85&w=900", // Custom Software
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=85&w=900", // Mobile App
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=85&w=900", // Cloud & DevOps
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=85&w=900", // Workflow
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=85&w=900", // AI & CV
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=85&w=900", // ERP / CRM
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=85&w=900", // UI/UX
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=85&w=900", // Backend/Security
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=85&w=900", // Data
];

const CARD_PALETTES = [
  { bg: "#2b26a8", accent: "#c7f242", sub: "rgba(255,255,255,0.78)" }, // Cobalt Indigo
  { bg: "#f95d16", accent: "#ffffff", sub: "rgba(255,255,255,0.85)" }, // Electric Orange
  { bg: "#059669", accent: "#fef08a", sub: "rgba(255,255,255,0.82)" }, // Emerald Green
  { bg: "#111827", accent: "#34d399", sub: "rgba(255,255,255,0.76)" }, // Deep Slate
  { bg: "#6d28d9", accent: "#fde68a", sub: "rgba(255,255,255,0.82)" }, // Royal Violet
  { bg: "#e11d48", accent: "#ffffff", sub: "rgba(255,255,255,0.84)" }, // Crimson Coral
  { bg: "#0f766e", accent: "#a7f3d0", sub: "rgba(255,255,255,0.82)" }, // Deep Teal
  { bg: "#1d4ed8", accent: "#bfdbfe", sub: "rgba(255,255,255,0.82)" }, // Electric Blue
  { bg: "#d97706", accent: "#ffffff", sub: "rgba(255,255,255,0.86)" }, // Warm Amber
  { bg: "#0b221c", accent: "#10b981", sub: "rgba(255,255,255,0.78)" }, // Obsidian Emerald
];

function getServiceImage(title: string, idx: number): string {
  const t = title.toLowerCase();
  if (t.includes("web")) return DEFAULT_IMAGES[0];
  if (t.includes("ui/ux") || t.includes("design")) return DEFAULT_IMAGES[7];
  if (t.includes("crm") || t.includes("erp")) return DEFAULT_IMAGES[6];
  if (t.includes("workflow") || t.includes("automation")) return DEFAULT_IMAGES[4];
  if (t.includes("backend") || t.includes("database") || t.includes("security") || t.includes("qa")) return DEFAULT_IMAGES[8];
  if (t.includes("cloud") || t.includes("devops")) return DEFAULT_IMAGES[3];
  if (t.includes("ai") || t.includes("vision") || t.includes("machine")) return DEFAULT_IMAGES[5];
  if (t.includes("mobile")) return DEFAULT_IMAGES[2];
  if (t.includes("custom") || t.includes("software")) return DEFAULT_IMAGES[1];
  return DEFAULT_IMAGES[idx % DEFAULT_IMAGES.length];
}

export default function ServicesAccordionShowcase({
  services,
}: {
  services: AccordionServiceItem[];
}) {
  const items = services.slice(0, 10);

  return (
    <section
      id="services-breakdown-stack"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1220px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-4 border border-primary/25">
              {"<Services/>"}
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              What We <span className="text-primary italic">Offer</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            Scroll through our {items.length} specialized engineering capabilities — crafted to ship fast, scale safely, and deliver measurable outcomes.
          </p>
        </motion.div>

        {/* Sticky Stacking Color-Blocked Editorial Cards */}
        <div className="relative space-y-6 sm:space-y-8 pb-8">
          {items.map((srv, idx) => {
            const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
            const num = String(idx + 1).padStart(2, "0");
            const img = srv.image || getServiceImage(srv.title, idx);
            const img2 = DEFAULT_IMAGES[(idx + 3) % DEFAULT_IMAGES.length];
            const topOffset = 88 + Math.min(idx, 6) * 14;

            return (
              <motion.article
                key={srv.title}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  backgroundColor: palette.bg,
                  top: `${topOffset}px`,
                  zIndex: 10 + idx,
                }}
                className="lg:sticky w-full rounded-[22px] sm:rounded-[26px] p-6 sm:p-9 lg:p-11 text-white shadow-[0_24px_60px_rgba(0,0,0,0.32)] border border-white/15 overflow-hidden"
              >
                {/* Top subtle decorative highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl"
                />

                {/* Header Row: Bold Title + (0X) Index */}
                <div className="relative z-10 flex items-start justify-between gap-6 mb-5 sm:mb-7">
                  <div className="max-w-3xl">
                    <span
                      style={{ color: palette.accent }}
                      className="text-[11px] font-bold uppercase tracking-[0.2em] block mb-2.5"
                    >
                      {srv.badge}
                    </span>
                    <h3 className="text-2xl sm:text-4xl lg:text-[46px] font-black leading-[1.06] tracking-tight text-white">
                      {srv.title}
                    </h3>
                  </div>
                  <span
                    className="text-lg sm:text-2xl font-bold tabular-nums shrink-0 opacity-75"
                  >
                    ({num})
                  </span>
                </div>

                {/* Middle Narrative */}
                <p
                  style={{ color: palette.sub }}
                  className="relative z-10 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mb-7 sm:mb-9"
                >
                  {srv.desc}
                </p>

                {/* Bottom Grid: Metric & Deliverables + Rounded Visual Preview Tiles + CTA */}
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-6 border-t border-white/15">
                  {/* Left: Features + Metric */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {srv.features.slice(0, 3).map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 bg-white/12 border border-white/15 text-white backdrop-blur-sm"
                        >
                          <Check size={12} style={{ color: palette.accent }} />
                          {feat}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-baseline gap-2.5 pt-1">
                      <span
                        style={{ color: palette.accent }}
                        className="text-2xl sm:text-3xl font-black leading-none"
                      >
                        {srv.metric.value}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/75">
                        {srv.metric.label}
                      </span>
                    </div>
                  </div>

                  {/* Right: Dual Visual Preview Tiles + Crisp Explore Pill Button */}
                  <div className="lg:col-span-7 flex flex-col sm:flex-row items-stretch sm:items-end justify-end gap-3.5">
                    <div className="grid grid-cols-2 gap-3 flex-1 max-w-md">
                      <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/20 bg-black/20 shadow-lg">
                        <img
                          src={img}
                          alt={srv.title}
                          loading="lazy"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/20 bg-black/20 shadow-lg">
                        <img
                          src={img2}
                          alt={`${srv.title} preview`}
                          loading="lazy"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    <Link
                      href={`/services/${srv.slug}`}
                      data-keep-radius="true"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-slate-950 font-bold text-xs uppercase tracking-[0.12em] shadow-xl hover:scale-105 transition-transform shrink-0 whitespace-nowrap"
                    >
                      <span>Explore Service</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
