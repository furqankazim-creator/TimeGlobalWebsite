import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers, Sparkles, Terminal } from "lucide-react";
import { useProducts } from "@/lib/cms";
import { useContactModal } from "@/hooks/use-contact-modal";

export default function ProductShowcase() {
  const { data: products } = useProducts();
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageTab, setStageTab] = useState<"capabilities" | "modules">("capabilities");
  const { openModal } = useContactModal();

  const safeIndex = activeIndex < products.length ? activeIndex : 0;
  const active = products[safeIndex];
  if (!active) return null;

  return (
    <section className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[520px] h-[520px] bg-primary/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold mb-4 border border-primary/20">
              <Sparkles size={13} />
              <span>{"<Our Products/>"}</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] mb-4">
              Flagship Platforms{" "}
              <span className="text-primary italic">Ready to Deploy.</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Beyond custom builds, explore our battle-tested software products engineered for ERP, private AI, fleet dispatch, and FinTech billing.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card hover:border-primary/50 hover:text-primary text-sm font-semibold transition-all shrink-0 self-start md:self-auto"
          >
            View All Products <ArrowRight size={15} />
          </Link>
        </div>

        {/* Interactive Split Product Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Interactive Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {products.map((product, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={product.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden cursor-pointer ${
                    isSelected
                      ? "bg-card border-primary/60 shadow-lg shadow-primary/10"
                      : "bg-card/40 border-border/60 hover:bg-card/80 hover:border-border"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeProductIndicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-primary"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary">
                      {product.category}
                    </span>
                    {product.metrics[0] && (
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-muted text-muted-foreground">
                        {product.metrics[0].value} {product.metrics[0].label}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-1">{product.name}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {product.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Live Product Console */}
          <div className="lg:col-span-7 rounded-3xl border border-border/80 bg-card/90 backdrop-blur-xl overflow-hidden shadow-2xl flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col h-full"
              >
                {/* Console Top Bar + Image Preview */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-950 border-b border-border/60">
                  {active.heroImage ? (
                    <img
                      src={active.heroImage}
                      alt={active.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-primary/20 to-slate-950" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-black/30" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-xs font-mono text-primary font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      {active.badge || active.category}
                    </span>
                    {active.deployment && (
                      <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/85 truncate max-w-[220px]">
                        {active.deployment}
                      </span>
                    )}
                  </div>

                  {/* Floating Metrics Strip */}
                  {active.metrics.length > 0 && (
                    <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 sm:gap-3">
                      {active.metrics.slice(0, 3).map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/15 px-3 py-2 text-center"
                        >
                          <div className="text-sm sm:text-base font-extrabold text-primary">{m.value}</div>
                          <div className="text-[10px] sm:text-[11px] text-white/75 truncate">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Console Body */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <h3 className="text-2xl font-bold text-foreground">{active.name}</h3>
                      <div className="inline-flex rounded-lg bg-muted p-1 border border-border/60">
                        <button
                          type="button"
                          onClick={() => setStageTab("capabilities")}
                          className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors inline-flex items-center gap-1 cursor-pointer ${
                            stageTab === "capabilities"
                              ? "bg-background text-foreground shadow-sm"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <Terminal size={12} /> Highlights
                        </button>
                        <button
                          type="button"
                          onClick={() => setStageTab("modules")}
                          className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors inline-flex items-center gap-1 cursor-pointer ${
                            stageTab === "modules"
                              ? "bg-background text-foreground shadow-sm"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <Layers size={12} /> Core Modules
                        </button>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
                      {active.summary}
                    </p>

                    {stageTab === "capabilities" ? (
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {active.highlights.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/90">
                            <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid sm:grid-cols-2 gap-3">
                        {active.modules.map((mod) => (
                          <div
                            key={mod.title}
                            className="p-3 rounded-xl bg-background/70 border border-border/60"
                          >
                            <div className="text-xs font-bold text-foreground mb-1">{mod.title}</div>
                            <div className="text-[11px] text-muted-foreground leading-relaxed">{mod.desc}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Action Footer */}
                  <div className="pt-5 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={`/products/${active.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
                      >
                        View {active.name} Details <ArrowRight size={15} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openModal()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border hover:border-primary/50 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Request Demo
                      </button>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground hidden sm:inline">
                      {active.techStack.slice(0, 3).join(" · ")}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
