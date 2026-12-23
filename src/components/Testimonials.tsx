import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Link } from "wouter";
import gsap from "gsap";
import { useTestimonials, type CmsTestimonial } from "@/lib/cms";

const TESTIMONIALS = [
  {
    name: "Salman Alim Khan",
    title: "Founder, Orgpyur Technologies Inc.",
    project: "MVP Governance & Operational Audit",
    caseStudyUrl: "/work/orgpyur-technologies-mvp-governance-audit",
    tag: "<Orgpyur Technologies Inc./>",
    quote: "Time Global Tech brought full structure to our MVP sprint tracking, board reporting, and CIPO trademark dossier. Engineering vendors and executive governance finally moved in lockstep.",
    location: "Canada",
  },
  {
    name: "Operations & Digital Team",
    title: "Toyota Indus Motors — ToyotaSure",
    project: "ToyotaSure Certified Used Car Portal",
    caseStudyUrl: "/work/toyotasure-used-car-portal",
    tag: "<Toyota Indus Motors/>",
    quote: "Digitizing our 203-point vehicle inspection and certification workflow unified certified inventory across authorized dealerships nationwide with tamper-evident digital scorecards.",
    location: "Karachi, Pakistan",
  },
  {
    name: "Program & Club Operations",
    title: "Ontario Tennis Association",
    project: "Unified Member & Tournament Portal",
    caseStudyUrl: "/work/ontario-tennis-association",
    tag: "<Ontario Tennis Association/>",
    quote: "Bringing 250+ affiliated clubs and 15,000+ players onto one unified tournament and ranking portal cut our manual administrative processing by 75%.",
    location: "Ontario, Canada",
  },
  {
    name: "Fleet Dispatch Management",
    title: "Quick Time Taxi (QTT Canada)",
    project: "Fleet Dispatch & Ride Booking Platform",
    caseStudyUrl: "/work/qtt-canada-fleet-dispatch",
    tag: "<Quick Time Taxi/>",
    quote: "Replacing legacy radio dispatch with automated proximity routing dropped dispatch latency under 120ms and improved route efficiency by 34.8% even through peak winter demand.",
    location: "Canada",
  },
  {
    name: "Executive Advisory Team",
    title: "AMZ Properties Dubai",
    project: "Luxury Real Estate Branding & Investor Acquisition",
    caseStudyUrl: "/work/amz-properties-dubai",
    tag: "<AMZ Properties Dubai/>",
    quote: "Their investor collateral, bilingual digital campaigns, and Golden Visa education assets drove a 185% surge in qualified HNWI property inquiries.",
    location: "Dubai, UAE",
  },
  {
    name: "Mr. Farhan",
    title: "Founder, Dairy Farm Operations",
    project: "Scalable Dairy Automation Blueprint",
    caseStudyUrl: "/work/dairy-farm-automation",
    tag: "<Dairy Farm Operations/>",
    quote: "Replacing barn clipboards with an RFID lifecycle schema and 3-year financial ROI model improved milk yield tracking precision by 28%.",
    location: "Pakistan",
  },
];

function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="text-lg"
        >
          {i < rating ? "⭐" : "☆"}
        </motion.span>
      ))}
    </div>
  );
}

/** Bundled cards have no rating; CMS ones do, so it stays optional. */
type Card = (typeof TESTIMONIALS)[0] & { rating?: number };

/**
 * Map a CMS testimonial onto the card shape this component already renders.
 * The CMS has no `location`/`tag`/`color`, so those degrade gracefully rather
 * than forcing a schema change for purely decorative fields.
 */
function toCard(t: CmsTestimonial): Card {
  return {
    name: t.clientName,
    title: [t.position, t.company].filter(Boolean).join(", "),
    project: t.company ? `${t.company} Case Study` : "Client Engagement",
    caseStudyUrl: t.caseStudyUrl || "/work",
    tag: t.company ? `<${t.company}/>` : "",
    quote: t.quote,
    rating: t.rating,
    location: "",
  };
}

function TestimonialCard({ test }: { test: Card }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      /**
       * Fixed height + flex column: quote lengths vary, and without this a
       * one-line quote sits beside a ten-line one and the rail looks broken.
       * The author block is pinned to the bottom by mt-auto so it aligns
       * across every card regardless of quote length.
       */
      className="inline-flex flex-col w-[450px] h-[400px] whitespace-normal group p-7 rounded-2xl bg-gradient-to-br from-card to-card/50 border border-border/40 hover:border-primary/60 transition-all duration-500 relative shadow-lg hover:shadow-2xl hover:shadow-primary/20 align-top"
    >
      {/* Glow effect */}
      <div
        className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none blur"
        style={{ background: "radial-gradient(400px circle at 50% 50%, var(--primary) / 0.15, transparent 80%)" }}
      />

      <div className="absolute top-6 right-6 text-primary/20 group-hover:text-primary/40 transition-colors">
        <Quote size={48} />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Star Rating */}
        <StarRating rating={test.rating ?? 5} />

        {/* The admin caps quotes at 40 words, and 7 lines is what 40 words
            occupies at this width — so the clamp only ever bites on legacy
            rows written before the cap, never on new ones. */}
        <p className="text-[17px] text-foreground leading-relaxed italic font-light mt-5 line-clamp-7">
          "{test.quote}"
        </p>

        {/* mt-auto pins everything below to the card's bottom edge, so authors
            line up across cards no matter how long the quote is. */}
        <div className="mt-auto pt-5 space-y-5">
          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />

          {/* Author Info (text-only, no avatar images) */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0">
              {test.name
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((w) => w[0]?.toUpperCase() || "")
                .join("")}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate">
                {test.name}
              </h4>
              <p className="text-xs text-muted-foreground font-medium truncate">
                {test.title}
              </p>
              {test.location && (
                <p className="text-xs text-muted-foreground/60 mt-0.5">{test.location}</p>
              )}
            </div>
          </div>

          {/* Project / Company Case Study Link */}
          {test.tag && (
            <div className="flex items-center justify-between gap-2">
              <Link
                href={test.caseStudyUrl || "/work"}
                className="inline-block px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full border border-primary/20 hover:bg-primary/20 transition truncate max-w-full"
              >
                {test.project || test.tag} ↗
              </Link>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

const LEGACY_COMPANIES = new Set([
  "bonnet",
  "canet",
  "helvar",
  "spectec",
  "spexai",
  "lawpilots",
]);

export default function Testimonials() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  // Always show our 6 real /work client reviews unless 6+ real (non-legacy/non-placeholder)
  // testimonials are published in the CMS.
  const { data: cms, isFallback } = useTestimonials();
  const realCms = (cms || []).filter((t) => {
    const comp = (t.company || "").trim().toLowerCase();
    return comp && !LEGACY_COMPANIES.has(comp) && !comp.includes("apex global logistics");
  });
  const items: Card[] = !isFallback && realCms.length >= 6 ? realCms.map(toCard) : TESTIMONIALS;

  useEffect(() => {
    const marquee = marqueeRef.current;
    const viewport = viewportRef.current;
    if (!marquee || !viewport || !items.length) return;

    let width = 0;
    let x = 0;
    const baseSpeed = -55; // continuous smooth px/s loop (never stops)
    let speed = baseSpeed;
    let dragging = false;
    let pointerId: number | null = null;
    let previousX = 0;
    const setX = gsap.quickSetter(marquee, "x", "px");
    const wrap = () => {
      if (width > 0) x = gsap.utils.wrap(-2 * width, -width, x);
      setX(x);
    };
    const measure = () => {
      const first = marquee.children[0] as HTMLElement;
      const nextCopy = marquee.children[items.length] as HTMLElement;
      const previousWidth = width;
      width = nextCopy.offsetLeft - first.offsetLeft;
      x = previousWidth ? (x * width) / previousWidth : -width;
      wrap();
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    marquee.style.willChange = "transform";

    const tick = (_time: number, deltaMs: number) => {
      if (dragging) return;
      const dt = Math.min(deltaMs, 64) / 1000;
      speed += (baseSpeed - speed) * (1 - Math.exp(-8 * dt));
      x += speed * dt;
      wrap();
    };
    gsap.ticker.add(tick);

    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      dragging = true;
      pointerId = event.pointerId;
      previousX = event.clientX;
      speed = 0;
      viewport.setPointerCapture(event.pointerId);
      viewport.style.cursor = "grabbing";
    };
    const move = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      x += event.clientX - previousX;
      previousX = event.clientX;
      wrap();
    };
    const release = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = null;
      viewport.style.cursor = "";
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      x += event.key === "ArrowLeft" ? -482 : 482;
      wrap();
    };
    const preventImageDrag = (event: DragEvent) => event.preventDefault();
    viewport.addEventListener("pointermove", move);
    viewport.addEventListener("pointerdown", down);
    viewport.addEventListener("pointerup", release);
    viewport.addEventListener("pointercancel", release);
    viewport.addEventListener("lostpointercapture", release);
    viewport.addEventListener("keydown", keydown);
    viewport.addEventListener("dragstart", preventImageDrag);

    return () => {
      gsap.ticker.remove(tick);
      resizeObserver.disconnect();
      marquee.style.willChange = "auto";
      viewport.style.cursor = "";
      viewport.removeEventListener("pointermove", move);
      viewport.removeEventListener("pointerdown", down);
      viewport.removeEventListener("pointerup", release);
      viewport.removeEventListener("pointercancel", release);
      viewport.removeEventListener("lostpointercapture", release);
      viewport.removeEventListener("keydown", keydown);
      viewport.removeEventListener("dragstart", preventImageDrag);
    };
  }, [items.length]);

  return (
    <section className="py-32 bg-secondary border-y border-border/50 overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-lg bg-primary/10 text-primary font-mono text-sm font-bold mb-6 border border-primary/20"
          >
            {'<Global Clients. Real Results/>'}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mb-6 text-foreground"
          >
            Trusted by Teams Around the World
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Industry leaders across the globe rely on us to deliver research-backed software solutions that drive measurable growth.
          </motion.p>
        </div>
      </div>

      <div ref={viewportRef} role="region" aria-label="Client testimonials. Drag or use left and right arrow keys to move." tabIndex={0} className="relative cursor-grab select-none touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-secondary to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-secondary to-transparent z-10" />

        <div
          ref={marqueeRef}
          className="flex gap-8 whitespace-nowrap"
          style={{ width: "max-content" }}
        >
          {[...items, ...items, ...items].map((test, i) => (
            <TestimonialCard key={i} test={test} />
          ))}
        </div>
      </div>
    </section>
  );
}
