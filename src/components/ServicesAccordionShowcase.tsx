import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface AccordionServiceItem {
  slug: string;
  title: string;
  desc: string;
  badge: string;
  features: string[];
  metric: { value: string; label: string };
  image?: string;
}

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=85&w=1200", // 0: Web / Code
  "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=85&w=1200", // 1: Mobile App
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=85&w=1200", // 2: AI & CV
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=85&w=1200", // 3: Cloud & DevOps
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=85&w=1200", // 4: Data / Analytics
  "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=85&w=1200", // 5: Security / Backend
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=85&w=1200", // 6: UI/UX Design
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=85&w=1200", // 7: ERP / CRM
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=85&w=1200", // 8: Workflow / Automation
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&q=85&w=1200", // 9: Custom Software
];

function getServiceImage(title: string, idx: number): string {
  const t = title.toLowerCase();
  if (t.includes("web")) return DEFAULT_IMAGES[0];
  if (t.includes("ui/ux") || t.includes("design")) return DEFAULT_IMAGES[6];
  if (t.includes("crm") || t.includes("erp")) return DEFAULT_IMAGES[7];
  if (t.includes("workflow") || t.includes("automation")) return DEFAULT_IMAGES[8];
  if (t.includes("backend") || t.includes("database") || t.includes("security") || t.includes("qa")) return DEFAULT_IMAGES[5];
  if (t.includes("cloud") || t.includes("devops")) return DEFAULT_IMAGES[3];
  if (t.includes("ai") || t.includes("vision") || t.includes("machine")) return DEFAULT_IMAGES[2];
  if (t.includes("mobile")) return DEFAULT_IMAGES[1];
  if (t.includes("custom") || t.includes("software")) return DEFAULT_IMAGES[9];
  if (t.includes("data") || t.includes("analytics")) return DEFAULT_IMAGES[4];
  return DEFAULT_IMAGES[idx % DEFAULT_IMAGES.length];
}

export default function ServicesAccordionShowcase({
  services,
}: {
  services: AccordionServiceItem[];
}) {
  const items = services.slice(0, 10);
  const [active, setActive] = useState(0);

  return (
    <section
      id="services-breakdown"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header Row matching reference layout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div>
            <span className="text-sm font-bold text-primary tracking-wide block mb-1.5">
              Services
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
              What We Offer
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed">
            Comprehensive tech solutions — custom software, mobile apps, AI systems, cloud engineering, and enterprise QA crafted to scale your business.
          </p>
        </motion.div>

        {/* Desktop Interactive Vertical Expanding Accordion (up to 10 services) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex items-stretch gap-2.5 h-[490px] w-full"
        >
          {items.map((srv, idx) => {
            const isOpen = active === idx;
            const num = String(idx + 1).padStart(2, "0");
            const img = srv.image || getServiceImage(srv.title, idx);

            return (
              <div
                key={srv.title}
                role="button"
                tabIndex={0}
                onClick={() => setActive(idx)}
                onMouseEnter={() => setActive(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(idx);
                  }
                }}
                style={{
                  flexGrow: isOpen ? 6.5 : 0.65,
                  flexBasis: isOpen ? "0%" : "58px",
                  minWidth: isOpen ? "380px" : "52px",
                }}
                className={`relative rounded-[20px] overflow-hidden cursor-pointer transition-[flex-grow,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border ${
                  isOpen
                    ? "bg-[#0b1017] border-primary/50 shadow-2xl shadow-primary/10"
                    : "bg-secondary/70 dark:bg-secondary/50 border-border hover:border-primary/40 hover:bg-secondary"
                }`}
              >
                {/* Active Background Photo + Vignette */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="bg"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <img
                        src={img}
                        alt={srv.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05080d]/95 via-[#070b12]/65 to-[#070b12]/35" />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#05080d]/90 via-[#05080d]/45 to-transparent" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Collapsed Vertical Strip Content */}
                {!isOpen && (
                  <div className="relative z-10 h-full w-full flex flex-col items-center justify-between py-6 px-1.5">
                    <div className="flex-1 flex items-center justify-center overflow-hidden">
                      <span
                        className="text-[13px] font-bold text-foreground/90 whitespace-nowrap tracking-tight truncate max-h-[340px]"
                        style={{
                          writingMode: "vertical-rl",
                          transform: "rotate(180deg)",
                        }}
                      >
                        {srv.title}
                      </span>
                    </div>

                    <div
                      data-keep-radius="true"
                      className="w-9 h-9 rounded-full bg-background/85 dark:bg-white/10 border border-border flex items-center justify-center text-[11px] font-bold text-foreground shrink-0"
                    >
                      {num}
                    </div>
                  </div>
                )}

                {/* Expanded Rich Service Card Content */}
                <AnimatePresence mode="wait">
                  {isOpen && (
                    <motion.div
                      key={`open-${idx}`}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.38, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 h-full w-full flex flex-col justify-between p-9"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center px-3 py-1 bg-primary/20 border border-primary/40 text-emerald-300 text-xs font-bold uppercase tracking-[0.14em] backdrop-blur-sm">
                          {srv.badge}
                        </span>
                        <div className="text-right text-white/90">
                          <div className="text-lg font-bold leading-none">
                            {srv.metric.value}
                          </div>
                          <div className="text-[11px] text-white/65 mt-1">
                            {srv.metric.label}
                          </div>
                        </div>
                      </div>

                      <div className="max-w-lg my-auto">
                        <h3 className="text-4xl xl:text-[42px] font-bold text-white leading-[1.08] tracking-tight mb-4">
                          {srv.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed mb-5 line-clamp-3">
                          {srv.desc}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {srv.features.slice(0, 3).map((f) => (
                            <span
                              key={f}
                              className="text-[11px] font-medium px-2.5 py-1 bg-white/10 border border-white/15 text-white/90 backdrop-blur-sm"
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div
                          data-keep-radius="true"
                          className="w-14 h-14 rounded-full bg-white text-[#0b1017] flex items-center justify-center text-sm font-black shadow-lg"
                        >
                          {num}
                        </div>

                        <Link
                          href={`/services/${srv.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          data-keep-radius="true"
                          aria-label={`Explore ${srv.title}`}
                          className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-110 transition-transform duration-300"
                        >
                          <ArrowUpRight size={22} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

        {/* Mobile / Tablet Responsive Expandable Stack */}
        <div className="lg:hidden space-y-3">
          {items.map((srv, idx) => {
            const isOpen = active === idx;
            const num = String(idx + 1).padStart(2, "0");
            const img = srv.image || getServiceImage(srv.title, idx);

            return (
              <div
                key={srv.title}
                onClick={() => setActive(idx)}
                className={`rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                  isOpen
                    ? "bg-[#0b1017] border-primary/50"
                    : "bg-secondary/60 border-border"
                }`}
              >
                {!isOpen ? (
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        data-keep-radius="true"
                        className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-xs font-bold text-foreground shrink-0"
                      >
                        {num}
                      </span>
                      <span className="font-bold text-base text-foreground truncate">
                        {srv.title}
                      </span>
                    </div>
                    <ArrowUpRight size={16} className="text-muted-foreground shrink-0" />
                  </div>
                ) : (
                  <div className="relative p-6 min-h-[260px] flex flex-col justify-between">
                    <img
                      src={img}
                      alt={srv.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05080d]/95 via-[#070b12]/70 to-[#070b12]/40" />

                    <div className="relative z-10">
                      <span className="inline-block px-2.5 py-0.5 bg-primary/25 border border-primary/40 text-emerald-300 text-[10px] font-bold uppercase tracking-[0.14em] mb-3">
                        {srv.badge}
                      </span>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {srv.title}
                      </h3>
                      <p className="text-sm text-white/80 leading-relaxed mb-5">
                        {srv.desc}
                      </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        data-keep-radius="true"
                        className="w-11 h-11 rounded-full bg-white text-[#0b1017] flex items-center justify-center text-xs font-black"
                      >
                        {num}
                      </span>
                      <Link
                        href={`/services/${srv.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        data-keep-radius="true"
                        className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg"
                      >
                        <ArrowUpRight size={18} />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
