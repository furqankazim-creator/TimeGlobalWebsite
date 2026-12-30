import { Link } from "wouter";
import { motion } from "framer-motion";
import { CtaButton } from "@/components/ui/cta-button";
import ClutchWidget from "@/components/ClutchWidget";

/**
 * Badges are drawn as inline SVG medallions rather than hotlinked from the
 * directories' own sites — those URLs block hotlinking and every card was
 * falling back to a plain navy box.
 */
const AWARD_BADGES = [
  { name: "Clutch", sub: "Top Software Dev", year: "2025", color: "#FF3D2E", url: "https://clutch.co/profile/time-global-tech" },
  { name: "GoodFirms", sub: "Top App Dev", year: "2025", color: "#00B894", url: "https://www.goodfirms.co/company/time-global-tech" },
  { name: "Trustpilot", sub: "Verified Reviews", year: "2025", color: "#00B67A", url: "https://www.trustpilot.com/review/timeglobaltech.com" },
  { name: "Techreviewer", sub: "Top AI Solutions", year: "2025", color: "#F0985B", url: "https://techreviewer.co/companies/time-global-tech" },
  { name: "TechBehemoths", sub: "Custom Software", year: "2025", color: "#7C6CE7", url: "https://techbehemoths.com/" },
  { name: "DesignRush", sub: "Top Web Dev", year: "2025", color: "#EC5F9B", url: "https://www.designrush.com/" },
];

/** Official-style hexagonal/shield award seal with platform wordmark, 5 stars & year. */
function Medallion({ name, sub, color, year }: { name: string; sub: string; color: string; year: string }) {
  const gradId = `home-seal-${name.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg viewBox="0 0 140 156" className="w-full h-full drop-shadow-md" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#161b26" />
          <stop offset="100%" stopColor="#0b0f17" />
        </linearGradient>
      </defs>
      <path
        d="M70 6 L130 28 V82 C130 116 102 138 70 150 C38 138 10 116 10 82 V28 Z"
        fill={`url(#${gradId})`}
        stroke={color}
        strokeWidth="3.5"
      />
      <path
        d="M70 13 L123 32.5 V81 C123 110 98 130 70 141 C42 130 17 110 17 81 V32.5 Z"
        fill="none"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <text
        x="70"
        y="42"
        textAnchor="middle"
        fontSize="10"
        fontWeight="800"
        letterSpacing="1.2"
        fill={color}
        fontFamily="ui-monospace, monospace"
      >
        {name.toUpperCase()}
      </text>
      <g fill="#fbbf24">
        {[42, 56, 70, 84, 98].map((x) => (
          <path
            key={x}
            d={`M${x} 52 l1.6 3.2 3.5.5 -2.5 2.5 .6 3.5 -3.2-1.7 -3.2 1.7 .6-3.5 -2.5-2.5 3.5-.5 z`}
          />
        ))}
      </g>
      <text
        x="70"
        y="83"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="#e5e7eb"
        fontFamily="system-ui, sans-serif"
      >
        {sub}
      </text>
      <rect x="44" y="102" width="52" height="18" rx="9" fill={color} />
      <text
        x="70"
        y="114.5"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="800"
        fill="#ffffff"
        fontFamily="ui-monospace, monospace"
      >
        {year}
      </text>
    </svg>
  );
}

export default function Awards() {
  return (
    <section className="bg-background py-20 sm:py-28 border-t border-border/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-block px-3.5 py-1.5 bg-primary/10 text-primary font-mono text-xs font-bold uppercase tracking-[0.18em] mb-5 border border-primary/25">
              {"<Recognition/>"}
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-3 text-foreground"
          >
            Awards and <span className="text-primary italic">Recognition</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="font-sans text-sm sm:text-base text-muted-foreground"
          >
            Independent recognition across software engineering, AI automation, and enterprise delivery.
          </motion.p>
        </div>

        {/* Clean Architectural Recognition Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 mb-12">
          {AWARD_BADGES.map((badge, i) => (
            <motion.a
              key={badge.name}
              href={badge.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col items-center bg-card border border-border hover:border-primary/60 p-4 sm:p-5 transition-all duration-300 hover:shadow-xl overflow-hidden cursor-pointer"
            >
              {/* Top platform-colored sliding accent bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 ease-out"
                style={{ backgroundColor: badge.color }}
              />

              <div className="w-full max-w-[120px] aspect-[140/156] relative z-10 transition-transform duration-300 group-hover:scale-105">
                <Medallion name={badge.name} sub={badge.sub} color={badge.color} year={badge.year} />
              </div>

              <div className="relative z-10 text-center mt-3 w-full pt-3 border-t border-border/60">
                <p className="font-display font-bold text-sm text-foreground leading-tight truncate">
                  {badge.name}
                </p>
                <p className="font-mono text-[10px] text-muted-foreground mt-0.5 truncate">
                  {badge.sub}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* View All Awards button + Sleek Clutch Review Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <CtaButton size="lg" arrow href="/awards" data-testid="link-view-all-awards">
            View All Awards
          </CtaButton>

          <a
            href="https://clutch.co/profile/time-global-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative h-[52px] px-4 bg-white border border-border hover:border-[#FF3D2E] hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-[0_10px_28px_rgba(255,61,46,0.22)] inline-flex items-center gap-3 overflow-hidden"
            aria-label="Review Time Global Tech on Clutch"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-[2.5px] w-0 bg-[#FF3D2E] group-hover:w-full transition-all duration-400"
            />
            <ClutchWidget />
            <span className="h-6 w-[1px] bg-slate-200 shrink-0" />
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900 group-hover:text-[#FF3D2E] transition-colors whitespace-nowrap pr-0.5">
              Rate Us ↗
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
