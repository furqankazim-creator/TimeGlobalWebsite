import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Handshake, BarChart3, Rocket } from "lucide-react";

interface ValueItem {
  num: string;
  label: string;
  desc: string;
  circleBg: string;
  dotColor: string;
  borderHover: string;
  icon: React.ReactNode;
  position: "top-circle" | "bottom-circle";
}

const VALUES: ValueItem[] = [
  {
    num: "01",
    label: "Precision",
    desc: "We scope honestly. No padding estimates, no vague timelines. Every commitment is built from engineering data, not guesswork.",
    circleBg: "from-[#00c48c] to-[#059669]",
    dotColor: "#00c48c",
    borderHover: "hover:border-primary/60",
    icon: <Handshake size={44} strokeWidth={1.6} className="text-white" />,
    position: "top-circle",
  },
  {
    num: "02",
    label: "Transparency",
    desc: "You see everything — sprint progress, technical trade-offs, and blockers in real time. Zero surprises at launch.",
    circleBg: "from-[#0f766e] to-[#0e7490]",
    dotColor: "#0e7490",
    borderHover: "hover:border-teal-500/60",
    icon: <BarChart3 size={44} strokeWidth={1.6} className="text-white" />,
    position: "bottom-circle",
  },
  {
    num: "03",
    label: "Ownership",
    desc: "We treat your product like our own — speaking up early when architecture needs rethinking, not just coding what's asked.",
    circleBg: "from-[#1e293b] to-[#0f172a]",
    dotColor: "#0f766e",
    borderHover: "hover:border-emerald-600/60",
    icon: <Rocket size={44} strokeWidth={1.6} className="text-white" />,
    position: "top-circle",
  },
];

/** Scroll-drawn curved bracket connector matching the reference infographic */
function ScrollConnector({
  direction,
  dotColor,
  progress,
}: {
  direction: "down" | "up";
  dotColor: string;
  progress: ReturnType<typeof useSpring>;
}) {
  const isDown = direction === "down";
  const pathLeft = isDown
    ? "M 18 10 Q 58 46 112 46 L 112 68"
    : "M 18 58 Q 58 22 112 22 L 112 2";
  const pathRight = isDown
    ? "M 222 10 Q 182 46 128 46 L 128 68"
    : "M 222 58 Q 182 22 128 22 L 128 2";
  const dotY = isDown ? 10 : 58;

  const leftLength = useTransform(progress, [0.1, 0.72], [0, 1]);
  const rightLength = useTransform(progress, [0.18, 0.8], [0, 1]);
  const dotScale = useTransform(progress, [0.05, 0.3], [0, 1]);

  return (
    <svg
      viewBox="0 0 240 70"
      className="w-full max-w-[240px] h-[68px] mx-auto block overflow-visible"
      aria-hidden="true"
    >
      <motion.path
        d={pathLeft}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="text-foreground/75"
        style={{ pathLength: leftLength }}
      />
      <motion.path
        d={pathRight}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="text-foreground/75"
        style={{ pathLength: rightLength }}
      />
      <motion.circle
        cx="18"
        cy={dotY}
        r="5.5"
        fill={dotColor}
        style={{ scale: dotScale, transformOrigin: `18px ${dotY}px` }}
      />
      <motion.circle
        cx="222"
        cy={dotY}
        r="5.5"
        fill={dotColor}
        style={{ scale: dotScale, transformOrigin: `222px ${dotY}px` }}
      />
    </svg>
  );
}

export default function ValuesInfographic() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.4,
  });

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 px-6 dna-section border-t border-border bg-secondary/25 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-block px-3.5 py-1.5 bg-primary/10 text-primary font-mono text-xs font-bold uppercase tracking-[0.16em] mb-5 border border-primary/25">
            {"<Our Values/>"}
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] mb-5 text-foreground">
            How We <span className="text-primary italic">Operate</span>
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed">
            Three principles woven into every mobile app, cloud platform, and AI system we ship.
          </p>
        </div>

        {/* Staggered 3-Column Infographic Grid with Scroll-Drawn Bracket Lines */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 items-center">
          {VALUES.map((item, idx) => {
            const isTopCircle = item.position === "top-circle";
            const circleNode = (
              <motion.div
                initial={{ opacity: 0, scale: 0.82 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.07, rotate: isTopCircle ? 4 : -4 }}
                className="relative mx-auto w-[148px] h-[148px] sm:w-[168px] sm:h-[168px] flex items-center justify-center"
              >
                {/* Soft outer white ring matching exact reference badge */}
                <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.16)] dark:shadow-[0_18px_42px_rgba(0,0,0,0.55)] border border-black/5 dark:border-white/10">
                  <div
                    className={`w-full h-full rounded-full bg-gradient-to-br ${item.circleBg} flex items-center justify-center shadow-inner`}
                  >
                    {item.icon}
                  </div>
                </div>
              </motion.div>
            );

            const boxNode = (
              <motion.div
                initial={{ opacity: 0, y: isTopCircle ? 20 : -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.12 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`p-6 sm:p-7 bg-card border border-foreground/25 dark:border-white/20 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${item.borderHover}`}
              >
                <div className="text-[11px] font-mono font-bold tracking-[0.2em] mb-1.5" style={{ color: item.dotColor }}>
                  {item.num}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-2.5">
                  {item.label}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );

            return (
              <div key={item.num} className="flex flex-col items-center">
                {isTopCircle ? (
                  <>
                    {circleNode}
                    <div className="w-full py-1">
                      <ScrollConnector direction="down" dotColor={item.dotColor} progress={smoothProgress} />
                    </div>
                    <div className="w-full">{boxNode}</div>
                  </>
                ) : (
                  <>
                    <div className="w-full order-3 md:order-1">{boxNode}</div>
                    <div className="w-full py-1 order-2">
                      <ScrollConnector direction="up" dotColor={item.dotColor} progress={smoothProgress} />
                    </div>
                    <div className="order-1 md:order-3">{circleNode}</div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
