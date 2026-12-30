import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";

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
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=85&w=900", // 0: Web / Code
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=85&w=900", // 1: Custom Software
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=85&w=900", // 2: Mobile App
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=85&w=900", // 3: Cloud & DevOps
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=85&w=900", // 4: Workflow
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=85&w=900", // 5: AI & CV
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=85&w=900", // 6: ERP / CRM
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=85&w=900", // 7: UI/UX
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=85&w=900", // 8: Backend/Security
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=85&w=900", // 9: Data
];

// Cohesive Time Global brand palette (deep slate, emerald, forest teal, obsidian jade)
const CARD_PALETTES = [
  { bg: "linear-gradient(135deg, #0b1615 0%, #0d2b24 100%)", accent: "#10b981", border: "rgba(16,185,129,0.32)" },
  { bg: "linear-gradient(135deg, #0f172a 0%, #132c33 100%)", accent: "#34d399", border: "rgba(52,211,153,0.30)" },
  { bg: "linear-gradient(135deg, #052e23 0%, #064e3b 100%)", accent: "#6ee7b7", border: "rgba(110,231,183,0.35)" },
  { bg: "linear-gradient(135deg, #0e131f 0%, #172336 100%)", accent: "#2dd4bf", border: "rgba(45,212,191,0.30)" },
  { bg: "linear-gradient(135deg, #0a1f1c 0%, #113a31 100%)", accent: "#10b981", border: "rgba(16,185,129,0.34)" },
  { bg: "linear-gradient(135deg, #0c1220 0%, #12262e 100%)", accent: "#34d399", border: "rgba(52,211,153,0.30)" },
  { bg: "linear-gradient(135deg, #072920 0%, #0d4335 100%)", accent: "#6ee7b7", border: "rgba(110,231,183,0.34)" },
  { bg: "linear-gradient(135deg, #101622 0%, #152b2a 100%)", accent: "#2dd4bf", border: "rgba(45,212,191,0.30)" },
  { bg: "linear-gradient(135deg, #0b1918 0%, #13312b 100%)", accent: "#10b981", border: "rgba(16,185,129,0.34)" },
  { bg: "linear-gradient(135deg, #090f18 0%, #0f2922 100%)", accent: "#34d399", border: "rgba(52,211,153,0.32)" },
];

type EnrichedMeta = {
  desc: string;
  badge: string;
  features: string[];
  metric: { value: string; label: string };
  img1: string;
  img2: string;
};

function getEnrichedMeta(srv: AccordionServiceItem, idx: number): EnrichedMeta {
  const t = srv.title.toLowerCase();
  const hasRealDesc = srv.desc && srv.desc.trim().includes(" ") && srv.desc.trim().length > 35;

  if (t.includes("web")) {
    return {
      desc: hasRealDesc ? srv.desc : "Scalable, SEO-ready web applications engineered with React, Next.js, Node.js, and cloud-native architecture — from crisp SaaS dashboards to high-traffic enterprise portals.",
      badge: "Web Engineering",
      features: ["React & Next.js Apps", "Cloud-Native Portals", "Sub-Second Core Web Vitals"],
      metric: { value: "4–8 wks", label: "To First Release" },
      img1: DEFAULT_IMAGES[0],
      img2: DEFAULT_IMAGES[9],
    };
  }
  if (t.includes("custom") || (t.includes("software") && !t.includes("qa"))) {
    return {
      desc: hasRealDesc ? srv.desc : "Purpose-built enterprise platforms architected around your exact workflows — eliminating manual bottlenecks, unifying disconnected tools, and built to scale reliably for years.",
      badge: "Core Engineering",
      features: ["Enterprise Architecture", "Legacy Modernization", "REST & GraphQL APIs"],
      metric: { value: "100%", label: "IP & Code Ownership" },
      img1: DEFAULT_IMAGES[1],
      img2: DEFAULT_IMAGES[0],
    };
  }
  if (t.includes("mobile")) {
    return {
      desc: hasRealDesc ? srv.desc : "Native and cross-platform mobile apps crafted with Swift, Kotlin, Flutter, and React Native — delivering smooth 60fps interfaces, offline support, and solid cloud backends.",
      badge: "Mobile Platforms",
      features: ["iOS & Android Native", "Flutter & React Native", "App Store CI/CD"],
      metric: { value: "1 Codebase", label: "iOS + Android" },
      img1: DEFAULT_IMAGES[2],
      img2: DEFAULT_IMAGES[7],
    };
  }
  if (t.includes("cloud") || t.includes("devops")) {
    return {
      desc: hasRealDesc ? srv.desc : "Resilient cloud infrastructure engineered for uptime, speed, and lower spend — AWS, GCP, and Docker/Kubernetes orchestration backed by zero-downtime CI/CD pipelines.",
      badge: "Cloud & DevOps",
      features: ["AWS / GCP Migrations", "Docker & Kubernetes", "Zero-Downtime CI/CD"],
      metric: { value: "99.9%", label: "Uptime SLA" },
      img1: DEFAULT_IMAGES[3],
      img2: DEFAULT_IMAGES[8],
    };
  }
  if (t.includes("workflow")) {
    return {
      desc: hasRealDesc ? srv.desc : "Connect your CRM, ERP, email, Slack, and billing platforms into unified automated pipelines that eliminate repetitive manual tasks and keep data synced in real time.",
      badge: "Automation",
      features: ["API & Webhook Orchestration", "Automated Approvals", "Real-Time Data Sync"],
      metric: { value: "60%", label: "Faster Operations" },
      img1: DEFAULT_IMAGES[4],
      img2: DEFAULT_IMAGES[6],
    };
  }
  if (t.includes("ai") || t.includes("vision") || t.includes("machine")) {
    return {
      desc: hasRealDesc ? srv.desc : "Production AI systems, LLM assistants, computer vision pipelines, and autonomous agents built around your proprietary data with strict security and measurable ROI.",
      badge: "AI & Vision",
      features: ["Custom LLM Agents", "Computer Vision Models", "Predictive Analytics"],
      metric: { value: "40%", label: "Workload Reduction" },
      img1: DEFAULT_IMAGES[5],
      img2: DEFAULT_IMAGES[9],
    };
  }
  if (t.includes("enterprise automation")) {
    return {
      desc: hasRealDesc ? srv.desc : "End-to-end enterprise automation covering document processing, multi-branch approvals, automated reporting, and smart exception routing across departments.",
      badge: "Enterprise AI",
      features: ["Document Intelligence", "Automated Reporting", "Cross-Team Workflows"],
      metric: { value: "3x", label: "Throughput Gain" },
      img1: DEFAULT_IMAGES[4],
      img2: DEFAULT_IMAGES[5],
    };
  }
  if (t.includes("crm") || t.includes("erp")) {
    return {
      desc: hasRealDesc ? srv.desc : "Custom ERP, CRM, and HRM systems unifying inventory, finance, sales pipelines, and teams inside one real-time operational command center built for growth.",
      badge: "Enterprise Systems",
      features: ["Custom ERP Modules", "CRM & Sales Pipelines", "Executive BI Dashboards"],
      metric: { value: "75%", label: "Less Manual Admin" },
      img1: DEFAULT_IMAGES[6],
      img2: DEFAULT_IMAGES[9],
    };
  }
  if (t.includes("ui/ux") || t.includes("design")) {
    return {
      desc: hasRealDesc ? srv.desc : "Research-backed product interfaces, interactive Figma prototypes, and scalable React design systems that maximize user adoption, accessibility, and conversion rates.",
      badge: "Product Design",
      features: ["Design Systems & Tokens", "Interactive Prototypes", "UX Audits & Research"],
      metric: { value: "2.4x", label: "Avg. Engagement Lift" },
      img1: DEFAULT_IMAGES[7],
      img2: DEFAULT_IMAGES[2],
    };
  }
  return {
    desc: hasRealDesc ? srv.desc : "High-availability backend architectures, relational and NoSQL database engineering, and OWASP security hardening designed to protect data under massive traffic.",
    badge: "Infrastructure",
    features: ["PostgreSQL & MongoDB", "OWASP Security Audits", "Microservices & Caching"],
    metric: { value: "AES-256", label: "Enterprise Security" },
    img1: DEFAULT_IMAGES[8],
    img2: DEFAULT_IMAGES[3],
  };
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
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-4 border border-primary/25">
              <Sparkles size={13} />
              <span>{"<Services/>"}</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              What We <span className="text-primary italic">Offer</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            Explore our {items.length} specialized engineering disciplines — scroll to see each capability stack into view.
          </p>
        </motion.div>

        {/* Sticky Stacking Brand-Themed Editorial Cards */}
        <div className="relative space-y-6 sm:space-y-8 pb-8">
          {items.map((srv, idx) => {
            const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
            const meta = getEnrichedMeta(srv, idx);
            const num = String(idx + 1).padStart(2, "0");
            const topOffset = 88 + Math.min(idx, 6) * 14;

            return (
              <motion.article
                key={srv.title}
                initial={{ opacity: 0, y: 36, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.12 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: palette.bg,
                  borderColor: palette.border,
                  top: `${topOffset}px`,
                  zIndex: 10 + idx,
                }}
                className="group lg:sticky w-full rounded-[22px] sm:rounded-[26px] p-6 sm:p-9 lg:p-11 text-white shadow-[0_24px_60px_rgba(0,0,0,0.34)] border overflow-hidden"
              >
                {/* Top emerald hairline accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] opacity-80"
                  style={{
                    background: `linear-gradient(90deg, ${palette.accent}, transparent 75%)`,
                  }}
                />
                {/* Subtle ambient emerald corner glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-20 blur-3xl"
                  style={{ backgroundColor: palette.accent }}
                />

                {/* Header Row: Badge + Bold Title + (0X) Index */}
                <div className="relative z-10 flex items-start justify-between gap-6 mb-4 sm:mb-6">
                  <div className="max-w-3xl">
                    <span
                      style={{ color: palette.accent, borderColor: palette.border }}
                      className="inline-flex items-center px-3 py-1 bg-white/[0.06] border text-[11px] font-bold uppercase tracking-[0.18em] mb-3.5"
                    >
                      {meta.badge}
                    </span>
                    <h3 className="text-2xl sm:text-4xl lg:text-[44px] font-black leading-[1.07] tracking-tight text-white">
                      {srv.title}
                    </h3>
                  </div>
                  <span
                    style={{ color: palette.accent }}
                    className="text-lg sm:text-2xl font-bold tabular-nums shrink-0 opacity-85"
                  >
                    ({num})
                  </span>
                </div>

                {/* Middle Narrative (guaranteed clean real copy!) */}
                <p className="relative z-10 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl text-white/80 mb-7 sm:mb-8">
                  {meta.desc}
                </p>

                {/* Bottom Grid: Features + Metric + Dual Visual Preview Tiles + Emerald CTA */}
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-6 border-t border-white/12">
                  {/* Left: Features + Metric */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {meta.features.map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 bg-white/[0.08] border border-white/12 text-white/95"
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
                        {meta.metric.value}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                        {meta.metric.label}
                      </span>
                    </div>
                  </div>

                  {/* Right: Dual Visual Preview Tiles + Brand Emerald CTA */}
                  <div className="lg:col-span-7 flex flex-col sm:flex-row items-stretch sm:items-end justify-end gap-4">
                    <div className="grid grid-cols-2 gap-3 flex-1 max-w-md">
                      <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-black/30 shadow-lg">
                        <img
                          src={srv.image || meta.img1}
                          alt={srv.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-black/30 shadow-lg">
                        <img
                          src={meta.img2}
                          alt={`${srv.title} architecture`}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    <Link
                      href={`/services/${srv.slug}`}
                      data-keep-radius="true"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-bold text-xs uppercase tracking-[0.12em] shadow-lg shadow-primary/25 hover:brightness-110 hover:scale-105 transition-all shrink-0 whitespace-nowrap"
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
