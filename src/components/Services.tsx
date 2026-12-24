import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ACCORDION_ITEMS = [
  {
    num: "01",
    title: "Market Expansion Opportunities",
    desc: "Discover unexplored market potentials, identify new customer segments, and evaluate the viability of expanding into new regions.",
  },
  {
    num: "02",
    title: "Risk Mitigation",
    desc: "Stay current with emerging technologies, industry best practices, and innovative solutions to keep your business ahead of threats.",
  },
  {
    num: "03",
    title: "Competitive Edge",
    desc: "Examine competitors' strengths and weaknesses to uncover tactics that set you apart and secure a lasting market advantage.",
  },
  {
    num: "04",
    title: "Strategic Decision-Making",
    desc: "Gain invaluable insights for informed, strategic decisions aligned with current market dynamics and consumer behavior patterns.",
  },
  {
    num: "05",
    title: "Innovation & Technology Adoption",
    desc: "Stay current with the latest in emerging technologies, AI tools, and innovative solutions to future-proof your business.",
  },
];

export default function Services() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  return (
    <section className="py-20 sm:py-24 px-6 bg-card" id="services">
      {/* Consulting Insights Accordion */}
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold mb-8 text-muted-foreground font-mono">
          {"<consulting insights>"}
        </h3>
        {ACCORDION_ITEMS.map((item, i) => (
          <div key={i} className="border-b border-border">
            <button
              onClick={() => setOpenAccordion(openAccordion === i ? null : i)}
              data-testid={`button-accordion-${i}`}
              aria-expanded={openAccordion === i}
              className="w-full py-7 flex items-center justify-between text-left focus:outline-none group"
            >
              <div className="flex items-center gap-5">
                <span className="text-xl font-mono text-primary/80 dark:text-primary/50 group-hover:text-primary transition-colors w-8 shrink-0">
                  {item.num}
                </span>
                <span className="text-xl md:text-2xl font-bold">{item.title}</span>
              </div>
              <span
                className={`text-2xl text-primary transition-transform duration-300 shrink-0 ml-4 ${
                  openAccordion === i ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <AnimatePresence>
              {openAccordion === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="pb-7 pl-[52px] text-lg text-muted-foreground pr-8">
                    {item.desc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
