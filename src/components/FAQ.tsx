import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Plus, Minus, ArrowRight, HelpCircle } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";

type FaqCategory = "all" | "delivery" | "tech" | "support";

const FAQS: { q: string; a: string; category: Exclude<FaqCategory, "all"> }[] = [
  {
    category: "delivery",
    q: "How long does a typical engagement take?",
    a: "Most projects run 4–12 weeks depending on scope and complexity. We start with a discovery phase (2–3 days) to fully understand your requirements, then move into architecture and build phases with weekly demos to keep you in the loop.",
  },
  {
    category: "delivery",
    q: "What engagement and pricing models do you offer?",
    a: "We offer fixed-scope MVP builds, dedicated agile sprint squads, and ongoing engineering retainers — always starting with a clear written scope, milestone timeline, and NDA protection before any work begins.",
  },
  {
    category: "tech",
    q: "Can you integrate AI automation or LLMs into our existing ERP or CRM?",
    a: "Yes. We build custom AI workflows, chatbots, document intelligence pipelines, and autonomous agents that connect securely to your existing ERP, CRM, databases, and APIs with zero disruption to live operations.",
  },
  {
    category: "support",
    q: "Do you offer ongoing support after launch?",
    a: "Yes. All engagements include post-launch monitoring, performance tuning, and a dedicated support channel for production issues. We can also provide retainer agreements for ongoing development and optimization.",
  },
  {
    category: "tech",
    q: "What's your team composition like?",
    a: "We assemble custom teams based on your project's needs — typically 2–8 engineers plus a dedicated project manager. Our teams span full-stack developers, cloud architects, product designers, and DevOps specialists.",
  },
  {
    category: "tech",
    q: "Do you work with legacy systems or only greenfield projects?",
    a: "Both. We're experienced with major rewrites and migrations of monolithic systems. Several of our case studies involve migrating from legacy tech stacks to modern architectures — always with zero downtime.",
  },
  {
    category: "delivery",
    q: "How do you communicate progress?",
    a: "Through weekly demos, daily standups, and a shared project dashboard. Transparency is foundational to how we work — no surprises, ever.",
  },
  {
    category: "tech",
    q: "What's your tech stack flexibility?",
    a: "High. We work across the full spectrum: React, Vue, Angular on frontend; Node.js, Python, Go, Java on backend; AWS, GCP, Azure for cloud; and more. We choose tools based on what's right for your problem, not what we prefer.",
  },
];

const CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: "all", label: "All Questions" },
  { id: "delivery", label: "Delivery & Pricing" },
  { id: "tech", label: "Tech & AI" },
  { id: "support", label: "Support" },
];

export default function FAQ() {
  const [category, setCategory] = useState<FaqCategory>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const visibleFaqs =
    category === "all" ? FAQS : FAQS.filter((f) => f.category === category);

  const selectCategory = (id: FaqCategory) => {
    setCategory(id);
    setOpenIndex(0);
  };

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-secondary/25 border-t border-border/60 relative overflow-x-clip">
      <JsonLd
        schema={{
          type: "FAQPage",
          items: FAQS.map((f) => ({ question: f.q, answer: f.a })),
        }}
      />

      <div className="max-w-[1400px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Sticky Column: Header + Quick Contact Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 lg:sticky lg:top-28"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/25 text-primary font-mono text-xs font-bold uppercase tracking-[0.18em] mb-5">
            <HelpCircle size={13} />
            <span>Common Questions</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.06] mb-4 text-foreground">
            Frequently asked{" "}
            <span className="text-primary italic">questions</span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed mb-7">
            Clear answers about timelines, AI integration, teams, and ongoing support.
          </p>

          <div className="group relative p-6 bg-card border border-border overflow-hidden">
            <div className="h-[2px] w-full bg-gradient-to-r from-primary via-emerald-400 to-transparent absolute top-0 left-0" />
            <p className="font-display text-base font-bold text-foreground mb-1.5">
              Still have a question?
            </p>
            <p className="font-sans text-xs text-muted-foreground leading-relaxed mb-4">
              Speak directly with an engineering lead — average response under 24 hours.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition"
            >
              <span>Ask Our Team</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Filter Tabs + Architectural Accordion */}
        <div className="lg:col-span-8 space-y-5">
          {/* Liquid-Slide Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = category === cat.id;
              return (
                <div
                  key={cat.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => selectCategory(cat.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectCategory(cat.id);
                    }
                  }}
                  className={`relative px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] border cursor-pointer select-none transition-colors ${
                    isActive
                      ? "text-primary-foreground border-primary"
                      : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="faqActiveCategory"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 bg-primary -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="divide-y divide-border border border-border bg-card"
            >
              {visibleFaqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={faq.q}
                    className={`relative transition-colors ${
                      isOpen ? "bg-primary/[0.035]" : "hover:bg-secondary/35"
                    }`}
                  >
                    {/* Left Emerald Active Indicator Bar */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-0 inset-y-0 w-[3px] bg-primary transition-transform duration-300 origin-top ${
                        isOpen ? "scale-y-100" : "scale-y-0"
                      }`}
                    />

                    <div
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setOpenIndex(isOpen ? null : i);
                        }
                      }}
                      className="w-full flex items-center justify-between gap-4 sm:gap-6 px-5 sm:px-7 py-5 sm:py-6 text-left cursor-pointer focus:outline-none select-none"
                    >
                      <div className="flex items-start sm:items-center gap-4 min-w-0">
                        <span className="font-mono text-xs font-bold text-primary/70 shrink-0 mt-1 sm:mt-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3
                          className={`font-display text-base sm:text-lg font-bold leading-snug transition-colors ${
                            isOpen ? "text-primary" : "text-foreground"
                          }`}
                        >
                          {faq.q}
                        </h3>
                      </div>

                      <span
                        className={`w-8 h-8 shrink-0 border flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "bg-primary border-primary text-primary-foreground"
                            : "bg-secondary border-border text-foreground"
                        }`}
                      >
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-7 pb-6 pl-12 sm:pl-16 font-sans text-sm text-muted-foreground leading-relaxed max-w-2xl">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
