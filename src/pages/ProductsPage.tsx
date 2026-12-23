import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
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
import { HeroBackdrop } from "@/components/HeroBackdrop";
import CollaborateCTA from "@/components/CollaborateCTA";
import { usePageMeta } from "@/lib/usePageMeta";
import { useContactModal } from "@/hooks/use-contact-modal";
import { useProducts } from "@/lib/cms";

export default function ProductsPage() {
  usePageMeta({
    title: "Software Products & Enterprise Platforms",
    description:
      "Explore Time Global Tech flagship platforms: TimeFlow ERP, DataGuard AI, DispatchPulse, and VaultPay Core.",
  });

  const { data: products } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeSubTabs, setActiveSubTabs] = useState<Record<string, "highlights" | "modules">>({});
  const { openModal } = useContactModal();

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category).filter(Boolean)))];

  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="pt-24 pb-20 px-6 relative bg-secondary overflow-hidden border-b border-border/50">
          <HeroBackdrop />
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-lg bg-primary/10 text-primary font-mono text-sm font-bold mb-8 border border-primary/20"
            >
              {"<Our Products/>"}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-bold mb-8 leading-[1.05] tracking-tight"
            >
              Enterprise Platforms <br />
              <span className="text-primary italic">Ready to Scale.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
            >
              Modular, production-proven software products engineered by Time Global Tech — deployable as turnkey solutions or tailored to your exact workflows.
            </motion.p>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="max-w-7xl mx-auto px-6 pt-12 sm:pt-16">
          <div className="rounded-2xl bg-card/80 border border-border p-4 backdrop-blur-md shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                      : "bg-background/70 border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Showing <strong className="text-foreground">{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "platform" : "platforms"}
            </span>
          </div>
        </section>

        {/* Alternating Interactive Bento Showcase Rows */}
        <section className="max-w-7xl mx-auto px-6 py-12 sm:py-16 space-y-12 sm:space-y-16">
          {filtered.map((product, idx) => {
            const isReversed = idx % 2 === 1;
            const currentTab = activeSubTabs[product.slug] ?? "highlights";

            return (
              <motion.article
                key={product.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55 }}
                className="group relative rounded-[2rem] border border-border bg-card shadow-lg hover:shadow-2xl hover:border-primary/45 transition-all duration-300 overflow-hidden"
              >
                {/* Subtle ambient glow */}
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/10 rounded-full blur-[110px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="grid lg:grid-cols-12 gap-0 items-stretch">
                  {/* Visual Preview Console Stage */}
                  <div
                    className={`lg:col-span-6 p-5 sm:p-7 bg-secondary/40 dark:bg-slate-950/60 flex flex-col justify-between border-b lg:border-b-0 ${
                      isReversed ? "lg:order-2 lg:border-l border-border" : "lg:border-r border-border"
                    }`}
                  >
                    {/* Browser-style top chrome */}
                    <div className="rounded-2xl overflow-hidden border border-border/80 bg-slate-950 shadow-xl">
                      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/95 border-b border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                          <span className="ml-2 text-[11px] font-mono text-white/60 truncate">
                            app.timeglobaltech.com/{product.slug}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> LIVE
                        </span>
                      </div>

                      <div className="relative aspect-[16/10] overflow-hidden">
                        {product.heroImage ? (
                          <img
                            src={product.heroImage}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-primary/25 to-slate-950" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

                        {/* Floating KPI Strip inside Console */}
                        {product.metrics.length > 0 && (
                          <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-2">
                            {product.metrics.slice(0, 3).map((m) => (
                              <div
                                key={m.label}
                                className="rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/15 px-2.5 py-2 text-center"
                              >
                                <div className="text-sm sm:text-base font-extrabold text-primary">{m.value}</div>
                                <div className="text-[10px] text-white/75 truncate">{m.label}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Deployment & Tech Stack Footer */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                        <ShieldCheck size={14} className="text-primary" />
                        {product.deployment || "Cloud / Private VPC"}
                      </span>
                      {product.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {product.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-md bg-background border border-border text-[11px] font-mono text-foreground/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Interactive Content & Switcher Column */}
                  <div
                    className={`lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6 ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-black text-primary/45">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-bold border border-primary/20">
                            {product.category}
                          </span>
                          {product.badge && (
                            <span className="px-2.5 py-1 rounded-full bg-muted text-foreground text-[11px] font-semibold inline-flex items-center gap-1">
                              <Sparkles size={11} className="text-primary" /> {product.badge}
                            </span>
                          )}
                        </div>
                      </div>

                      <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {product.name}
                      </h2>

                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {product.summary || product.tagline}
                      </p>

                      {/* Mini Interactive Switcher: Highlights vs Modules */}
                      {(product.highlights.length > 0 || product.modules.length > 0) && (
                        <div>
                          <div className="inline-flex rounded-xl bg-muted p-1 border border-border mb-4">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveSubTabs((prev) => ({ ...prev, [product.slug]: "highlights" }))
                              }
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                                currentTab === "highlights"
                                  ? "bg-background text-foreground shadow-sm"
                                  : "text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              <Terminal size={12} className="text-primary" /> Key Capabilities
                            </button>
                            {product.modules.length > 0 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveSubTabs((prev) => ({ ...prev, [product.slug]: "modules" }))
                                }
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                                  currentTab === "modules"
                                    ? "bg-background text-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground"
                                }`}
                              >
                                <Layers size={12} className="text-primary" /> Core Modules ({product.modules.length})
                              </button>
                            )}
                          </div>

                          {currentTab === "highlights" ? (
                            <div className="space-y-2.5">
                              {product.highlights.slice(0, 4).map((h) => (
                                <div key={h} className="flex items-start gap-2.5 text-sm text-foreground/90">
                                  <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                                  <span>{h}</span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="grid sm:grid-cols-2 gap-2.5">
                              {product.modules.slice(0, 4).map((m) => (
                                <div
                                  key={m.title}
                                  className="p-3 rounded-xl bg-secondary/50 dark:bg-background/60 border border-border/70"
                                >
                                  <div className="text-xs font-bold text-foreground mb-1 flex items-center gap-1.5">
                                    <Cpu size={12} className="text-primary shrink-0" />
                                    <span className="truncate">{m.title}</span>
                                  </div>
                                  <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                                    {m.desc}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Action Bar */}
                    <div className="pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={`/products/${product.slug}`}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
                        >
                          Launch Product Page <ArrowRight size={15} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openModal()}
                          className="px-4 py-2.5 rounded-xl border border-border hover:border-primary/50 text-xs font-semibold text-foreground transition-colors cursor-pointer"
                        >
                          Book Live Demo
                        </button>
                      </div>
                      {product.relatedCaseStudySlug && (
                        <Link
                          href={`/work/${product.relatedCaseStudySlug}`}
                          className="text-xs font-mono text-primary hover:underline"
                        >
                          Case Study →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </section>

        {/* Deployment & Licensing Options */}
        <section className="py-16 sm:py-20 px-6 bg-secondary/40 border-y border-border/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold block mb-2">
                Flexible Rollout
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                Deploy Your Way — Cloud, Private VPC, or Full IP
              </h2>
              <p className="text-muted-foreground">
                Every Time Global Tech platform can be launched as a managed SaaS, hosted inside your own AWS/Azure VPC, or customized with full source-code ownership.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Managed Cloud Launch",
                  badge: "2–4 Weeks",
                  desc: "Fastest path to production with automated backups, SSL, monitoring, and 99.9% uptime SLA.",
                },
                {
                  title: "Private VPC Deployment",
                  badge: "SOC 2 Ready",
                  desc: "Run inside your own AWS, GCP, or Azure account so sensitive financial and AI data never leaves your perimeter.",
                },
                {
                  title: "Custom Tailoring + Source IP",
                  badge: "100% Ownership",
                  desc: "Extend any platform module around your proprietary workflows with zero per-seat SaaS lock-in.",
                },
              ].map((opt) => (
                <div key={opt.title} className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-primary/10 text-primary font-mono text-xs font-bold mb-3">
                    {opt.badge}
                  </span>
                  <h3 className="text-xl font-bold mb-2">{opt.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{opt.desc}</p>
                </div>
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
