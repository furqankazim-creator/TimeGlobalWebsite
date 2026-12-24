import { useEffect, useRef, useState } from "react";
import { usePageMeta } from "@/lib/usePageMeta";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  Code2, Smartphone, Layers, Workflow, Lightbulb, Users, HeartHandshake,
  Target, Eye, Quote, Leaf, GraduationCap,
  Sprout, CheckCircle2, ArrowUpRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHandsHero from "@/components/AboutHandsHero";
import TeamMarquee from "@/components/TeamMarquee";
import CollaborateCTA from "@/components/CollaborateCTA";
import { useTestimonials, type CmsTestimonial } from "@/lib/cms";

/* ------------------------------- Content ------------------------------- */

const SERVICES = [
  { icon: Code2, title: "Custom Software", desc: "Purpose-built platforms engineered around your workflows — not the other way around." },
  { icon: Smartphone, title: "Mobile Apps", desc: "Android, iOS, Flutter and React Native apps with native performance and polished UI." },
  { icon: Layers, title: "ERP / CRM / HRM", desc: "Business systems that unify operations, customers and people in one source of truth." },
  { icon: Workflow, title: "Digital Transformation", desc: "Automation, integration and consulting that modernise how your business runs." },
];

const VALUES = [
  { icon: Lightbulb, title: "Innovation", desc: "We reach for the newest tools only when they serve the problem — and master them when they do." },
  { icon: Users, title: "Collaboration", desc: "Clients work with our engineers directly. No layers, no telephone game, no surprises." },
  { icon: HeartHandshake, title: "Client-First Delivery", desc: "Success is measured by your outcomes — shipped, adopted and paying for itself." },
];

const WHY_US = [
  { title: "A decade-plus of shipping", desc: "Founded in 2013, we've delivered software through every platform shift since — and our clients are still with us." },
  { title: "Breadth without shallowness", desc: "Web, mobile, ERP, cloud, AI — one team that can own the whole stack instead of five vendors who can't talk to each other." },
  { title: "Custom, not cookie-cutter", desc: "Generic tools force your business to bend around them. We build systems shaped to how you actually operate." },
];

const STATS = [
  { value: "13+", label: "Years Active" },
  { value: "120+", label: "Projects Delivered" },
  { value: "16+", label: "Countries Served" },
  { value: "98%", label: "Client Retention" },
];

const IMPACT = [
  {
    icon: GraduationCap,
    title: "Growing local talent",
    desc: "Internships, mentorship and training for young engineers in Pakistan — many of our best people started as our students.",
  },
  {
    icon: Sprout,
    title: "Backing entrepreneurs",
    desc: "Discounted engineering and honest technical guidance for early-stage founders building their first product.",
  },
  {
    icon: Leaf,
    title: "Sustainable by default",
    desc: "Remote-first operations, efficient cloud architecture and a bias against wasteful computation — greener software is better software.",
  },
];

type QuoteCard = Pick<CmsTestimonial, "clientName" | "company" | "position" | "quote"> &
  Partial<Pick<CmsTestimonial, "_id" | "rating" | "photo">>;

const FALLBACK_QUOTES: QuoteCard[] = [
  { clientName: "Salman Alim Khan", company: "Orgpyur Technologies Inc.", position: "Founder", quote: "Time Global Tech brought full structure to our MVP sprint tracking, board reporting, and CIPO trademark dossier." },
  { clientName: "Operations & Digital Team", company: "Toyota Indus Motors (ToyotaSure)", position: "Certified Pre-Owned Division", quote: "Digitizing our 203-point inspection workflow unified certified inventory across dealerships nationwide." },
  { clientName: "Program & Club Operations", company: "Ontario Tennis Association", position: "Provincial Operations", quote: "Bringing 250+ affiliated clubs and 15,000+ players onto one portal cut manual processing by 75%." },
];

/* ------------------------------ Helpers -------------------------------- */

const rise = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

/**
 * Continuous scroll-linked vertical parallax band (reacts smoothly
 * while scrolling BOTH down and up).
 */
function ScrollBand({
  children,
  className = "",
  range = 24,
}: {
  children: React.ReactNode;
  className?: string;
  range?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });
  const y = useTransform(smooth, [0, 0.5, 1], [range, 0, -range]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Architectural sharp card with cursor-tracking emerald spotlight glow,
 * top sliding accent bar, and crisp hover lift.
 */
function SpotlightCard({
  children,
  className = "",
  delay = 0,
  fromX = 0,
  fromY = 26,
  fromRotate = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  fromX?: number;
  fromY?: number;
  fromRotate?: number;
}) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: fromX,
        y: fromX ? 14 : fromY,
        rotate: fromRotate,
        scale: 0.97,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden bg-card border border-border hover:border-primary/60 transition-colors duration-300 ${className}`}
    >
      {/* Sliding top emerald accent line */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-primary z-20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />

      {/* Cursor-tracking subtle spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}% ${pos.y}%, hsl(var(--primary) / 0.12), transparent 65%)`,
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Counts from 0 to its value the first time it scrolls into view.
 */
function StatCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  const target = parseInt(value, 10) || 0;
  const suffix = value.replace(/^\d+/, "");

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-black font-display text-primary tabular-nums tracking-tight">
        {display}
        {suffix}
      </div>
      <div className="text-xs uppercase tracking-[0.22em] font-semibold text-muted-foreground mt-2">
        {label}
      </div>
    </div>
  );
}

function Eyebrow({ children }: { children: string }) {
  return (
    <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-6 border border-primary/25">
      {children}
    </div>
  );
}

/**
 * Scroll-parallax Our Story section with counter-drifting 2013 badge
 * and crisp architectural frame.
 */
function OurStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.4,
  });

  const imgY = useTransform(smoothProgress, [0, 1], [-24, 24]);
  const imgScale = useTransform(smoothProgress, [0, 0.5, 1], [1.08, 1.0, 1.06]);
  const badgeY = useTransform(smoothProgress, [0, 1], [28, -28]);
  const lineScale = useTransform(smoothProgress, [0.1, 0.55], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 overflow-x-clip"
    >
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Narrative */}
        <motion.div
          {...rise}
          className="lg:col-span-6"
        >
          <Eyebrow>{"<Our Story/>"}</Eyebrow>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-[1.08] tracking-tight">
            Built for Scale.<br />
            <span className="text-primary italic">Trusted worldwide.</span>
          </h2>

          {/* Scroll-driven animated accent divider */}
          <motion.div
            style={{ scaleX: lineScale }}
            className="h-[2px] w-28 bg-primary origin-left mb-7"
          />

          <div className="space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            <motion.p
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.04 }}
            >
              Time Global started in 2013 as a small, focused team of engineers
              with a simple conviction: businesses shouldn't have to bend
              around their software.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              A decade later, that conviction has carried our work into 16+
              countries — custom platforms, mobile apps, and the ERP, CRM and HRM
              systems that companies quietly depend on every day.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              We've grown, but the way we work hasn't changed: small senior teams,
              direct communication, and code we're proud to put our name on.
            </motion.p>
          </div>

          {/* Crisp Mini Milestone Strip */}
          <div className="mt-8 grid grid-cols-3 border border-border bg-card divide-x divide-border">
            {[
              { k: "2013", v: "Founded" },
              { k: "16+", v: "Countries" },
              { k: "120+", v: "Shipped" },
            ].map((item, idx) => (
              <motion.div
                key={item.k}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.1 + idx * 0.07 }}
                className="p-4 text-center group hover:bg-secondary/50 transition-colors"
              >
                <div className="text-xl sm:text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                  {item.k}
                </div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-semibold text-muted-foreground mt-0.5">
                  {item.v}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Scroll-Parallax Visual Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative"
        >
          {/* Decorative offset architectural border */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-3 -right-3 w-full h-full border border-primary/30 pointer-events-none"
          />

          <div className="group relative aspect-[4/3] overflow-hidden border border-border bg-card shadow-2xl">
            <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-primary z-20 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            <motion.img
              style={{ y: imgY, scale: imgScale }}
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200"
              alt="The Time Global team collaborating"
              className="w-full h-full object-cover will-change-transform"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute top-3 left-3 px-2.5 py-1 bg-background/90 backdrop-blur-sm border border-border text-[10px] font-bold uppercase tracking-[0.18em] text-foreground">
              Karachi · Global Delivery
            </div>
          </div>

          {/* Counter-parallax Founded Badge */}
          <motion.div
            style={{ y: badgeY }}
            className="absolute -bottom-6 -left-2 sm:-left-6 px-6 py-4 bg-primary text-primary-foreground border border-primary-foreground/20 shadow-2xl will-change-transform z-20"
          >
            <div className="text-3xl sm:text-4xl font-black font-display leading-none tracking-tight">
              2013
            </div>
            <div className="text-[10px] uppercase tracking-[0.24em] font-bold opacity-85 mt-1">
              Founded
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------- Page --------------------------------- */

export default function AboutPage() {
  usePageMeta({
    title: "About Us",
    description:
      "Founded 2013 in Karachi, serving 16+ countries. Custom software, mobile apps and ERP/CRM systems — the Time Global story.",
  });

  const { data: cmsQuotes, isFallback } = useTestimonials();
  const quotes: QuoteCard[] = (
    !isFallback || cmsQuotes.length > 0 ? cmsQuotes : FALLBACK_QUOTES
  ).slice(0, 6);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">
        {/* ── Hero: Robotic & Human Hands Reach / Handshake ───────────── */}
        <AboutHandsHero />

        {/* ── Our Story (Scroll-Parallax + Milestone Strip) ────────────── */}
        <OurStorySection />

        {/* ── Mission & Vision ─────────────────────────────────────────── */}
        <section className="bg-secondary/40 dark:bg-white/[0.02] border-y border-border overflow-x-clip">
          <ScrollBand range={20} className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {[
              {
                index: "01",
                icon: Target,
                title: "Our Mission",
                body: "To empower businesses of every size with technology that removes friction — custom software, intelligent automation and systems that let people do their best work.",
              },
              {
                index: "02",
                icon: Eye,
                title: "Our Vision",
                body: "A world where geography is no barrier to world-class engineering — where a company anywhere can transform how it operates with a partner it genuinely trusts.",
              },
            ].map((m, i) => (
              <SpotlightCard
                key={m.title}
                delay={i * 0.1}
                fromX={i === 0 ? -56 : 56}
                fromRotate={i === 0 ? -1.4 : 1.4}
                className="p-8 sm:p-11"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-6 text-6xl sm:text-7xl font-black text-foreground/[0.04] group-hover:text-primary/[0.12] transition-colors duration-500 select-none"
                >
                  {m.index}
                </span>
                <div className="w-12 h-12 border border-primary/25 bg-primary/10 text-primary grid place-items-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105 transition-all duration-300">
                  <m.icon size={22} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4 tracking-tight">
                  {m.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                  {m.body}
                </p>
              </SpotlightCard>
            ))}
            </div>
          </ScrollBand>
        </section>

        {/* ── What We Do ───────────────────────────────────────────────── */}
        <section className="overflow-x-clip">
          <ScrollBand range={22} className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div {...rise} className="text-center mb-14">
            <Eyebrow>{"<What We Do/>"}</Eyebrow>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              One partner, <span className="text-primary italic">whole stack.</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => {
              const xOffset = i === 0 ? -50 : i === 1 ? -26 : i === 2 ? 26 : 50;
              const rot = i < 2 ? -1.2 : 1.2;
              return (
              <SpotlightCard
                key={s.title}
                delay={i * 0.07}
                fromX={xOffset}
                fromRotate={rot}
                className="p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-11 h-11 border border-primary/25 bg-primary/10 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:rotate-3 transition-all duration-300">
                      <s.icon size={20} />
                    </div>
                    <span className="text-xs font-bold tracking-[0.18em] text-muted-foreground/60 group-hover:text-primary transition-colors">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg mb-2.5 tracking-tight">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground group-hover:text-primary transition-colors">
                  <span>Core Capability</span>
                  <ArrowUpRight
                    size={14}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </div>
              </SpotlightCard>
              );
            })}
          </div>
          </ScrollBand>
        </section>

        {/* ── Our Values ───────────────────────────────────────────────── */}
        <section className="bg-secondary/60 dark:bg-secondary/40 text-foreground border-y border-border relative overflow-hidden">
          <ScrollBand range={20} className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative z-10">
            <motion.div {...rise} className="text-center mb-14">
              <Eyebrow>{"<Our Values/>"}</Eyebrow>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                What we won't compromise on
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VALUES.map((v, i) => (
                <SpotlightCard
                  key={v.title}
                  delay={i * 0.09}
                  fromX={i === 0 ? -52 : i === 2 ? 52 : 0}
                  fromY={i === 1 ? 46 : 16}
                  fromRotate={i === 0 ? -1.5 : i === 2 ? 1.5 : 0}
                  className="p-8 sm:p-9"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 border border-primary/25 bg-primary/10 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <v.icon size={20} />
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] text-primary/70">
                      VALUE 0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-xl mb-3 tracking-tight">
                    {v.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    {v.desc}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </ScrollBand>
        </section>

        {/* ── Why Choose Us ────────────────────────────────────────────── */}
        <section className="overflow-x-clip">
          <ScrollBand range={18} className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <motion.div {...rise} className="lg:col-span-5 lg:sticky lg:top-28">
              <Eyebrow>{"<Why Choose Us/>"}</Eyebrow>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-[1.08] tracking-tight">
                Experience you can<br />
                <span className="text-primary italic">measure in shipped work.</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md">
                Plenty of agencies can write code. Far fewer have spent a decade
                accountable for what happens after launch.
              </p>
            </motion.div>

            <div className="lg:col-span-7 space-y-5">
              {WHY_US.map((w, i) => (
                <SpotlightCard
                  key={w.title}
                  delay={i * 0.09}
                  fromX={i % 2 === 0 ? 48 : -48}
                  fromRotate={i % 2 === 0 ? 1.1 : -1.1}
                  className="p-6 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 border border-primary/25 bg-primary/10 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <CheckCircle2 size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary block mb-1">
                        0{i + 1} / Advantage
                      </span>
                      <h3 className="font-bold text-lg sm:text-xl mb-1.5 tracking-tight">
                        {w.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                        {w.desc}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
          </ScrollBand>
        </section>

        {/* ── Stats bar ────────────────────────────────────────────────── */}
        <section className="border-y border-border bg-card">
          <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative py-12 px-6 hover:bg-secondary/40 transition-colors"
              >
                <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                <StatCounter value={s.value} label={s.label} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Life at Time Global (team voices, from the admin panel) ──── */}
        <TeamMarquee />

        {/* ── Social Responsibility ────────────────────────────────────── */}
        <section className="overflow-x-clip">
          <ScrollBand range={20} className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div {...rise} className="text-center mb-14">
            <Eyebrow>{"<Giving Back/>"}</Eyebrow>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Technology with a <span className="text-primary italic">conscience</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMPACT.map((c, i) => (
              <SpotlightCard
                key={c.title}
                delay={i * 0.1}
                fromX={i === 0 ? -58 : i === 2 ? 58 : 0}
                fromY={i === 1 ? 48 : 16}
                fromRotate={i === 0 ? -1.6 : i === 2 ? 1.6 : 0}
                className="p-8 sm:p-9 text-center flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary/75 block mb-5">
                    Impact 0{i + 1}
                  </span>
                  <div className="w-14 h-14 border border-primary/25 bg-primary/10 text-primary grid place-items-center mx-auto mb-6 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300">
                    <c.icon size={24} />
                  </div>
                  <h3 className="font-bold text-xl mb-3 tracking-tight">
                    {c.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {c.desc}
                  </p>
                </div>
                <div className="mt-7 pt-4 border-t border-border/60 flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground group-hover:text-primary transition-colors">
                  <span className="w-1.5 h-1.5 bg-primary" />
                  <span>Committed Since 2013</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
          </ScrollBand>
        </section>

        {/* ── Testimonials ─────────────────────────────────────────────── */}
        <section className="bg-secondary/40 dark:bg-white/[0.02] border-y border-border overflow-x-clip">
          <ScrollBand range={20} className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <motion.div {...rise} className="text-center mb-14">
              <Eyebrow>{"<Client Voices/>"}</Eyebrow>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                In their words
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quotes.map((t, i) => {
                const col = i % 3;
                const xDir = col === 0 ? -56 : col === 2 ? 56 : 0;
                const rot = col === 0 ? -1.5 : col === 2 ? 1.5 : 0;
                return (
                <SpotlightCard
                  key={t._id ?? t.clientName}
                  delay={col * 0.09}
                  fromX={xDir}
                  fromY={col === 1 ? 46 : 16}
                  fromRotate={rot}
                  className="min-w-0 flex flex-col p-8"
                >
                  <Quote
                    size={36}
                    className="text-primary/15 group-hover:text-primary/35 transition-colors absolute top-6 right-6 pointer-events-none"
                  />

                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <span
                        key={si}
                        className={
                          si < (t.rating ?? 5)
                            ? "text-amber-400"
                            : "text-muted-foreground/30"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  <p className="text-foreground/85 leading-relaxed italic font-normal flex-1">
                    "{t.quote}"
                  </p>

                  <div className="mt-6 pt-5 border-t border-border/60 flex items-center gap-3">
                    {t.photo?.url ? (
                      <img
                        src={t.photo.url}
                        alt={t.clientName}
                        width="40"
                        height="40"
                        className="w-10 h-10 object-cover border border-border shrink-0"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-primary/10 border border-primary/25 text-primary grid place-items-center text-xs font-bold shrink-0">
                        {t.clientName
                          .split(/\s+/)
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="font-bold truncate">{t.clientName}</div>
                      <div className="text-xs text-muted-foreground mt-0.5 truncate">
                        {[t.position, t.company].filter(Boolean).join(", ")}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
                );
              })}
            </div>
          </ScrollBand>
        </section>

        {/* ── Closing CTA ──────────────────────────────────────────────── */}
        <CollaborateCTA />
      </main>

      <Footer />
    </div>
  );
}
