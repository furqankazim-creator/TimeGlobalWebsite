import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, ShieldCheck,
  Zap, TrendingUp, Layers, Globe, Cpu, Sparkles,
  Share2, Check, X, Maximize2, ChevronLeft, ChevronRight
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CollaborateCTA from "@/components/CollaborateCTA";
import { CtaButton } from "@/components/ui/cta-button";
import { usePageMeta } from "@/lib/usePageMeta";
import { useProjects, getStaticProject, type CmsImage } from "@/lib/cms";
import { useContactModal } from "@/hooks/use-contact-modal";
import { toast } from "@/hooks/use-toast";
import { ProjectInteractiveShowcase } from "@/components/ProjectInteractiveShowcase";
import { JsonLd } from "@/components/JsonLd";
import { trackViewCaseStudy } from "@/lib/tracking";

type FullProject = {
  _id: string;
  title: string;
  slug: string;
  client: string;
  category: string;
  techStack: string[];
  metrics?: { value: string; label: string }[];
  liveUrl: string;
  problem: string;
  solution: string;
  result: string;
  coverImage: CmsImage | null;
  clientLogo: CmsImage | null;
  gallery: CmsImage[];
};

import { API_BASE as BASE } from "@/lib/api-base";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200";

const PROSE =
  "text-[15px] sm:text-base leading-[1.8] text-foreground/85 font-normal " +
  "[&_p]:mb-5 [&_p]:leading-[1.8] " +
  "[&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-foreground [&_h3]:mt-9 [&_h3]:mb-3 [&_h3]:tracking-tight " +
  "[&_ul]:list-none [&_ul]:pl-0 [&_ul]:mb-6 [&_ul]:space-y-2.5 " +
  "[&_li]:relative [&_li]:pl-5 [&_li]:text-foreground/85 " +
  "[&_li]:before:content-[''] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[0.65em] [&_li]:before:w-1.5 [&_li]:before:h-1.5 [&_li]:before:bg-primary " +
  "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary/80 " +
  "[&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:bg-secondary/60 [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:my-6 [&_blockquote]:italic [&_blockquote]:text-foreground/90";

function CaseStudyChapter({
  id,
  step,
  label,
  subtitle,
  icon: Icon,
  body,
  index,
}: {
  id: string;
  step: string;
  label: string;
  subtitle: string;
  icon: any;
  body: string;
  index: number;
}) {
  if (!body?.trim()) return null;
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 py-10 sm:py-12 border-t border-border/80 first:border-t-0 first:pt-0"
    >
      <div className="flex items-start gap-4 mb-6">
        <div className="w-11 h-11 shrink-0 border border-border bg-secondary/70 flex items-center justify-center text-primary">
          <Icon size={18} />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              {step}
            </span>
            <span className="w-6 h-[1px] bg-primary/40" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {label}
            </span>
          </div>
          <h2 className="text-2xl sm:text-[26px] font-bold text-foreground tracking-tight leading-snug">
            {subtitle}
          </h2>
        </div>
      </div>

      <div
        className={`pl-0 sm:pl-[60px] ${PROSE}`}
        dangerouslySetInnerHTML={{ __html: body }}
      />
    </motion.section>
  );
}

export default function ProjectPage({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { openModal } = useContactModal();

  const staticFallback = getStaticProject(slug);

  const { data: project, isLoading, error } = useQuery({
    queryKey: ["cms", "project", slug],
    queryFn: async (): Promise<FullProject> => {
      // 1. Check live admin backend API
      try {
        const res = await fetch(`${BASE}/api/v1/public/projects/${slug}`, { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          if (json.data) {
            const mergedData: FullProject = {
              ...json.data,
              liveUrl: json.data.liveUrl || staticFallback?.liveUrl || "",
              metrics:
                json.data.metrics && json.data.metrics.length > 0
                  ? json.data.metrics
                  : staticFallback?.metrics || [],
              gallery:
                json.data.gallery && json.data.gallery.length >= 2
                  ? json.data.gallery
                  : staticFallback?.gallery && staticFallback.gallery.length > 0
                  ? staticFallback.gallery
                  : json.data.gallery || [],
            };
            try {
              localStorage.setItem(`tg_project_${slug}`, JSON.stringify(mergedData));
            } catch {}
            return mergedData;
          }
        }
      } catch {}

      // 2. Check previously cached admin work
      try {
        const cached = localStorage.getItem(`tg_project_${slug}`);
        if (cached) return JSON.parse(cached);
      } catch {}

      // 3. Fallback to rich static project library
      if (staticFallback) return staticFallback as unknown as FullProject;

      throw new Error(`Project not found (${slug})`);
    },
    initialData: () => {
      try {
        const cached = localStorage.getItem(`tg_project_${slug}`);
        if (cached) return JSON.parse(cached);
      } catch {}
      return (staticFallback as unknown as FullProject) || undefined;
    },
    staleTime: 0,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    retry: 1,
  });

  const { data: allProjects } = useProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : allProjects[0];

  const lightboxImages: { url: string; alt: string }[] = project
    ? [
        ...(project.coverImage?.url
          ? [{ url: project.coverImage.url, alt: project.coverImage.alt || project.title }]
          : []),
        ...(project.gallery || []).map((img: CmsImage, i: number) => ({
          url: img.url,
          alt: img.alt || `${project.title} showcase ${i + 1}`,
        })),
      ]
    : [];

  usePageMeta({
    title: project?.title ? `${project.title} — Case Study` : "Case Study",
    description: project?.client
      ? `${project.title} — an enterprise case study for ${project.client}.`
      : undefined,
    ogImage: project?.coverImage?.url || undefined,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setLightboxIndex(null);
    if (project?.title) {
      trackViewCaseStudy(slug, project.title);
    }
  }, [slug, project?.title]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxImages.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + lightboxImages.length) % lightboxImages.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, lightboxImages.length]);

  const copyUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast({ title: "Case study link copied to clipboard!" });
    setTimeout(() => setCopied(false), 2000);
  };

  const chapterLinks = project
    ? [
        project.problem?.trim() ? { id: "chapter-challenge", step: "01", label: "The Challenge" } : null,
        project.solution?.trim() ? { id: "chapter-solution", step: "02", label: "Our Solution" } : null,
        project.result?.trim() ? { id: "chapter-outcomes", step: "03", label: "Impact & Outcomes" } : null,
        project.gallery?.length > 0 ? { id: "chapter-gallery", step: "04", label: "Visual Showcase" } : null,
      ].filter(Boolean) as { id: string; step: string; label: string }[]
    : [];

  const displayMetrics =
    project?.metrics && project.metrics.length > 0
      ? project.metrics.slice(0, 3)
      : [
          { label: "Performance", value: "3x Faster Delivery" },
          { label: "Reliability", value: "99.98% System Uptime" },
          { label: "Efficiency", value: "Cloud Cost Reduction" },
        ];

  const metricAccents = [
    { icon: TrendingUp, bar: "bg-primary", iconBg: "bg-primary/10 text-primary border-primary/25" },
    { icon: ShieldCheck, bar: "bg-emerald-500", iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25" },
    { icon: Zap, bar: "bg-teal-500", iconBg: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/25" },
  ];

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col">
      {project && (
        <JsonLd
          schema={{
            type: "BreadcrumbList",
            items: [
              { name: "Home", url: "https://timeglobaltech.com/" },
              { name: "Work", url: "https://timeglobaltech.com/work" },
              { name: project.title, url: `https://timeglobaltech.com/work/${slug}` },
            ],
          }}
        />
      )}
      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">
        {isLoading && (
          <div className="max-w-3xl mx-auto px-6 py-32 text-center">
            <div className="inline-block animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mb-4" />
            <p className="text-muted-foreground text-sm tracking-wide">Loading case study…</p>
          </div>
        )}

        {error && (
          <div className="max-w-xl mx-auto px-6 py-32 text-center">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">
              &lt;404 /&gt;
            </span>
            <h1 className="text-3xl font-bold mb-3">Case study not found</h1>
            <p className="text-muted-foreground mb-8 text-sm">
              It may have been unpublished or its address updated.
            </p>
            <CtaButton href="/work">
              <ArrowLeft size={16} /> All work
            </CtaButton>
          </div>
        )}

        {project && (
          <article>
            {/* Editorial Architectural Hero */}
            <header className="relative bg-secondary/50 dark:bg-secondary/30 border-b border-border text-foreground pt-12 sm:pt-16 pb-16 sm:pb-24 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-emerald-400 to-transparent" />
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-24 right-1/4 w-[520px] h-[520px] bg-primary/[0.06] rounded-full blur-[140px]" />
              </div>

              <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Breadcrumb */}
                  <nav className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-8">
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-1.5 hover:text-primary transition-colors font-semibold uppercase tracking-[0.14em]"
                    >
                      <ArrowLeft size={13} /> Our Work
                    </Link>
                    <span className="opacity-40">/</span>
                    <span className="text-primary font-bold uppercase tracking-[0.14em]">
                      {project.category.replace("-", " ")}
                    </span>
                  </nav>

                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                    <div className="max-w-4xl">
                      <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/30 bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-[0.18em] mb-5">
                        <Sparkles size={12} /> &lt;Case Study/&gt;
                      </div>

                      <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-black leading-[1.08] tracking-tight text-foreground">
                        {project.title}
                      </h1>

                      {project.client && (
                        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                          <span>
                            Client:{" "}
                            <span className="text-foreground font-semibold">
                              {project.client}
                            </span>
                          </span>
                          <span className="hidden sm:inline-block w-1 h-1 bg-border" />
                          <span className="capitalize">
                            Domain:{" "}
                            <span className="text-foreground font-semibold">
                              {project.category.replace("-", " ")}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Crisp Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={copyUrl}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-card border border-border text-xs font-bold uppercase tracking-[0.12em] text-foreground hover:border-primary/60 hover:text-primary transition-colors"
                      >
                        {copied ? <Check size={14} className="text-primary" /> : <Share2 size={14} />}
                        <span>{copied ? "Copied" : "Share"}</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-[0.12em] hover:opacity-95 transition-opacity"
                        >
                          <span>Live Site</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            </header>

            {/* Hero Cover Frame */}
            {project.coverImage?.url && (
              <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-14 relative z-20">
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setLightboxIndex(0)}
                  className="group relative border border-border bg-card overflow-hidden cursor-pointer shadow-xl"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary z-10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                  <img
                    src={project.coverImage.url}
                    alt={project.coverImage.alt || project.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMG;
                    }}
                    className="w-full aspect-[16/9] lg:aspect-[21/9] object-cover group-hover:scale-[1.02] transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-background/90 backdrop-blur-md border border-border text-[11px] font-bold uppercase tracking-[0.14em] text-foreground flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={12} className="text-primary" /> Enlarge View
                  </div>
                </motion.div>
              </div>
            )}

            {/* KPI Impact Strip */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 border border-border bg-card divide-y sm:divide-y-0 sm:divide-x divide-border">
                {displayMetrics.map((m: { value: string; label: string }, idx: number) => {
                  const style = metricAccents[idx % metricAccents.length];
                  const Icon = style.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.15 + idx * 0.08 }}
                      className="group relative p-6 flex items-center gap-4 hover:bg-secondary/40 transition-colors"
                    >
                      <div
                        className={`absolute top-0 left-0 right-0 h-[2px] ${style.bar} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300`}
                      />
                      <div
                        className={`w-12 h-12 shrink-0 border flex items-center justify-center ${style.iconBg}`}
                      >
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground block mb-0.5">
                          {m.label}
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-foreground tracking-tight block truncate">
                          {m.value}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Two-Column Editorial Narrative + Sticky Metadata */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Left Column: Chapters */}
                <div className="lg:col-span-8">
                  <CaseStudyChapter
                    id="chapter-challenge"
                    step="01"
                    label="The Challenge"
                    subtitle="Background & Problem Statement"
                    icon={Zap}
                    body={project.problem}
                    index={0}
                  />

                  <CaseStudyChapter
                    id="chapter-solution"
                    step="02"
                    label="Our Solution"
                    subtitle="Architecture, Strategy & Execution"
                    icon={Cpu}
                    body={project.solution}
                    index={1}
                  />

                  <CaseStudyChapter
                    id="chapter-outcomes"
                    step="03"
                    label="Impact & Outcomes"
                    subtitle="Quantifiable Results Delivered"
                    icon={TrendingUp}
                    body={project.result}
                    index={2}
                  />

                  {/* Interactive telemetry, architecture HUD, and delivery matrix */}
                  <div className="mt-6">
                    <ProjectInteractiveShowcase project={project} />
                  </div>
                </div>

                {/* Right Column: Sticky Sidebar */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                  {/* Chapter Index */}
                  {chapterLinks.length > 0 && (
                    <div className="border border-border bg-card p-6">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground block mb-4">
                        On This Page
                      </span>
                      <nav className="space-y-1">
                        {chapterLinks.map((ch) => (
                          <a
                            key={ch.id}
                            href={`#${ch.id}`}
                            className="flex items-center justify-between py-2 px-3 text-sm text-foreground/80 hover:text-primary hover:bg-secondary/60 border-l-2 border-transparent hover:border-primary transition-all"
                          >
                            <span className="flex items-center gap-3">
                              <span className="text-[11px] font-bold text-primary">
                                {ch.step}
                              </span>
                              <span className="font-medium">{ch.label}</span>
                            </span>
                            <ArrowUpRight size={13} className="opacity-50" />
                          </a>
                        ))}
                      </nav>
                    </div>
                  )}

                  {/* Project Specifications Card */}
                  <div className="border border-border bg-card relative overflow-hidden">
                    <div className="h-[2px] w-full bg-primary" />
                    <div className="p-6 sm:p-7">
                      <h3 className="font-bold text-sm uppercase tracking-[0.14em] mb-6 pb-4 border-b border-border flex items-center gap-2 text-foreground">
                        <Layers size={15} className="text-primary" /> Project Details
                      </h3>

                      <div className="space-y-5 text-sm">
                        {project.client && (
                          <div className="flex items-start justify-between gap-4 pb-4 border-b border-border/60">
                            <span className="text-xs text-muted-foreground uppercase tracking-[0.14em] font-semibold">
                              Client
                            </span>
                            <span className="font-semibold text-foreground text-right">
                              {project.client}
                            </span>
                          </div>
                        )}

                        <div className="flex items-start justify-between gap-4 pb-4 border-b border-border/60">
                          <span className="text-xs text-muted-foreground uppercase tracking-[0.14em] font-semibold">
                            Category
                          </span>
                          <span className="font-semibold text-foreground capitalize text-right">
                            {project.category.replace("-", " ")}
                          </span>
                        </div>

                        {project.techStack?.length > 0 && (
                          <div>
                            <span className="text-xs text-muted-foreground uppercase tracking-[0.14em] font-semibold block mb-3">
                              Tech Stack
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {project.techStack.map((tech: string) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-1 bg-secondary border border-border text-[11px] font-semibold text-foreground/90"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {project.liveUrl && (
                          <div className="pt-4 border-t border-border/60">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-secondary hover:bg-muted border border-border text-xs font-bold uppercase tracking-[0.12em] text-foreground transition-colors"
                            >
                              <Globe size={14} className="text-primary" />
                              <span>Visit Live Platform</span>
                              <ExternalLink size={12} className="text-muted-foreground" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Consultation Callout Box */}
                  <div className="border border-primary/30 bg-primary/[0.06] dark:bg-primary/[0.08] p-6 sm:p-7 relative">
                    <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-primary" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary block mb-2">
                      Start a Conversation
                    </span>
                    <h4 className="font-bold text-lg text-foreground leading-snug mb-2">
                      Building something similar?
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-5">
                      Let's discuss architecture, timeline, and how we can ship a tailored solution for your team.
                    </p>
                    <button
                      type="button"
                      onClick={openModal}
                      className="w-full py-3 px-4 bg-primary text-primary-foreground font-bold text-xs uppercase tracking-[0.12em] hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
                    >
                      <span>Start Your Project</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </aside>
              </div>
            </div>

            {/* Visual Showcase Gallery */}
            {project.gallery?.length > 0 && (
              <section
                id="chapter-gallery"
                className="scroll-mt-20 bg-secondary/40 border-t border-border py-16 sm:py-20"
              >
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary block mb-2">
                        04 — Visual Showcase
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                        Interface & Product Architecture
                      </h3>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {project.gallery.length} Captures
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    {project.gallery.map((img: CmsImage, i: number) => {
                      const lbIndex = (project.coverImage?.url ? 1 : 0) + i;
                      return (
                        <motion.div
                          key={`${img.url}-${i}`}
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
                          onClick={() => setLightboxIndex(lbIndex)}
                          className="group relative border border-border bg-card overflow-hidden cursor-pointer"
                        >
                          <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary z-10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                          <img
                            src={img.url}
                            alt={img.alt || `${project.title} showcase ${i + 1}`}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = FALLBACK_IMG;
                            }}
                            className="w-full aspect-[16/10] object-cover group-hover:scale-[1.04] transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute top-3 left-3 px-2 py-0.5 bg-background/90 border border-border text-[10px] font-bold tracking-[0.16em] text-foreground">
                            {String(i + 1).padStart(2, "0")}
                          </div>
                          <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="px-4 py-2 bg-background text-foreground border border-border text-xs font-bold uppercase tracking-[0.12em] flex items-center gap-2">
                              <Maximize2 size={13} className="text-primary" /> Enlarge
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* Image Lightbox Modal */}
            <AnimatePresence>
              {lightboxIndex !== null && lightboxImages[lightboxIndex] && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setLightboxIndex(null)}
                  className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
                >
                  <button
                    type="button"
                    data-keep-radius="true"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close preview"
                    className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <X size={18} />
                  </button>

                  {lightboxImages.length > 1 && (
                    <>
                      <button
                        type="button"
                        data-keep-radius="true"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex(
                            (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length
                          );
                        }}
                        aria-label="Previous image"
                        className="absolute left-4 sm:left-6 w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        type="button"
                        data-keep-radius="true"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxIndex((lightboxIndex + 1) % lightboxImages.length);
                        }}
                        aria-label="Next image"
                        className="absolute right-4 sm:right-6 w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}

                  <div
                    className="flex flex-col items-center max-w-6xl w-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={lightboxImages[lightboxIndex].url}
                      alt={lightboxImages[lightboxIndex].alt}
                      className="max-w-full max-h-[82vh] object-contain border border-white/15 shadow-2xl"
                    />
                    <div className="mt-4 flex items-center gap-4 text-xs text-white/75">
                      <span className="font-bold text-white">
                        {lightboxIndex + 1} / {lightboxImages.length}
                      </span>
                      <span className="truncate max-w-md">
                        {lightboxImages[lightboxIndex].alt}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Next Case Study Navigation */}
            {nextProject && nextProject.slug && nextProject.slug !== slug && (
              <section className="border-t border-border bg-card">
                <Link
                  href={`/work/${nextProject.slug}`}
                  className="group block max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-5 min-w-0">
                      {nextProject.coverImage?.url && (
                        <div className="hidden sm:block w-32 h-20 shrink-0 border border-border overflow-hidden bg-secondary">
                          <img
                            src={nextProject.coverImage.url}
                            alt={nextProject.title}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = FALLBACK_IMG;
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary block mb-1.5">
                          Up Next Case Study
                        </span>
                        <h4 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors truncate">
                          {nextProject.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {nextProject.client ? `Client: ${nextProject.client}` : "Explore full engineering breakdown"}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-2 px-6 py-3 bg-secondary group-hover:bg-primary group-hover:text-primary-foreground border border-border group-hover:border-primary text-xs font-bold uppercase tracking-[0.12em] transition-all shrink-0 self-start md:self-center">
                      <span>Read Case Study</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </section>
            )}

            <CollaborateCTA />
          </article>
        )}
      </main>

      <Footer />
    </div>
  );
}
