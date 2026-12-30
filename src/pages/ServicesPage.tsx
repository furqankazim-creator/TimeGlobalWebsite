import { useEffect, useState } from "react";
import { Link } from "wouter";
import { usePageMeta } from "@/lib/usePageMeta";
import { JsonLd } from "@/components/JsonLd";
import { useContactModal } from "@/hooks/use-contact-modal";
import { useServices } from "@/lib/cms";
import { SERVICE_PAGES } from "@/data/servicePages";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import Services from "@/components/Services";
import ServicesAccordionShowcase from "@/components/ServicesAccordionShowcase";
import DeliveryRoadmapWave from "@/components/DeliveryRoadmapWave";
import TechStackShowcase from "@/components/TechStackShowcase";
import ServicesIsometricHero from "@/components/ServicesIsometricHero";
import BlogPreview from "@/components/BlogPreview";
import CollaborateCTA from "@/components/CollaborateCTA";
import {
  Code2, Smartphone, Cpu, Cloud, Rocket, Clock, ShieldCheck, Zap,
  ArrowRight, CheckCircle2, HeartHandshake, Compass, Layers, Check, MessageSquare,
  Database, FlaskConical, Plus, Minus
} from "lucide-react";
import { 
  SiReact, SiNextdotjs, SiNodedotjs, SiPython, SiTypescript, 
  SiJavascript, SiGo, SiSwift, SiKotlin, SiFlutter, 
  SiDocker, SiKubernetes, SiPostgresql, SiMongodb, SiOpenai,
  SiTensorflow, SiPytorch, SiHuggingface, SiLangchain, SiAnthropic,
  SiPandas, SiNumpy, SiScikitlearn, SiJupyter,
  SiTailwindcss, SiVuedotjs, SiRedux, SiVite,
  SiExpress, SiGraphql, SiNestjs, SiRedis, SiLaravel,
  SiFirebase, SiJetpackcompose, SiAndroid, SiIonic
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

type TechCategory = "all" | "frontend" | "backend" | "cloud" | "mobile" | "ai";

interface TechItem {
  icon: React.ComponentType<{ size?: number; color?: string; className?: string }>;
  label: string;
  color: string;
  category: TechCategory;
}

const TECH_LIST: TechItem[] = [
  { icon: SiReact, label: "React", color: "#61DAFB", category: "frontend" },
  { icon: SiNextdotjs, label: "Next.js", color: "#ffffff", category: "frontend" },
  { icon: SiTypescript, label: "TypeScript", color: "#3178C6", category: "frontend" },
  { icon: SiJavascript, label: "JavaScript", color: "#F7DF1E", category: "frontend" },
  { icon: SiTailwindcss, label: "Tailwind CSS", color: "#06B6D4", category: "frontend" },
  { icon: SiVuedotjs, label: "Vue.js", color: "#4FC08D", category: "frontend" },
  { icon: SiRedux, label: "Redux", color: "#764ABC", category: "frontend" },
  { icon: SiVite, label: "Vite", color: "#646CFF", category: "frontend" },
  { icon: SiNodedotjs, label: "Node.js", color: "#339933", category: "backend" },
  { icon: SiPython, label: "Python", color: "#3776AB", category: "backend" },
  { icon: SiGo, label: "Go", color: "#00ADD8", category: "backend" },
  { icon: SiPostgresql, label: "PostgreSQL", color: "#336791", category: "backend" },
  { icon: SiMongodb, label: "MongoDB", color: "#47A248", category: "backend" },
  { icon: SiExpress, label: "Express", color: "#ffffff", category: "backend" },
  { icon: SiNestjs, label: "NestJS", color: "#E0234E", category: "backend" },
  { icon: SiGraphql, label: "GraphQL", color: "#E10098", category: "backend" },
  { icon: SiRedis, label: "Redis", color: "#DC382D", category: "backend" },
  { icon: SiLaravel, label: "Laravel", color: "#FF2D20", category: "backend" },
  { icon: FaAws, label: "AWS", color: "#FF9900", category: "cloud" },
  { icon: SiDocker, label: "Docker", color: "#2496ED", category: "cloud" },
  { icon: SiKubernetes, label: "Kubernetes", color: "#326CE5", category: "cloud" },
  { icon: SiSwift, label: "Swift", color: "#FA7343", category: "mobile" },
  { icon: SiKotlin, label: "Kotlin", color: "#7F52FF", category: "mobile" },
  { icon: SiFlutter, label: "Flutter", color: "#02569B", category: "mobile" },
  { icon: SiJetpackcompose, label: "Jetpack Compose", color: "#4285F4", category: "mobile" },
  { icon: SiAndroid, label: "Android", color: "#3DDC84", category: "mobile" },
  { icon: SiIonic, label: "Ionic", color: "#3880FF", category: "mobile" },
  { icon: SiFirebase, label: "Firebase", color: "#FFCA28", category: "mobile" },
  { icon: SiOpenai, label: "OpenAI", color: "#00A67E", category: "ai" },
  { icon: SiAnthropic, label: "Claude / Anthropic", color: "#ffffff", category: "ai" },
  { icon: SiTensorflow, label: "TensorFlow", color: "#FF6F00", category: "ai" },
  { icon: SiPytorch, label: "PyTorch", color: "#EE4C2C", category: "ai" },
  { icon: SiHuggingface, label: "Hugging Face", color: "#FFD21E", category: "ai" },
  { icon: SiLangchain, label: "LangChain", color: "#ffffff", category: "ai" },
  { icon: SiScikitlearn, label: "scikit-learn", color: "#F7931E", category: "ai" },
  { icon: SiPandas, label: "Pandas", color: "#ffffff", category: "ai" },
  { icon: SiNumpy, label: "NumPy", color: "#ffffff", category: "ai" },
  { icon: SiJupyter, label: "Jupyter", color: "#F37626", category: "ai" },
];

const FAQS = [
  {
    q: "How does Time Global Tech save time and cost on software development?",
    a: "We implement automated CI/CD pipelines, reusable component libraries, and AI-assisted engineering workflows that cut repetitive development work and accelerate delivery — with most MVPs shipping in 4–8 weeks.",
  },
  {
    q: "Do you offer post-launch support and ongoing maintenance after deployment?",
    a: "Absolutely. Every engagement includes post-launch monitoring, performance tuning, security patching, and a dedicated support channel or retainer team as your platform scales.",
  },
  {
    q: "Can your engineers work directly with our existing internal development team?",
    a: "Yes. Our senior engineers integrate seamlessly into your existing Jira, Slack, Git, and sprint workflows, providing full-stack, cloud, mobile, or AI expertise where it is needed most.",
  },
  {
    q: "Can you integrate AI automation or LLM agents into our existing ERP or CRM?",
    a: "Yes. We build custom AI workflows, chatbots, document intelligence pipelines, and autonomous agents that connect securely to existing ERP, CRM, database, and API systems without disrupting live operations.",
  },
];

const CLAY_STYLES: Record<string, { bg: string; shadow: string; border: string }> = {
  blue: {
    bg: "linear-gradient(145deg, #60a5fa 0%, #2563eb 55%, #1d4ed8 100%)",
    shadow: "0 10px 24px -6px rgba(37, 99, 235, 0.55), inset 0 2px 3px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(0,0,0,0.22)",
    border: "rgba(147,197,253,0.45)",
  },
  purple: {
    bg: "linear-gradient(145deg, #c084fc 0%, #7c3aed 55%, #5b21b6 100%)",
    shadow: "0 10px 24px -6px rgba(124, 58, 237, 0.55), inset 0 2px 3px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(0,0,0,0.22)",
    border: "rgba(216,180,254,0.45)",
  },
  emerald: {
    bg: "linear-gradient(145deg, #34d399 0%, #059669 55%, #047857 100%)",
    shadow: "0 10px 24px -6px rgba(5, 150, 105, 0.55), inset 0 2px 3px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(0,0,0,0.22)",
    border: "rgba(110,231,183,0.45)",
  },
  amber: {
    bg: "linear-gradient(145deg, #fcd34d 0%, #f59e0b 55%, #d97706 100%)",
    shadow: "0 10px 24px -6px rgba(245, 158, 11, 0.55), inset 0 2px 3px rgba(255,255,255,0.5), inset 0 -4px 6px rgba(0,0,0,0.2)",
    border: "rgba(253,230,138,0.5)",
  },
  cyan: {
    bg: "linear-gradient(145deg, #22d3ee 0%, #0891b2 55%, #0e7490 100%)",
    shadow: "0 10px 24px -6px rgba(8, 145, 178, 0.55), inset 0 2px 3px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(0,0,0,0.22)",
    border: "rgba(103,232,249,0.45)",
  },
  rose: {
    bg: "linear-gradient(145deg, #fb7185 0%, #e11d48 55%, #be123c 100%)",
    shadow: "0 10px 24px -6px rgba(225, 29, 72, 0.55), inset 0 2px 3px rgba(255,255,255,0.45), inset 0 -4px 6px rgba(0,0,0,0.22)",
    border: "rgba(253,164,175,0.45)",
  },
};

function ClayIcon3D({
  tone,
  children,
}: {
  tone: keyof typeof CLAY_STYLES;
  children: React.ReactNode;
}) {
  const s = CLAY_STYLES[tone] || CLAY_STYLES.emerald;
  return (
    <div
      style={{
        background: s.bg,
        boxShadow: s.shadow,
        borderColor: s.border,
      }}
      className="relative w-14 h-14 rounded-2xl border flex items-center justify-center text-white shrink-0 group-hover:-translate-y-1 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300"
    >
      {/* Subtle top specular gloss */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-2 right-2 h-[6px] rounded-full bg-white/30 blur-[1px]"
      />
      <div className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)]">
        {children}
      </div>
    </div>
  );
}

const DETAILED_SERVICES = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    desc: "We transform complex business requirements into high-performance digital solutions. Our motive is to eliminate technical friction and save your team valuable time through intelligent automation.",
    icon: <Code2 className="w-7 h-7 text-white" />,
    tone: "blue" as const,
    badge: "Core Service",
    features: ["Enterprise Architecture", "Legacy System Modernization", "API Integration & GraphQL", "Full-stack Web Applications"],
    gradient: "from-blue-500/10 via-blue-500/5 to-transparent border-blue-500/20",
    metric: { value: "4–8 wks", label: "To First Release" },
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Innovation",
    desc: "Creating seamless mobile experiences that keep your users engaged. We focus on performance and intuitive UX, ensuring your product stands out in a crowded market.",
    icon: <Smartphone className="w-7 h-7 text-white" />,
    tone: "purple" as const,
    badge: "Cross-Platform",
    features: ["iOS & Android Native Apps", "React Native & Flutter Solutions", "Progressive Web Apps (PWA)", "App Store Optimization & CI/CD"],
    gradient: "from-purple-500/10 via-purple-500/5 to-transparent border-purple-500/20",
    metric: { value: "1 Codebase", label: "iOS + Android" },
  },
  {
    slug: "ai-solutions",
    title: "AI & Machine Learning",
    desc: "Harnessing the power of AI to drive smarter decision-making. We build models that automate repetitive tasks, allowing you to focus on high-level strategic goals.",
    icon: <Cpu className="w-7 h-7 text-white" />,
    tone: "emerald" as const,
    badge: "Next-Gen",
    features: ["Predictive Analytics & Forecasting", "Natural Language Processing (LLMs)", "Autonomous Workflows & Agents", "Custom Model Fine-tuning"],
    gradient: "from-emerald-500/10 via-emerald-500/5 to-transparent border-emerald-500/20",
    metric: { value: "40%", label: "Avg. Workload Reduction" },
  },
  {
    slug: "erp-and-enterprise-platforms",
    title: "Cloud & DevOps Excellence",
    desc: "Optimizing your infrastructure for maximum uptime and scalability. Our cloud solutions are engineered to save costs and time through automated deployment pipelines.",
    icon: <Cloud className="w-7 h-7 text-white" />,
    tone: "amber" as const,
    badge: "Infrastructure",
    features: ["AWS / Azure / GCP Cloud Migration", "Kubernetes Orchestration", "Zero-Downtime CI/CD Pipelines", "Automated Security Auditing & SOC2"],
    gradient: "from-amber-500/10 via-amber-500/5 to-transparent border-amber-500/20",
    metric: { value: "99.9%", label: "Uptime SLA" },
  },
  {
    slug: "web-development",
    title: "Data Engineering & Analytics",
    desc: "Turning scattered, siloed data into a single source of truth. We design pipelines and warehouses that make reporting fast and decisions evidence-based.",
    icon: <Database className="w-7 h-7 text-white" />,
    tone: "cyan" as const,
    badge: "Data Platform",
    features: ["ETL / ELT Pipeline Design", "Data Warehousing & Lakehouses", "Real-time Dashboards & BI", "Governance & Data Quality"],
    gradient: "from-cyan-500/10 via-cyan-500/5 to-transparent border-cyan-500/20",
    metric: { value: "Real-time", label: "Reporting Latency" },
  },
  {
    slug: "it-consulting",
    title: "Quality Assurance & Testing",
    desc: "Shipping fast only pays off if it's also stable. Our QA practice embeds automated and manual testing into every sprint so regressions never reach production.",
    icon: <FlaskConical className="w-7 h-7 text-white" />,
    tone: "rose" as const,
    badge: "Reliability",
    features: ["Automated Regression Suites", "Load & Performance Testing", "Security & Penetration Testing", "Manual Exploratory QA"],
    gradient: "from-rose-500/10 via-rose-500/5 to-transparent border-rose-500/20",
    metric: { value: "0", label: "Critical Bugs Shipped" },
  },
];

function resolveServiceDetailSlug(title: string, cmsSlug?: string, fallbackSlug = "custom-software-development"): string {
  if (cmsSlug && SERVICE_PAGES.some((s) => s.slug === cmsSlug)) return cmsSlug;
  const t = title.toLowerCase();
  if (t.includes("mobile") || t.includes("app")) return "mobile-app-development";
  if (t.includes("web") || t.includes("data")) return "web-development";
  if (t.includes("ai") || t.includes("machine") || t.includes("automation")) return "ai-solutions";
  if (t.includes("erp") || t.includes("enterprise") || t.includes("cloud") || t.includes("devops")) return "erp-and-enterprise-platforms";
  if (t.includes("consult") || t.includes("qa") || t.includes("testing") || t.includes("audit")) return "it-consulting";
  if (t.includes("custom") || t.includes("software")) return "custom-software-development";
  return fallbackSlug;
}

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Discovery & Architecture",
    timeframe: "Week 1",
    desc: "We analyze your business goals, deconstruct system bottlenecks, and produce a bulletproof architectural blueprint and sprint plan.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Rapid Prototyping",
    timeframe: "Weeks 2-3",
    desc: "Interactive prototypes and core system wireframes give stakeholders an immediate visual model with validated user feedback loops.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Production Engineering",
    timeframe: "Weeks 4-8",
    desc: "Test-driven development, automated CI/CD pipelines, and rigorous QA ensure enterprise-grade security and uncompromising speed.",
    icon: Rocket,
  },
  {
    step: "04",
    title: "Scale & SLA Support",
    timeframe: "Continuous",
    desc: "Full observability, automated cloud scaling, and 24/7 technical oversight to keep your platform running at peak velocity.",
    icon: ShieldCheck,
  },
];

const VALUE_PROPS = [
  {
    icon: <Clock className="w-6 h-6 text-primary" />,
    title: "Time-Saving Motive",
    desc: "We architect systems that automate manual workflows, saving your business thousands of man-hours."
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Rapid Execution",
    desc: "Our 'Learn-Build-Iterate' loop ensures your product reaches the market faster without compromising quality."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    title: "Precision Engineering",
    desc: "Every line of code is written with long-term stability and security in mind, reducing future maintenance time."
  }
];

export default function ServicesPage() {
  usePageMeta({ title: "Services", description: "Web and mobile development, cloud and DevOps, AI and enterprise automation — one partner for the whole stack." });

  const { data: cmsServices, isFallback } = useServices();

  const activeServices = (!isFallback || cmsServices.length > 0)
    ? cmsServices.map((cs, idx) => {
        const match = DETAILED_SERVICES.find(
          (d) => d.title.toLowerCase().includes(cs.title.toLowerCase()) || cs.title.toLowerCase().includes(d.title.toLowerCase())
        ) || DETAILED_SERVICES[idx % DETAILED_SERVICES.length];

        return {
          slug: resolveServiceDetailSlug(cs.title, cs.slug, match.slug),
          title: cs.title,
          desc: cs.shortDescription || cs.fullDescription || match.desc,
          icon: match.icon,
          tone: match.tone,
          badge: match.badge,
          features: match.features,
          gradient: match.gradient,
          metric: match.metric,
        };
      })
    : DETAILED_SERVICES;

  const [selectedCategory, setSelectedCategory] = useState<TechCategory>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { openModal } = useContactModal();

  const { scrollYProgress } = useScroll();
  const scrollBarScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const CAPABILITY_TICKER = [
    "Custom Software",
    "AI Agents & LLMs",
    "React & Next.js",
    "Mobile Apps",
    "Enterprise ERP / CRM",
    "Cloud & Kubernetes",
    "UI / UX Design Systems",
    "Automated QA",
    "Data Engineering",
    "API & GraphQL",
  ];

  const filteredTech = selectedCategory === "all"
    ? TECH_LIST
    : TECH_LIST.filter(t => t.category === selectedCategory);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <JsonLd
        schema={{
          type: "FAQPage",
          items: FAQS.map((f) => ({ question: f.q, answer: f.a })),
        }}
      />
      <Navbar />
      <div className="h-[72px] shrink-0" />
      {/* Live emerald scroll-progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollBarScale }}
        className="fixed top-[72px] left-0 right-0 h-[2.5px] bg-gradient-to-r from-primary via-emerald-400 to-teal-400 origin-left z-30 pointer-events-none"
      />

      <main id="main-content" className="flex-1">
        {/* Hero Section — 2-Column with Animated Isometric Tech Ecosystem */}
        <ServicesIsometricHero onSchedule={() => openModal()} />

        {/* Value Props */}
        <section className="py-16 border-y border-border/60 bg-card/40 overflow-x-clip">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {VALUE_PROPS.map((prop, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i === 0 ? -42 : i === 2 ? 42 : 0, y: i === 1 ? 30 : 10 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex gap-4 p-6 bg-card border border-border hover:border-primary/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                <div className="shrink-0 w-12 h-12 bg-primary/10 flex items-center justify-center border border-primary/25 group-hover:bg-primary/20 transition-colors">
                  {prop.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1.5 tracking-tight">{prop.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{prop.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Smooth Capability Ticker Strip */}
        <div className="relative w-full overflow-hidden border-b border-border bg-secondary/40 dark:bg-secondary/20 py-3.5 select-none group">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-background to-transparent z-10" />
          <motion.div
            className="flex items-center gap-8 whitespace-nowrap w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          >
            {[...CAPABILITY_TICKER, ...CAPABILITY_TICKER].map((label, i) => (
              <span
                key={`${label}-${i}`}
                className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors"
              >
                <span className="w-1.5 h-1.5 bg-primary shrink-0" />
                {label}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Detailed Services Pillars — Restored Original 3-Column Grid */}
        <section id="services-breakdown" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background border-b border-border overflow-x-clip">
          <div className="max-w-[1400px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-4 border border-primary/25">
                {"<Core Capabilities/>"}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-5 tracking-tight">
                Engineered for Maximum Impact
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                We combine deep technical craft with business intuition, delivering full-lifecycle systems built to scale seamlessly.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((srv, idx) => {
                const col = idx % 3;
                const xDir = col === 0 ? -40 : col === 2 ? 40 : 0;
                return (
                  <Link key={srv.title} href={`/services/${srv.slug}`} className="block h-full group">
                    <motion.div
                      initial={{ opacity: 0, x: xDir, y: col === 1 ? 30 : 12 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: false, amount: 0.14 }}
                      transition={{ duration: 0.55, delay: col * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -5 }}
                      className={`h-full p-7 sm:p-8 bg-card border transition-colors duration-300 hover:border-primary/60 flex flex-col justify-between cursor-pointer relative overflow-hidden ${srv.gradient}`}
                    >
                      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <ClayIcon3D tone={srv.tone}>{srv.icon}</ClayIcon3D>
                          <span className="text-[11px] font-bold uppercase tracking-[0.14em] px-3 py-1 bg-primary/10 text-primary border border-primary/25">
                            {srv.badge}
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors tracking-tight">
                          {srv.title}
                        </h3>
                        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                          {srv.desc}
                        </p>

                        <div className="space-y-2.5 mb-8">
                          {srv.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-2.5 text-sm font-medium">
                              <Check className="w-4 h-4 text-primary shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-5 border-t border-border/60 flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-primary flex items-center gap-1.5 shrink-0">
                          Explore Service
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="text-right">
                          <div className="text-sm font-bold text-foreground leading-none">{srv.metric.value}</div>
                          <div className="text-[11px] text-muted-foreground mt-1">{srv.metric.label}</div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tech Stack Showcase with Liquid-Slide Tabs & Brand Hover Glow */}
        <TechStackShowcase />

        {/* What We Offer Accordion + Roadmap placed right before <consulting insights> */}
        <ServicesAccordionShowcase
          services={activeServices.map((s) => ({
            slug: s.slug,
            title: s.title,
            desc: s.desc,
            badge: s.badge,
            features: s.features,
            metric: s.metric,
          }))}
        />
        <DeliveryRoadmapWave />

        {/* Existing Interactive Services Module (<consulting insights>) */}
        <Services />

        {/* Success Metrics / Impact */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-x-clip">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-5 border border-primary/25">
                {"<Partnership/>"}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight tracking-tight">
                Your Partner in <br /><span className="text-primary italic">Continuous Growth.</span>
              </h2>
              <div className="space-y-5">
                <div className="group flex gap-4 p-5 bg-card border border-border hover:border-primary/50 transition-colors">
                  <div className="shrink-0 w-11 h-11 bg-primary/10 border border-primary/25 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">98% Client Satisfaction</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">Long-term partnerships built on trust and consistent delivery of excellent work.</p>
                  </div>
                </div>
                <div className="group flex gap-4 p-5 bg-card border border-border hover:border-primary/50 transition-colors">
                  <div className="shrink-0 w-11 h-11 bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-500">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Strategic Tech Alignment</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">We don't just build; we consult to ensure your tech stack saves time and scales with your business.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card border border-border p-7 sm:p-9 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/60">
                <h3 className="text-2xl font-bold tracking-tight">Service Delivery FAQ</h3>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  0{FAQS.length} Answers
                </span>
              </div>
              <div className="divide-y divide-border/70">
                {FAQS.map((faq, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setOpenFaq(isOpen ? null : i);
                          }
                        }}
                        className="flex items-center justify-between gap-4 cursor-pointer group py-1"
                      >
                        <h5
                          className={`font-bold text-sm sm:text-base transition-colors ${
                            isOpen ? "text-primary" : "text-foreground group-hover:text-primary"
                          }`}
                        >
                          {faq.q}
                        </h5>
                        <span
                          className={`w-7 h-7 shrink-0 border flex items-center justify-center transition-colors ${
                            isOpen
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-secondary/60 text-muted-foreground group-hover:border-primary/50 group-hover:text-primary"
                          }`}
                        >
                          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                        </span>
                      </div>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="text-muted-foreground text-sm leading-relaxed pt-3 pr-8">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        <BlogPreview />

        <CollaborateCTA />
      </main>
      <Footer />
    </div>
  );
}

