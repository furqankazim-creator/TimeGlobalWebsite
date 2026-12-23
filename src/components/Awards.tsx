import { Link } from "wouter";
import { motion } from "framer-motion";
import { CtaButton } from "@/components/ui/cta-button";

/**
 * Badges are drawn as inline SVG medallions rather than hotlinked from the
 * directories' own sites — those URLs block hotlinking and every card was
 * falling back to a plain navy box.
 */
const AWARD_BADGES = [
  { name: "Clutch", sub: "Top Software Dev", year: "2025", color: "#FF3D2E" },
  { name: "TechBehemoths", sub: "Custom Software", year: "2025", color: "#7C6CE7" },
  { name: "GoodFirms", sub: "Top App Dev", year: "2025", color: "#00B894" },
  { name: "DesignRush", sub: "Top Web Dev", year: "2025", color: "#EC5F9B" },
  { name: "TopDevelopers", sub: "Enterprise ERP", year: "2024", color: "#3B9AE8" },
  { name: "Techreviewer", sub: "Top AI Solutions", year: "2025", color: "#F0985B" },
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
    <section className="bg-background py-24 sm:py-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px]"
          animate={{ y: [0, 50, 0], opacity: [0.08, 0.12, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[120px]"
          animate={{ y: [0, -40, 0], opacity: [0.06, 0.1, 0.06] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-lg bg-primary/15 text-primary font-mono text-sm font-bold mb-6 border border-primary/40 backdrop-blur-sm">
              {'<Recognition/>'}
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
          >
            Awards and Recognition
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Making tangible impact
          </motion.p>
        </div>

        {/* Preview grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 mb-14">
          {AWARD_BADGES.map((badge, i) => (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col items-center"
            >
              <div className="w-full rounded-2xl bg-card border border-border/50 group-hover:border-primary/50 shadow-lg flex flex-col items-center p-5 pb-4 relative overflow-hidden transition-all duration-300 group-hover:shadow-xl">
                {/* brand-coloured glow behind the medallion on hover */}
                <div
                  className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-25 transition-opacity duration-500"
                  style={{ backgroundColor: badge.color }}
                />
                <div className="w-full aspect-square relative z-10">
                  <Medallion name={badge.name} sub={badge.sub} color={badge.color} year={badge.year} />
                </div>
                <p className="relative z-10 font-bold text-sm text-foreground mt-3 text-center leading-tight">
                  {badge.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Awards button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <CtaButton size="lg" arrow href="/awards" data-testid="link-view-all-awards">
            View All Awards
          </CtaButton>
        </motion.div>
      </div>
    </section>
  );
}
