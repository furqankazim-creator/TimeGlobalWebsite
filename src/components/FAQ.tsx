import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Plus, Minus, ArrowRight, HelpCircle } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";

const FAQS = [
  {
    q: "How long does a typical engagement take?",
    a: "Most projects run 4–12 weeks depending on scope and complexity. We start with a discovery phase (2–3 days) to fully understand your requirements, then move into architecture and build phases with weekly demos to keep you in the loop.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. All engagements include post-launch monitoring, performance tuning, and a dedicated support channel for production issues. We can also provide retainer agreements for ongoing development and optimization.",
  },
  {
    q: "What's your team composition like?",
    a: "We assemble custom teams based on your project's needs — typically 2–8 engineers plus a dedicated project manager. Our teams span full-stack developers, cloud architects, product designers, and DevOps specialists.",
  },
  {
    q: "Do you work with legacy systems or only greenfield projects?",
    a: "Both. We're experienced with major rewrites and migrations of monolithic systems. Several of our case studies involve migrating from legacy tech stacks to modern architectures — always with zero downtime.",
  },
  {
    q: "How do you communicate progress?",
    a: "Through weekly demos, daily standups, and a shared project dashboard. Transparency is foundational to how we work — no surprises, ever.",
  },
  {
    q: "What's your tech stack flexibility?",
    a: "High. We work across the full spectrum: React, Vue, Angular on frontend; Node.js, Python, Go, Java on backend; AWS, GCP, Azure for cloud; and more. We choose tools based on what's right for your problem, not what we prefer.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 sm:py-28 px-6 bg-secondary/25 border-t border-border/60 relative overflow-hidden">
      <JsonLd
        schema={{
          type: "FAQPage",
          items: FAQS.map((f) => ({ question: f.q, answer: f.a })),
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Column: Header + Quick Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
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

          <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed mb-8">
            Clear answers about timelines, delivery process, teams, and ongoing support.
          </p>

          <div className="p-6 bg-card border border-border">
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

        {/* Right Column: Clean Architectural Accordion */}
        <div className="lg:col-span-8 divide-y divide-border border-y border-border bg-card">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={`relative transition-colors ${
                  isOpen ? "bg-primary/[0.03]" : "hover:bg-secondary/35"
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
                      0{i + 1}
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
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
