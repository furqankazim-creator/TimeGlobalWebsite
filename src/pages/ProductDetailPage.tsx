import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CollaborateCTA from "@/components/CollaborateCTA";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { usePageMeta } from "@/lib/usePageMeta";
import { useContactModal } from "@/hooks/use-contact-modal";
import { useProducts } from "@/lib/cms";
import NotFoundPage from "@/pages/NotFoundPage";

export default function ProductDetailPage({ slug }: { slug: string }) {
  const { data: products } = useProducts();
  const product = products.find((p) => p.slug === slug);
  const { openModal } = useContactModal();
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);

  usePageMeta({
    title: product ? `${product.name} — ${product.category}` : "Product Not Found",
    description: product?.summary || product?.tagline,
    ogImage: product?.heroImage,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveModuleIdx(0);
  }, [slug]);

  if (!product) return <NotFoundPage />;

  const otherProducts = products.filter((p) => p.slug !== product.slug);
  const safeModIdx = activeModuleIdx < product.modules.length ? activeModuleIdx : 0;
  const activeModule = product.modules[safeModIdx];

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">
        {/* Cinematic Split Hero */}
        <section className="py-16 sm:py-24 px-6 bg-secondary relative overflow-hidden border-b border-border/50">
          <HeroBackdrop />
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-6">
              <nav className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-6">
                <Link href="/products" className="inline-flex items-center gap-1 hover:text-primary transition-colors">
                  <ArrowLeft size={13} /> Products
                </Link>
                <span>/</span>
                <span className="text-primary font-bold">{product.category}</span>
              </nav>

              {product.badge && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 text-primary font-mono text-xs font-bold mb-5 border border-primary/25">
                  <Sparkles size={12} /> {product.badge}
                </span>
              )}

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] mb-5">
                {product.name}
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8">
                {product.description || product.summary || product.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openModal()}
                  className="px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2 shadow-lg shadow-primary/25 cursor-pointer"
                >
                  Book Live Product Demo <ArrowRight size={16} />
                </button>
                {product.relatedCaseStudySlug && (
                  <Link
                    href={`/work/${product.relatedCaseStudySlug}`}
                    className="px-5 py-3.5 rounded-xl bg-card border border-border hover:border-primary/50 text-sm font-semibold transition-colors inline-flex items-center gap-2"
                  >
                    View Related Case Study <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            </div>

            {/* Right: Browser-Framed Interactive Console Preview */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl overflow-hidden border border-border shadow-2xl bg-slate-950"
              >
                <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-xs font-mono text-white/60 truncate max-w-[180px] sm:max-w-none">
                      {product.name} · Live Workspace
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Production Ready
                  </span>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden">
                  {product.heroImage ? (
                    <img
                      src={product.heroImage}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-primary/25 to-slate-950" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent pointer-events-none" />
                </div>

                {product.metrics.length > 0 && (
                  <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-slate-950/95 p-4 text-center">
                    {product.metrics.slice(0, 3).map((m) => (
                      <div key={m.label} className="px-2">
                        <div className="text-lg sm:text-xl font-extrabold text-primary">{m.value}</div>
                        <div className="text-[11px] text-white/70">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Interactive Module Explorer */}
        {product.modules.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 py-16 sm:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-primary font-bold uppercase tracking-wider mb-2">
                  <Layers size={14} /> Interactive Architecture
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold">Core Platform Modules</h2>
              </div>
              <span className="text-xs font-mono text-muted-foreground">
                Select a module to inspect capabilities
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 flex flex-col gap-3">
                {product.modules.map((mod, i) => {
                  const selected = i === safeModIdx;
                  return (
                    <button
                      key={mod.title}
                      type="button"
                      onClick={() => setActiveModuleIdx(i)}
                      className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? "bg-card border-primary/60 shadow-lg shadow-primary/10"
                          : "bg-card/50 border-border hover:bg-card hover:border-primary/30"
                      }`}
                    >
                      <div className="text-[11px] font-mono text-primary font-bold mb-1">
                        MODULE {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="text-base font-bold text-foreground">{mod.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 rounded-3xl bg-card border border-border p-8 sm:p-10 shadow-lg flex flex-col justify-between">
                {activeModule && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeModule.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold mb-5">
                        <Terminal size={13} /> MODULE {String(safeModIdx + 1).padStart(2, "0")}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold mb-4">{activeModule.title}</h3>
                      <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
                        {activeModule.desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                )}

                <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono text-muted-foreground">
                    Included in {product.name} · {product.deployment || "Cloud & Private VPC"}
                  </span>
                  <button
                    type="button"
                    onClick={() => openModal()}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline cursor-pointer"
                  >
                    Request Module Walkthrough <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Capabilities, Deployment & Tech Stack */}
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid lg:grid-cols-12 gap-8">
            {product.highlights.length > 0 && (
              <div className="lg:col-span-7 p-8 rounded-3xl bg-card border border-border shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                  <ShieldCheck size={18} className="text-primary" />
                  <h3 className="text-xl font-bold">Key Capabilities &amp; Guarantees</h3>
                </div>
                <div className="space-y-3.5">
                  {product.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-3 text-foreground/90">
                      <CheckCircle2 size={17} className="text-primary shrink-0 mt-1" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className={`${product.highlights.length > 0 ? "lg:col-span-5" : "lg:col-span-12"} p-8 rounded-3xl bg-secondary/50 border border-border flex flex-col justify-between gap-6`}>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Cpu size={18} className="text-primary" />
                  <h3 className="text-xl font-bold">Deployment &amp; Tech Stack</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-5">
                  <strong>Deployment:</strong> {product.deployment || "Managed Cloud / Private VPC"}
                </p>
                {product.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {product.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-background border border-border text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {otherProducts.length > 0 && (
                <div className="pt-5 border-t border-border/60">
                  <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
                    Explore Other Platforms
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {otherProducts.map((op) => (
                      <Link
                        key={op.slug}
                        href={`/products/${op.slug}`}
                        className="px-3 py-1.5 rounded-lg bg-card border border-border hover:border-primary/50 text-xs font-semibold transition-colors"
                      >
                        {op.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <CollaborateCTA />
      </main>

      <Footer />
    </div>
  );
}
