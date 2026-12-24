import { useEffect, useState } from "react";
import { usePageMeta } from "@/lib/usePageMeta";
import { motion } from "framer-motion";
import {
  ArrowRight, ChevronLeft, ChevronRight, Star,
  ShieldCheck, Trophy, ImageIcon,
} from "lucide-react";
import { CtaButton } from "@/components/ui/cta-button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClutchWidget from "@/components/ClutchWidget";
import CollaborateCTA from "@/components/CollaborateCTA";

/* ------------------------------- DATA ------------------------------- */

const SECURITY_STANDARDS = [
  { code: "PSEB", sub: "Registered" },
  { code: "AES-256", sub: "Data Security" },
  { code: "OWASP", sub: "AppSec Audit" },
  { code: "NDA", sub: "IP Protected" },
  { code: "99.9%", sub: "Uptime SLA" },
];

const AWARDS = [
  {
    name: "Clutch",
    accent: "#FF3D2E",
    color: "from-[#FF3D2E] to-[#d92b1e]",
    short: "CLUTCH",
    rating: "4.9",
    profileUrl: "https://clutch.co/profile/time-global-tech",
    desc: "Recognized on Clutch for custom software development, enterprise web portals, and AI automation built for clients across North America, Europe, the Middle East, and Pakistan.",
    badges: [
      { label: "Top Software Developers", year: "2025" },
      { label: "Top Web Development", year: "2024" },
    ],
  },
  {
    name: "GoodFirms",
    accent: "#00B894",
    color: "from-[#00B894] to-[#008f72]",
    short: "GOODFIRMS",
    rating: "4.9",
    profileUrl: "https://www.goodfirms.co/company/time-global-tech",
    desc: "Listed among top-rated software and mobile application development agencies on GoodFirms, backed by verified client delivery since 2013.",
    badges: [
      { label: "Top Software Developers", year: "2025" },
      { label: "Top Mobile App Dev", year: "2024" },
    ],
  },
  {
    name: "Trustpilot",
    accent: "#00B67A",
    color: "from-[#00B67A] to-[#008f5e]",
    short: "TRUSTPILOT",
    rating: "5.0",
    profileUrl: "https://www.trustpilot.com/review/timeglobaltech.com",
    desc: "Verified customer reviews on Trustpilot highlighting our transparent communication, on-time delivery, and long-term engineering support.",
    badges: [
      { label: "Verified Client Reviews", year: "2025" },
    ],
  },
  {
    name: "Techreviewer",
    accent: "#F0985B",
    color: "from-[#F0985B] to-[#d47335]",
    short: "TECHREVIEWER",
    rating: "4.9",
    profileUrl: "https://techreviewer.co/companies/time-global-tech",
    desc: "Featured on Techreviewer as a trusted engineering partner for custom software, AI solutions, and scalable web/mobile platforms.",
    badges: [
      { label: "Top AI Solutions", year: "2025" },
      { label: "Top Software Company", year: "2024" },
    ],
  },
  {
    name: "TechBehemoths",
    accent: "#6C5CE7",
    color: "from-[#6C5CE7] to-[#4b3bc4]",
    short: "TECHBEHEMOTHS",
    rating: "5.0",
    profileUrl: "https://techbehemoths.com/",
    desc: "Awarded by TechBehemoths for consistent engineering delivery across Custom Software and React.js web applications.",
    badges: [
      { label: "Custom Software Dev", year: "2025" },
    ],
  },
  {
    name: "DesignRush",
    accent: "#E84393",
    color: "from-[#E84393] to-[#c22b74]",
    short: "DESIGNRUSH",
    rating: "4.8",
    profileUrl: "https://www.designrush.com/",
    desc: "Recognized by DesignRush for conversion-focused UI/UX design, responsive web portals, and enterprise product interfaces.",
    badges: [
      { label: "Top Custom Software", year: "2025" },
    ],
  },
];

const TESTIMONIALS = [
  {
    name: "Salman Alim Khan",
    position: "Founder",
    company: "Orgpyur Technologies Inc.",
    quote: "Time Global Tech brought full structure to our MVP sprint tracking, board reporting, and CIPO trademark dossier. Engineering vendors and executive governance finally moved in lockstep.",
  },
  {
    name: "Operations & Digital Team",
    position: "Certified Pre-Owned Division",
    company: "Toyota Indus Motors (ToyotaSure)",
    quote: "Digitizing our 203-point vehicle inspection and certification workflow unified certified inventory across authorized dealerships nationwide with tamper-evident digital scorecards.",
  },
  {
    name: "Program & Club Operations",
    position: "Provincial Operations",
    company: "Ontario Tennis Association",
    quote: "Bringing 250+ affiliated clubs and 15,000+ players onto one unified tournament and ranking portal cut our manual administrative processing by 75%.",
  },
  {
    name: "Fleet Dispatch Management",
    position: "Operations Leadership",
    company: "Quick Time Taxi (QTT Canada)",
    quote: "Replacing legacy radio dispatch with automated proximity routing dropped dispatch latency under 120ms and improved route efficiency by 34.8%.",
  },
];

/* ----------------------------- SUB-PARTS ---------------------------- */

function SectionHeading({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className="mb-12 sm:mb-16">
      {eyebrow && (
        <div className="inline-block px-4 py-1.5 rounded-lg bg-primary/15 text-primary font-mono text-sm font-bold mb-5 border border-primary/40">
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">{title}</h2>
    </div>
  );
}

/* Authentic hexagonal/shield directory award seal (Clutch / TechBehemoths / GoodFirms style) */
function AwardBadge({
  accent,
  platform,
  label,
  year,
}: {
  accent: string;
  platform: string;
  label: string;
  year: string;
}) {
  const gradId = `grad-${platform}-${year}-${label.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <div className="w-40 sm:w-44 flex flex-col items-center text-center group">
      <div className="relative w-36 h-40 flex items-center justify-center">
        <svg viewBox="0 0 140 156" className="w-full h-full drop-shadow-lg transition-transform duration-300 group-hover:-translate-y-1" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#161b26" />
              <stop offset="100%" stopColor="#0b0f17" />
            </linearGradient>
          </defs>
          {/* Outer shield */}
          <path
            d="M70 6 L130 28 V82 C130 116 102 138 70 150 C38 138 10 116 10 82 V28 Z"
            fill={`url(#${gradId})`}
            stroke={accent}
            strokeWidth="3.5"
          />
          {/* Inner hairline border */}
          <path
            d="M70 13 L123 32.5 V81 C123 110 98 130 70 141 C42 130 17 110 17 81 V32.5 Z"
            fill="none"
            stroke={accent}
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          {/* Platform wordmark */}
          <text
            x="70"
            y="42"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            letterSpacing="1.4"
            fill={accent}
            fontFamily="ui-monospace, monospace"
          >
            {platform}
          </text>
          {/* 5 stars row */}
          <g fill="#fbbf24">
            {[42, 56, 70, 84, 98].map((x) => (
              <path
                key={x}
                d={`M${x} 52 l1.6 3.2 3.5.5 -2.5 2.5 .6 3.5 -3.2-1.7 -3.2 1.7 .6-3.5 -2.5-2.5 3.5-.5 z`}
              />
            ))}
          </g>
          {/* Verified check emblem */}
          <circle cx="70" cy="84" r="15" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.8" />
          <path
            d="M63.5 84.5 l4.5 4.5 9-9"
            fill="none"
            stroke={accent}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Year ribbon */}
          <rect x="44" y="109" width="52" height="18" rx="9" fill={accent} />
          <text
            x="70"
            y="121.5"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fill="#ffffff"
            fontFamily="ui-monospace, monospace"
          >
            {year}
          </text>
        </svg>
      </div>
      <span className="mt-1.5 text-xs font-semibold text-foreground leading-tight px-1">
        {label}
      </span>
    </div>
  );
}

/* Circular CSI badge with star decorations around the perimeter */
function CsiBadge() {
  const stars = Array.from({ length: 12 });
  return (
    <div className="relative w-56 h-56 sm:w-64 sm:h-64 shrink-0">
      {stars.map((_, i) => {
        const angle = (i / stars.length) * 360;
        return (
          <div
            key={i}
            className="absolute top-1/2 left-1/2"
            style={{ transform: `rotate(${angle}deg) translateY(-122px)` }}
          >
            <Star size={18} className="fill-primary text-primary" style={{ transform: `rotate(${-angle}deg)` }} />
          </div>
        );
      })}
      <div className="absolute inset-6 rounded-full bg-secondary border-4 border-primary/30 flex flex-col items-center justify-center text-center shadow-2xl">
        <span className="text-5xl font-black text-primary">98%</span>
        <span className="text-muted-foreground text-sm font-mono mt-1 tracking-wide">CSI Score</span>
      </div>
    </div>
  );
}

/* Reusable dark image placeholder */
function ImgPlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`bg-gray-800 border border-border/40 flex flex-col items-center justify-center gap-2 ${className}`}>
      <ImageIcon size={28} className="text-muted-foreground" />
      <span className="text-muted-foreground font-mono text-xs px-3 text-center">{label}</span>
    </div>
  );
}

/* --------------------------- MAIN PAGE ------------------------------ */

export default function AwardsPage() {
  usePageMeta({ title: "Awards & Recognition", description: "Recognised by Clutch, TechBehemoths, GoodFirms and more for software development excellence." });

  const [slide, setSlide] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const total = TESTIMONIALS.length;
  const next = () => setSlide((s) => (s + 1) % total);
  const prev = () => setSlide((s) => (s - 1 + total) % total);
  const active = TESTIMONIALS[slide];

  return (
    <div className="min-h-[100dvh] w-full flex flex-col bg-background font-sans text-foreground">
      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">
        {/* ----------------------------- HERO ----------------------------- */}
        <section className="relative bg-secondary text-foreground overflow-hidden">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1400')",
            }}
          />
          {/* Dark overlay to keep text readable */}
          <div className="absolute inset-0 bg-secondary/85 pointer-events-none" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[140px]" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px]" />
          </div>
          <div className="max-w-4xl mx-auto px-6 py-20 sm:py-28 relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-1.5 rounded-lg bg-primary/15 text-primary font-mono text-sm font-bold mb-8 border border-primary/40 backdrop-blur-sm"
            >
              {'<Recognition/>'}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-8xl font-bold leading-[1.05] tracking-tight mb-8"
            >
              Awards and
              <br />
              <span className="text-primary italic">Recognition.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto mb-10"
            >
              Making tangible impact since 2013 — for 13+ years, independent B2B research platforms
              like Clutch, TechBehemoths, GoodFirms, and DesignRush have recognized Time Global Tech
              for custom software, web, mobile, and AI engineering.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-5"
            >
              <CtaButton size="lg" variant="primary" href="#recognition" arrow>
                Explore Our Recognition
              </CtaButton>
              <div className="px-4 py-2 bg-white border border-border flex items-center justify-center">
                <ClutchWidget />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ---------------------------- ABOUT ----------------------------- */}
        <section id="recognition" className="max-w-7xl mx-auto px-6 py-20 sm:py-28 space-y-16 sm:space-y-24">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
<img
  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80"
  alt="Server room"
  loading="lazy"
  decoding="async"
  className="rounded-2xl aspect-[16/10] shadow-2xl object-cover w-full"
/>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              Since <span className="text-foreground font-semibold">2013</span>, Time Global Tech has been helping
              startups and enterprises ship reliable software to clients in 16+ countries. Recognition
              from independent research directories reflects 120+ delivered projects and a 98% client retention rate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed md:order-1 order-2">
              Software product development, enterprise automation, cloud consulting, mobile app development, web design,
              BI and Big Data, AI and Computer Vision are areas where our rich expertise has been recognized.
            </p>
<img
  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80"
  alt="Team collaboration"
  loading="lazy"
  decoding="async"
  className="rounded-2xl aspect-[4/3] shadow-xl object-cover w-full md:order-2 order-1"
/>
          </div>
        </section>

        {/* --------------------- CUSTOMER SATISFACTION -------------------- */}
        <section className="bg-secondary/[0.03] dark:bg-white/[0.02] border-y border-border/40">
          <div className="max-w-7xl mx-auto px-6 py-20 sm:py-28">
            <div className="flex flex-col md:flex-row items-center gap-12 sm:gap-16">
              <CsiBadge />
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold mb-5">Customer Satisfaction</h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  We utilize the <span className="text-foreground font-semibold">Customer Satisfaction Index (CSI)</span> —
                  a key performance metric. We conduct a quarterly feedback survey to remain aligned with your business
                  goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------ CERTIFICATIONS ------------------------ */}
        <section className="max-w-7xl mx-auto px-6 py-20 sm:py-28">
          <SectionHeading eyebrow="<Compliance & Standards/>" title="Registrations & Engineering Standards" />
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {/* PSEB & Security card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border/50 shadow-sm hover:border-primary/40 transition-colors">
              <div className="flex flex-wrap gap-3 mb-6">
                {SECURITY_STANDARDS.map((std) => (
                  <div
                    key={std.code}
                    className="w-[88px] h-[88px] rounded-2xl border border-primary/30 bg-primary/5 flex flex-col items-center justify-center text-center shadow-sm px-1"
                  >
                    <ShieldCheck size={18} className="text-primary mb-1" />
                    <span className="text-xs font-bold text-foreground leading-tight">{std.code}</span>
                    <span className="text-[10px] text-muted-foreground leading-tight">{std.sub}</span>
                  </div>
                ))}
              </div>
              <h3 className="font-bold text-xl mb-3">PSEB Registered &amp; Security-First Delivery</h3>
              <p className="text-muted-foreground leading-relaxed">
                Registered with the Pakistan Software Export Board (PSEB). Every engagement follows strict NDA &amp; IP
                ownership agreements, AES-256 data encryption, and OWASP application security practices.
              </p>
            </div>

            {/* Delivery SLA card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border/50 shadow-sm hover:border-primary/40 transition-colors">
              <div className="w-28 h-28 rounded-2xl border border-primary/30 bg-primary/10 flex flex-col items-center justify-center text-center mb-6">
                <Trophy size={26} className="text-primary mb-1" />
                <span className="font-black text-xl text-primary">120+</span>
                <span className="text-[10px] font-mono text-muted-foreground">SHIPPED</span>
              </div>
              <h3 className="font-bold text-xl mb-3">Verified Track Record Since 2013</h3>
              <p className="text-muted-foreground leading-relaxed">
                13+ years of continuous software engineering across fintech, automotive, healthcare, real estate, and
                enterprise ERP — with weekly staging demos and 98% client retention.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------- AWARDS ---------------------------- */}
        <section className="bg-secondary/[0.03] dark:bg-white/[0.02] border-y border-border/40">
          <div className="max-w-7xl mx-auto px-6 py-20 sm:py-28">
            <SectionHeading eyebrow="<Awards/>" title="Directory Recognition & Badges" />
            <div className="space-y-6">
              {AWARDS.map((award) => (
                <div
                  key={award.name}
                  className="grid lg:grid-cols-[1fr_22rem] gap-6 lg:gap-10 p-6 sm:p-8 rounded-2xl bg-card border border-border/50 shadow-sm hover:border-primary/30 transition-colors"
                >
                  {/* Badges */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: award.accent }}
                        />
                        <h3 className="font-bold text-xl">{award.name}</h3>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-secondary border border-border text-amber-400">
                          ★ {award.rating} / 5.0
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pb-2">
                      {award.badges.map((b) => (
                        <AwardBadge
                          key={b.label + b.year}
                          accent={award.accent}
                          platform={award.short}
                          label={b.label}
                          year={b.year}
                        />
                      ))}
                    </div>
                  </div>
                  {/* Description */}
                  <div className="flex flex-col justify-center gap-4 lg:border-l border-border/50 lg:pl-10">
                    <p className="text-muted-foreground leading-relaxed">{award.desc}</p>
                    <a
                      href={award.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-primary hover:underline w-fit"
                    >
                      Verify on {award.name} <ArrowRight size={13} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------ TESTIMONIALS -------------------------- */}
        <section className="max-w-7xl mx-auto px-6 py-20 sm:py-28">
          <SectionHeading eyebrow="<Testimonials/>" title="What our clients say" />
          <div className="rounded-2xl bg-card border border-border/50 shadow-lg p-8 sm:p-12 relative overflow-hidden">
            <motion.div
              key={slide}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gray-700 shrink-0 flex items-center justify-center text-foreground font-bold text-xl">
                  {active.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-lg">{active.name}</div>
                  <div className="text-muted-foreground text-sm">
                    {active.position}, {active.company}
                  </div>
                </div>
                <div className="px-4 py-2 rounded-lg border border-border bg-muted/40 text-sm font-semibold text-muted-foreground">
                  {active.company}
                </div>
              </div>

              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-xl sm:text-2xl font-light leading-relaxed mb-6">“{active.quote}”</p>

              <a href="#" className="inline-flex items-center gap-1.5 text-primary font-semibold hover:gap-2.5 transition-all">
                Read the case study <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-border/50">
              <span className="font-mono text-muted-foreground text-sm">
                {slide + 1} / {total}
              </span>
              <div className="flex gap-3">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------------- CLOSING CTA --------------------------- */}
        <CollaborateCTA />

      </main>

      <Footer />
    </div>
  );
}
