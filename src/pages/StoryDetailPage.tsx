import { useEffect, useMemo } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Target,
  Zap,
  ShieldCheck,
  Clock,
  Tag,
  Sparkles,
  Layers,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CollaborateCTA from "@/components/CollaborateCTA";
import { usePageMeta } from "@/lib/usePageMeta";
import { useStories } from "@/lib/cms";
import { API_BASE } from "@/lib/api-base";

export interface StoryRecord {
  slug: string;
  tag: string;
  title: string;
  desc: string;
  impact: string;
  challenge: string;
  solution: string;
  image: string;
  keywords: string[];
  highlights: string[];
  timeline?: string;
}

export const BUILTIN_STORIES: StoryRecord[] = [
  {
    slug: "qtt-canada-fleet-dispatch-app",
    tag: "Mobile App & Fleet Dispatch",
    title: "Quick Time Taxi (QTT Canada) — Dispatch Latency Slashed by 42%",
    desc: "A Canadian taxi fleet operator faced severe radio dispatch delays, inaccurate winter ETAs, and lost bookings. Time Global Tech engineered a unified rider and driver mobile ecosystem powered by sub-second WebSocket telemetry and geospatial dispatch algorithms, cutting latency below 120ms and lifting route efficiency by 34.8%.",
    impact: "<120ms Latency · +34.8% Route Efficiency",
    challenge:
      "Manual radio dispatch workflows caused driver confusion, inaccurate ETAs during harsh Canadian winters, delayed customer pickups, and high booking abandonment across peak rush hours.",
    solution:
      "Architected a dual mobile app ecosystem (iOS & Android for riders and drivers) backed by Node.js WebSocket telemetry, automated geospatial driver matching, live trip tracking, and digital fare reconciliation.",
    image:
      "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1400",
    timeline: "14 Weeks",
    keywords: [
      "taxi dispatch app development Canada",
      "real-time fleet management software",
      "WebSocket ride-hailing platform",
      "custom mobile app development",
      "geospatial routing system",
      "Time Global Tech case study",
    ],
    highlights: [
      "Sub-120ms live GPS driver telemetry over resilient WebSocket clusters",
      "Automated nearest-driver dispatch algorithm calibrated for peak winter traffic",
      "Unified admin dispatch console with real-time fleet heatmap and shift logs",
      "In-app booking confirmations, ETA alerts, and automated fare settlement",
    ],
  },
  {
    slug: "toyotasure-certified-inspection-engine",
    tag: "Enterprise Automotive Portal",
    title: "ToyotaSure — Nationwide 203-Point Certified Inspection Engine",
    desc: "Toyota Indus Motors needed to build nationwide buyer trust in Pakistan's certified pre-owned vehicle market. We developed a standardized 203-checkpoint technician inspection engine, tamper-evident digital certificate generation, and a real-time dealer marketplace portal deployed across dealerships nationwide.",
    impact: "203 Checkpoints · Nationwide Dealership Network",
    challenge:
      "Paper-based inspection sheets varied across dealerships with no unified digital grading, slow approval workflows, and limited transparency for used car buyers comparing certified vehicles online.",
    solution:
      "Engineered a centralized 203-point digital inspection and scoring platform, tablet-friendly technician checklists with photo evidence, instant tamper-evident certificate PDFs, and a searchable public dealer marketplace.",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1400",
    timeline: "18 Weeks",
    keywords: [
      "automotive inspection software",
      "certified pre-owned vehicle portal",
      "ToyotaSure digital inspection system",
      "enterprise web portal development",
      "dealership management software",
      "custom ERP integration",
    ],
    highlights: [
      "Standardized 203-checkpoint vehicle grading formula with weighted scoring",
      "Tamper-evident digital certificates verifiable instantly by QR code",
      "Role-based workflow connecting inspectors, dealership managers, and HQ auditors",
      "SEO-friendly nationwide inventory marketplace with live filter search",
    ],
  },
  {
    slug: "ontario-tennis-association-platform",
    tag: "Sports Management & Member Portal",
    title: "Ontario Tennis Association — Unified Tournament & Club Ecosystem",
    desc: "Provincial tennis operations were slowed down by fragmented club records, paper tournament entries, and manual ranking calculations. Time Global Tech engineered a unified digital platform uniting 250+ clubs, 15,000+ players, automated tournament draw brackets, and real-time provincial rankings.",
    impact: "250+ Clubs · 15k+ Players · -75% Manual Work",
    challenge:
      "Disconnected club spreadsheets, manual paper tournament draws, and siloed player registrations created heavy administrative overhead and delayed match scheduling across Ontario.",
    solution:
      "Built an integrated sports management platform featuring unified player profiles, online tournament registration, automated draw bracket generation, live court scoring, and real-time provincial ranking updates.",
    image: "/assets/projects/Ontario_Tennis_Association_Case_Study_Updated-img-2.webp",
    timeline: "16 Weeks",
    keywords: [
      "sports management software development",
      "tournament bracket automation platform",
      "club membership portal Canada",
      "Ontario Tennis Association software",
      "custom SaaS web application",
      "sports ranking engine",
    ],
    highlights: [
      "Centralized directory connecting 250+ affiliated tennis clubs across Ontario",
      "Automated draw-bracket engine eliminating 75% of manual tournament admin hours",
      "Self-service player registration, match results submission, and live rankings",
      "High-availability cloud architecture built for peak summer tournament traffic",
    ],
  },
  {
    slug: "tampa-property-choice-proptech-analytics",
    tag: "Big Data & Commercial PropTech",
    title: "Tampa Property Choice — Instant Cap Rate & Commercial RE Analytics",
    desc: "Commercial real estate brokers were spending hours cross-referencing MLS listings, county tax filings, and spreadsheets. We engineered automated Python data pipelines feeding an Elasticsearch index with instant Cap Rate valuations and an integrated investor CRM.",
    impact: "10k+ Properties · <50ms Valuation Latency",
    challenge:
      "Brokers lost high-value acquisition opportunities while manually verifying county property tax records, zoning details, and capitalization rate calculations across disconnected sources.",
    solution:
      "Built distributed Python ingestion scrapers feeding a normalized Elasticsearch analytics index, delivering sub-50ms Cap Rate valuation modeling, side-by-side parcel comparisons, and automated investor CRM alerts.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1400",
    timeline: "12 Weeks",
    keywords: [
      "commercial real estate analytics software",
      "PropTech web application development",
      "Cap Rate calculator automation",
      "Elasticsearch property search platform",
      "Python data scraping pipeline",
      "real estate investor CRM",
    ],
    highlights: [
      "Automated ETL scrapers continuously syncing 10,000+ Florida commercial parcels",
      "Sub-50ms full-text property search and live Cap Rate financial modeling",
      "Investor pipeline CRM tracking offers, comps, and automated deal alerts",
      "Executive dashboards exporting PDF deal summaries in one click",
    ],
  },
  {
    slug: "mega-poultry-company-erp-strategy",
    tag: "Enterprise Architecture",
    title: "Mega Poultry Company (MPC) — Why Process Architecture Must Precede Code",
    desc: "A major agricultural enterprise wanted to fast-track commercial ERP software across five operational hubs without formal process mapping. Time Global Tech stepped in to pause premature licensing, perform end-to-end on-ground workflow audits from hatcheries to cold chain distribution, and design a phased blueprint that saved millions in mismatched software spend.",
    impact: "5 Operational Hubs · Millions Saved in Licensing",
    challenge:
      "Strong executive pressure to deploy off-the-shelf ERP modules quickly across five hubs without aligned cross-departmental standard operating procedures.",
    solution:
      "Conducted exhaustive on-ground process mapping across hatcheries, feed mills, farms, and cold storage — establishing clear data contracts and a phased rollout architecture before a single line of production code was bought.",
    image: "/assets/projects/mpc-case-study-img-2.jpg",
    timeline: "8 Weeks Discovery",
    keywords: [
      "enterprise ERP consulting",
      "agricultural supply chain software",
      "business process mapping before ERP",
      "IT architecture audit",
      "ERP implementation strategy",
      "custom ERP development",
    ],
    highlights: [
      "Audited end-to-end workflows across 5 distributed agricultural hubs",
      "Prevented costly off-the-shelf ERP licensing mismatches and failed cutovers",
      "Delivered unified inventory, cold-chain, and finance data architecture blueprint",
      "Phased implementation roadmap reducing operational risk by over 60%",
    ],
  },
  {
    slug: "colliborate-usa-fintech-compliance-vaults",
    tag: "FinTech Compliance & Cloud Security",
    title: "Colliborate USA — Data Privacy & Compliance in Distributed Tax Advisory",
    desc: "Distributed accounting advisory teams were relying on ad-hoc cloud file sharing links for sensitive IRS tax filings. Time Global Tech re-architected the file exchange system into zero-trust client vaults with cryptographic audit trails, granular role permissions, and auto-expiring document access.",
    impact: "Zero-Trust Vaults · Full Cryptographic Audit Trail",
    challenge:
      "Distributed accounting teams sharing sensitive IRS tax filings via ad-hoc cloud links, creating severe regulatory non-compliance and unauthorized data exposure risks.",
    solution:
      "Re-architected cloud storage into encrypted zero-trust client vaults with cryptographic audit trails, granular RBAC permissions, MFA-gated access, and auto-expiring signed document links.",
    image: "/assets/projects/colliborate-case-study-img-1.jpg",
    timeline: "10 Weeks Security Overhaul",
    keywords: [
      "FinTech cloud security architecture",
      "zero-trust document vault software",
      "IRS tax advisory compliance software",
      "cryptographic audit trail platform",
      "secure client portal development",
      "cloud data privacy engineering",
    ],
    highlights: [
      "Replaced ad-hoc share links with zero-trust encrypted client vaults",
      "Immutable cryptographic audit log recording every document view and download",
      "Granular role-based access control across advisors, reviewers, and clients",
      "Auto-expiring pre-signed download URLs enforcing strict data retention rules",
    ],
  },
];

export function slugifyStory(text: string): string {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function resolveCmsImage(story: any): string {
  const raw =
    (typeof story?.image === "object" && story?.image?.url ? story.image.url : "") ||
    story?.imageUrl ||
    story?.coverImage ||
    (typeof story?.image === "string" ? story.image : "");
  if (!raw || typeof raw !== "string") return BUILTIN_STORIES[0].image;

  const isLocal =
    typeof window !== "undefined" &&
    /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);
  const localMatch = raw.match(/^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(\/.*)$/i);
  if (localMatch && !isLocal) return `${API_BASE}${localMatch[1]}`;
  if (raw.startsWith("/uploads/")) return `${API_BASE}${raw}`;
  if (/^https?:\/\//i.test(raw) || raw.startsWith("/")) return raw;
  return `${API_BASE}${raw.startsWith("/") ? "" : "/"}${raw}`;
}

export default function StoryDetailPage({ slug }: { slug: string }) {
  const { data: cmsStories } = useStories();

  const allStories: StoryRecord[] = useMemo(() => {
    const mappedCms: StoryRecord[] = (cmsStories || [])
      .filter((s: any) => s && s.status !== "draft" && s.status !== "archived")
      .map((s: any) => {
        const sSlug = s.slug || slugifyStory(s.title);
        const matchBuiltin = BUILTIN_STORIES.find(
          (b) =>
            b.slug === sSlug ||
            b.title.toLowerCase().includes(String(s.title || "").toLowerCase().slice(0, 14))
        );
        return {
          slug: sSlug,
          tag: s.tag || matchBuiltin?.tag || "Client Story",
          title: s.title || matchBuiltin?.title || "Time Global Story",
          desc: s.desc || matchBuiltin?.desc || "",
          impact: s.impact || s.lesson || matchBuiltin?.impact || "Verified Delivery",
          challenge: s.challenge || matchBuiltin?.challenge || "",
          solution: s.solution || s.fix || matchBuiltin?.solution || "",
          image: s.image ? resolveCmsImage(s) : matchBuiltin?.image || BUILTIN_STORIES[0].image,
          timeline: s.timeline || matchBuiltin?.timeline || "Custom Timeline",
          keywords: matchBuiltin?.keywords || [
            "custom software development",
            "AI solutions",
            "Time Global Tech case study",
          ],
          highlights: matchBuiltin?.highlights || [
            "End-to-end engineering discovery, architecture, and deployment",
            "Built for scalability, security, and measurable business ROI",
            "Transparent weekly sprint delivery with dedicated engineering leads",
          ],
        };
      });

    // Ensure every built-in story is always reachable directly by its slug
    const seen = new Set(mappedCms.map((s) => s.slug));
    for (const b of BUILTIN_STORIES) {
      if (!seen.has(b.slug)) mappedCms.push(b);
    }
    return mappedCms;
  }, [cmsStories]);

  const story =
    allStories.find((s) => s.slug === slug) ||
    allStories.find((s) => s.slug.includes(slug) || slug.includes(s.slug)) ||
    BUILTIN_STORIES[0];

  const related = allStories.filter((s) => s.slug !== story.slug).slice(0, 3);

  usePageMeta({
    title: `${story.title} | Client Story`,
    description: story.desc.slice(0, 158),
    canonical: `https://timeglobaltech.com/stories/${story.slug}`,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">
        {/* Top Breadcrumb & Editorial Header */}
        <section className="pt-12 sm:pt-16 pb-10 px-6 bg-secondary/35 border-b border-border/60">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <Link
                href="/stories"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft size={14} />
                <span>Back to Stories</span>
              </Link>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 border border-primary/25 text-primary font-mono text-[11px] font-bold uppercase tracking-wider">
                <Sparkles size={12} />
                {story.tag}
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.025em] leading-[1.08] mb-6 text-foreground"
            >
              {story.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mb-8"
            >
              {story.desc}
            </motion.p>

            {/* Quick Key Facts Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border/70">
              <div className="flex items-center gap-3 p-4 bg-card border border-border">
                <Zap size={18} className="text-primary shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Verified Impact
                  </div>
                  <div className="text-sm font-bold text-foreground truncate">{story.impact}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card border border-border">
                <Clock size={18} className="text-primary shrink-0" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Delivery Window
                  </div>
                  <div className="text-sm font-bold text-foreground">{story.timeline || "12–16 Weeks"}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card border border-border">
                <ShieldCheck size={18} className="text-primary shrink-0" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Delivery Standard
                  </div>
                  <div className="text-sm font-bold text-foreground">NDA &amp; Production QA</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Cover Photo */}
        <section className="px-6 -mt-1 py-10 bg-background">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="max-w-6xl mx-auto overflow-hidden border border-border bg-muted shadow-xl aspect-[16/8] sm:aspect-[21/9]"
          >
            <img
              src={story.image}
              alt={story.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1400";
              }}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </section>

        {/* Challenge + Solution + Architecture Breakdown */}
        <section className="py-12 sm:py-16 px-6">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-7 sm:p-8 bg-card border border-border">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-primary mb-3">
                  <Target size={16} />
                  <span>The Challenge</span>
                </div>
                <p className="font-sans text-sm sm:text-base text-foreground/90 leading-relaxed">
                  {story.challenge}
                </p>
              </div>

              <div className="p-7 sm:p-8 bg-card border border-border">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-emerald-500 mb-3">
                  <CheckCircle2 size={16} />
                  <span>What We Built</span>
                </div>
                <p className="font-sans text-sm sm:text-base text-foreground/90 leading-relaxed">
                  {story.solution}
                </p>
              </div>
            </div>

            {/* Key Engineering Highlights */}
            <div className="p-7 sm:p-9 bg-secondary/35 border border-border">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.16em] text-primary mb-5">
                <Layers size={15} />
                <span>Architecture &amp; Engineering Highlights</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {story.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-card border border-border/80">
                    <span className="font-mono text-xs font-bold text-primary shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="font-sans text-sm text-foreground/90 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* How We Executed — 4-Phase Delivery Process */}
            <div className="p-7 sm:p-9 bg-card border border-border">
              <div className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-primary mb-5">
                Delivery Phases &amp; Execution
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { step: "01", title: "Discovery & Audit", desc: "Mapped stakeholder goals, workflows, and bottlenecks before writing code." },
                  { step: "02", title: "System Architecture", desc: "Defined scalable APIs, data contracts, and security boundaries." },
                  { step: "03", title: "Iterative Sprints", desc: "Weekly staging demos with continuous QA and performance benchmarking." },
                  { step: "04", title: "Launch & Scale", desc: "Zero-downtime rollout, monitoring dashboards, and handover docs." },
                ].map((phase) => (
                  <div key={phase.step} className="p-4 bg-secondary/40 border border-border/80">
                    <span className="font-mono text-xs font-bold text-primary block mb-1.5">
                      {phase.step}
                    </span>
                    <h3 className="font-display text-sm font-bold text-foreground mb-1">
                      {phase.title}
                    </h3>
                    <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                      {phase.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Takeaway Callout */}
            <div className="p-6 sm:p-8 bg-primary/10 border-l-4 border-primary">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-primary mb-2">
                Key Strategic Takeaway
              </div>
              <p className="font-display text-lg sm:text-xl font-semibold text-foreground leading-relaxed">
                Success on complex software builds comes from aligning business workflows, clear technical architecture, and measurable performance targets from day one — never just shipping features fast.
              </p>
            </div>

            {/* Google Search Keywords & Topics Covered */}
            <div className="p-6 bg-card border border-border">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-3">
                <Tag size={13} className="text-primary" />
                <span>Related Search Topics &amp; Capabilities</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {story.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-3 py-1.5 bg-secondary border border-border text-xs font-medium text-foreground/85"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct CTA Strip */}
            <div className="p-8 bg-foreground text-background flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-1">
                  Planning something similar?
                </h2>
                <p className="text-sm opacity-80">
                  Talk directly with our engineering leads and get an architecture &amp; cost roadmap in 48 hours.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition shrink-0"
              >
                <span>Start Your Project</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* Related Stories */}
        <section className="py-16 px-6 border-t border-border/60 bg-secondary/25">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">More Client Stories</h2>
              <Link
                href="/stories"
                className="text-xs font-mono uppercase tracking-wider text-primary hover:underline inline-flex items-center gap-1"
              >
                All Stories <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/stories/${r.slug}`}
                  className="group flex flex-col bg-card border border-border hover:border-primary/60 transition-all hover:-translate-y-1 overflow-hidden"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                    <img
                      src={r.image}
                      alt={r.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-semibold mb-1.5">
                      {r.tag}
                    </span>
                    <h3 className="font-display text-base font-bold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-3 flex-1">
                      {r.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      Read story <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CollaborateCTA />
      </main>

      <Footer />
    </div>
  );
}
