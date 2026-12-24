import { motion, useInView, AnimatePresence } from "framer-motion";
import { usePageMeta } from "@/lib/usePageMeta";
import { useProjects, type CmsProject } from "@/lib/cms";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesGrid from "@/components/ServicesGrid";
import TeamSnapshot from "@/components/TeamSnapshot";
import Awards from "@/components/Awards";
import FAQ from "@/components/FAQ";
import CollaborateCTA from "@/components/CollaborateCTA";
import WorkDropsHero from "@/components/WorkDropsHero";
import { ProjectCard, type ProjectCardProps } from "@/components/ProjectCard";
import { Search, Filter, ArrowRight, Rocket, Users, Globe, CalendarCheck } from "lucide-react";

 
// ─── Project image placeholders (swap for real imports once you have the files) ─
const aviva        = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1024&q=80"; // CRM / analytics dashboard
const aidify       = "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1024&q=80"; // AI / recommendation engine
const bnp          = "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1024&q=80"; // mobile banking app
const brainly      = "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1024&q=80"; // edtech code & learning platform
const caliber      = "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1024&q=80"; // candidate scoring & analytics dashboard
const brainlyTutor = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1024&q=80"; // 1-on-1 tutoring web platform
const fitly        = "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1024&q=80"; // fitness telemetry & route tracker

gsap.registerPlugin(ScrollTrigger);

// ─── Stats ────────────────────────────────────────────────────────────────────

const STATS = [
  { value: "120+", label: "Projects Shipped" },
  { value: "40+", label: "Global Clients" },
  { value: "98%", label: "Client Retention" },
  { value: "12+", label: "Years Delivering" },
];

// ─── Case Studies ─────────────────────────────────────────────────────────────

import { STATIC_PROJECTS } from "@/data/staticContent";

// ─── Projects ─────────────────────────────────────────────────────────────────

const SOFTWARE_APP_IMAGES: Record<string, string> = {
  // CMS Slugs - Authentic images matched to each client, website, and industry
  "toyotasure-used-car-portal": "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=1200",
  "orgpyur-technologies-mvp-governance-audit": "/assets/projects/orgpyur-creative-card.jpg",
  "ontario-tennis-association": "/assets/projects/Ontario_Tennis_Association_Case_Study_Updated-img-2.webp",
  "amz-properties-dubai": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200",
  "apta-enterprise-architecture": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200",
  "colliborate-tax-workspace": "/assets/projects/colliborate-case-study-img-1.jpg",
  "tampa-property-choice": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
  "qtt-canada-fleet-dispatch": "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&q=80&w=1200",
  "mpc-enterprise-erp": "/assets/projects/mpc-case-study-img-2.jpg",
  "denbeaux-law-firm-portal": "/assets/projects/denbeaux-law-firm-case-study-img-2.jpg",
  "culinabot-robotics": "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=1200",
  "thank-you-plaque-ecommerce": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1200",
  "mattressland-uk-retail": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200",
  "infotex-brand-identity": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
  "dairy-farm-automation": "/assets/projects/dairy-farm-case-study-img-2.jpg",
  "reccon-engineering-profile": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200",
  "rh-care-usa-motion": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200",
  "alstom-railops-fleet-operations": "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=1200",
  "barkat-foundation-donor-portal": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200",
  "pcm-tool-cost-management-portal": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200",

  // Keywords
  alstom: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=1200",
  barkat: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200",
  pcm: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200",
  orgpyur: "/assets/projects/orgpyur-creative-card.jpg",
  toyota: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=1200",
  tennis: "/assets/projects/Ontario_Tennis_Association_Case_Study_Updated-img-2.webp",
  ontario: "/assets/projects/Ontario_Tennis_Association_Case_Study_Updated-img-2.webp",
  amz: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200",
  apta: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200",
  colliborate: "/assets/projects/colliborate-case-study-img-1.jpg",
  tampa: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
  taxi: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&q=80&w=1200",
  poultry: "/assets/projects/mpc-case-study-img-2.jpg",
  denbeaux: "/assets/projects/denbeaux-law-firm-case-study-img-2.jpg",
  culinabot: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=1200",
  plaque: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1200",
  mattressland: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1200",
  infotex: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200",
  dairy: "/assets/projects/dairy-farm-case-study-img-2.jpg",
  reccon: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200",
};

const GENERIC_UNSPLASH_IDS = [
  "photo-1576091160550-2173dba999ef",
  "photo-1518770660439-4636190af475",
  "photo-1441986300917-64674bd600d8",
  "photo-1519003722824-194d4455a60c",
  "photo-1593941707882-a5bba14938c7",
  "photo-1563013544-824ae1b704d3",
  "photo-1560518883-ce09059eeffa",
  "photo-1601584115197-04ecc0da31d7",
  "photo-1542838132-92c53300491e",
  "photo-1523240795612-9a054b0db644",
];

function getProjectImage(p: CmsProject): string {
  const slugKey = (p.slug ?? "").toLowerCase();
  const clientKey = (p.client ?? "").toLowerCase();
  if (SOFTWARE_APP_IMAGES[slugKey]) return SOFTWARE_APP_IMAGES[slugKey];
  if (SOFTWARE_APP_IMAGES[clientKey]) return SOFTWARE_APP_IMAGES[clientKey];
  for (const [key, appImg] of Object.entries(SOFTWARE_APP_IMAGES)) {
    if (slugKey.includes(key) || clientKey.includes(key) || p.title.toLowerCase().includes(key)) {
      return appImg;
    }
  }
  const url = p.coverImage?.url ?? "";
  if (url && !GENERIC_UNSPLASH_IDS.some((id) => url.includes(id))) {
    return url;
  }
  return "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200";
}

function isWideCard(i: number, total: number): boolean {
  // 7-card cycle across 3 rows:
  // Row A: [Wide(2), Normal(1)] -> i % 7 === 0 is wide
  // Row B: [Normal(1), Wide(2)] -> i % 7 === 3 is wide
  // Row C: [Normal(1), Normal(1), Normal(1)] -> 3 cards in row!
  // If the last row of the list has 2 items left (total % 7 === 6), make the second-to-last item wide so the final row is also 100% full (2 + 1 = 3).
  if (total % 7 === 6 && i === total - 2) return true;
  if (total % 7 === 5 && i === total - 1) return true;
  const mod = i % 7;
  return mod === 0 || mod === 3;
}

/** CMS project → the ProjectCard shape this page already renders. */
function toProjectCard(p: CmsProject, i: number, arr?: CmsProject[]): Omit<ProjectCardProps, "index"> {
  const categoryTag = p.category ? p.category.replace("-", " ") : "";
  const techTags = p.techStack ?? [];
  const total = arr ? arr.length : STATIC_PROJECTS.length;
  return {
    image: getProjectImage(p),
    title: p.title,
    description: p.client ? `${p.client} — ${categoryTag}` : p.title,
    tags: [categoryTag, ...techTags].filter(Boolean),
    technologies: techTags,
    liveUrl: `/work/${p.slug}`,
    wide: isWideCard(i, total),
  };
}

const fallbackProjects: Omit<ProjectCardProps, "index">[] = STATIC_PROJECTS.map(toProjectCard);

// ─── AnimatedCounter ──────────────────────────────────────────────────────────

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const numericPart = parseFloat(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9.]/g, "");
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = numericPart;
    const duration = 1600;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * end;
      setDisplay((current % 1 === 0 ? Math.floor(current) : current.toFixed(0)) + suffix);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, numericPart, suffix]);

  return <span ref={ref}>{display}</span>;
}

// ─── WorkPage ─────────────────────────────────────────────────────────────────

export default function WorkPage() {
  usePageMeta({ title: "Our Work", description: "Case studies with real numbers: platforms, apps and systems we designed, built and shipped." });

  // Published projects from the admin panel replace the bundled samples;
  // the bundled ones only cover an empty or unreachable CMS.
  const { data: cmsProjects, isFallback } = useProjects();
  const shownProjects =
    (cmsProjects && (!isFallback || cmsProjects.length > 0)) ? cmsProjects.map(toProjectCard) : fallbackProjects;

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Web", "Mobile", "Custom Software", "E-Commerce", "FinTech", "AI"];

  const filteredProjects = shownProjects.filter((p) => {
    const matchesCat =
      selectedCategory === "All" ||
      (p.tags ?? []).some((t) => t.toLowerCase().includes(selectedCategory.toLowerCase())) ||
      (p.technologies ?? []).some((tech) => tech.toLowerCase().includes(selectedCategory.toLowerCase()));
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.technologies ?? []).some((tech) => tech.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-[100dvh] w-full flex flex-col bg-background font-sans text-foreground overflow-x-hidden">
        <div className="h-[72px] shrink-0" />

        <main id="main-content" className="flex-1" ref={containerRef}>

          {/* 1. HERO (Drops-style 7-Card Stepped Interactive Showcase) */}
          <WorkDropsHero />

          {/* 2. STATS (Matches StoriesPage Elevated Architectural KPI Cards) */}
          <section className="py-16 sm:py-20 border-y border-border/60 bg-secondary/40 relative overflow-hidden">
            <div className="relative z-10 max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { value: "120", suffix: "+", label: "Projects Delivered", icon: <Rocket size={20} /> },
                  { value: "98", suffix: "%", label: "Client Retention Rate", icon: <Users size={20} /> },
                  { value: "16", suffix: "+", label: "Countries Served", icon: <Globe size={20} /> },
                  { value: "13", suffix: "+", label: "Years in Business", icon: <CalendarCheck size={20} /> },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative p-6 sm:p-8 bg-card border border-border hover:border-primary/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl overflow-hidden"
                  >
                    {/* Animated emerald top bar sliding in on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-[3px] w-0 bg-gradient-to-r from-primary via-emerald-400 to-teal-300 group-hover:w-full transition-all duration-500 ease-out"
                    />

                    {/* Top Row: Icon Badge + Index Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 bg-primary/10 border border-primary/25 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-105">
                        {stat.icon}
                      </div>
                      <span className="font-mono text-xs font-bold text-muted-foreground/45 group-hover:text-primary/70 transition-colors">
                        0{i + 1}
                      </span>
                    </div>

                    {/* Animated Counter Number */}
                    <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground flex items-baseline">
                      <AnimatedCounter value={stat.value} />
                      <span className="text-primary">{stat.suffix}</span>
                    </div>

                    {/* Label */}
                    <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-muted-foreground mt-2">
                      {stat.label}
                    </div>

                    {/* Bottom Animated Progress Line */}
                    <div className="mt-5 h-[2px] w-full bg-border/60 overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: "left" }}
                        className="h-full w-full bg-gradient-to-r from-primary to-emerald-400"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

        

          {/* 4. SELECTED WORK (Modern Animated Portfolio Showcase) */}
          <section id="selected-work" className="scroll-mt-24 py-20 sm:py-28 px-6 border-t border-border/50 bg-background">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="inline-flex w-fit items-center gap-2 border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-primary mb-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    {"<Our Work/>"}
                  </div>
                  <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] mb-3">
                    Products we&apos;ve built,
                    <br />
                    <span className="text-primary italic">loved worldwide.</span>
                  </h2>
                  <p className="font-sans text-muted-foreground max-w-xl text-sm sm:text-base leading-relaxed">
                    A curated portfolio of case studies, platforms, and AI architectures shipped for ambitious teams globally.
                  </p>
                </motion.div>

                {/* Crisp Architectural Search Input */}
                <div className="relative w-full md:w-80">
                  <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by client or tech..."
                    className="w-full h-11 pl-10 pr-16 rounded-none bg-card border border-border hover:border-foreground/40 text-sm focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-semibold px-2 py-1 bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Liquid-Slide Category Filter Dock (layoutId + live project counts) */}
              <div className="mb-10">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-border/60 mb-4">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                    <Filter size={13} className="text-primary" />
                    <span>Filter by Discipline</span>
                  </div>
                  <motion.span
                    key={`${selectedCategory}-${filteredProjects.length}`}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-mono text-muted-foreground"
                  >
                    <span className="text-foreground font-bold">{filteredProjects.length}</span>{" "}
                    {filteredProjects.length === 1 ? "project" : "projects"}
                    {selectedCategory !== "All" && (
                      <span className="text-primary font-semibold"> in {selectedCategory}</span>
                    )}
                  </motion.span>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1.5 px-1 bg-secondary/45 border border-border/75">
                  {categories.map((cat) => {
                    const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
                    const count =
                      cat === "All"
                        ? shownProjects.length
                        : shownProjects.filter(
                            (p) =>
                              (p.tags ?? []).some((t) => t.toLowerCase().includes(cat.toLowerCase())) ||
                              (p.technologies ?? []).some((tech) => tech.toLowerCase().includes(cat.toLowerCase()))
                          ).length;
                    return (
                      <button
                        key={cat}
                        type="button"
                        data-keep-radius="true"
                        onClick={() => setSelectedCategory(cat)}
                        className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap select-none ${
                          isActive
                            ? "text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="workActiveCategory"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-primary shadow-[0_6px_18px_-6px_hsl(var(--primary)/0.65)]"
                          />
                        )}
                        <span className="relative z-10">{cat}</span>
                        <span
                          className={`relative z-10 text-[10px] font-mono px-1.5 py-0.5 leading-none transition-colors ${
                            isActive
                              ? "bg-black/15 text-primary-foreground font-bold"
                              : "bg-background/80 text-muted-foreground border border-border/60"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Projects Grid with AnimatePresence Cross-Fade */}
              {filteredProjects.length === 0 ? (
                <div className="border border-dashed border-border p-14 text-center bg-card/40 my-8">
                  <p className="font-display text-lg font-bold mb-1">No projects found</p>
                  <p className="text-sm text-muted-foreground mb-5">
                    No projects match &ldquo;{searchQuery}&rdquo; under {selectedCategory}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="px-5 py-2.5 bg-primary text-primary-foreground text-xs font-semibold cursor-pointer"
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedCategory}-${searchQuery}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:grid-flow-row-dense"
                  >
                    {filteredProjects.map((p, i) => (
                      <ProjectCard
                        key={p.title}
                        index={i}
                        {...p}
                        wide={isWideCard(i, filteredProjects.length)}
                      />
                    ))}
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </section>

          {/* 6. TEAM SNAPSHOT */}
          <TeamSnapshot />

          {/* 7. TESTIMONIALS */}

          {/* 8. AWARDS */}
          <Awards />

          {/* 9. BLOG PREVIEW */}

          {/* 10. FAQ */}
          <FAQ />

          {/* 11. CTA */}
          <CollaborateCTA />

        </main>

        <Footer />
      </div>
    </>
  );
}