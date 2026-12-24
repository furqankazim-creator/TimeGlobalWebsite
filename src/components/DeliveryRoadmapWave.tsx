import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lightbulb,
  Compass,
  Layers,
  Code2,
  Rocket,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const ROADMAP_STAGES = [
  {
    num: 1,
    position: "up" as const,
    title: "Idea &\nConcept",
    timeframe: "Week 1",
    gradient: "from-emerald-500 to-teal-600",
    circleBg: "from-emerald-400 to-emerald-600",
    ring: "border-emerald-400/50",
    icon: Lightbulb,
    detail:
      "We clarify business goals, map user journeys, uncover system bottlenecks, and validate the highest-ROI product scope.",
  },
  {
    num: 2,
    position: "down" as const,
    title: "Planning &\nStrategy",
    timeframe: "Week 2",
    gradient: "from-amber-400 to-orange-500",
    circleBg: "from-amber-300 to-orange-500",
    ring: "border-amber-400/50",
    icon: Compass,
    detail:
      "A clear architectural blueprint, tech-stack decision matrix, sprint milestones, and predictable delivery timeline.",
  },
  {
    num: 3,
    position: "up" as const,
    title: "Design &\nPrototyping",
    timeframe: "Weeks 2–3",
    gradient: "from-cyan-400 to-sky-500",
    circleBg: "from-cyan-300 to-sky-500",
    ring: "border-cyan-400/50",
    icon: Layers,
    detail:
      "High-craft UI systems and clickable prototypes give stakeholders a real preview before engineering begins.",
  },
  {
    num: 4,
    position: "down" as const,
    title: "Development\n& Testing",
    timeframe: "Weeks 4–7",
    gradient: "from-violet-500 to-purple-600",
    circleBg: "from-violet-400 to-purple-600",
    ring: "border-violet-400/50",
    icon: Code2,
    detail:
      "Clean, scalable code shipped in agile sprints with automated CI/CD, regression suites, and security audits.",
  },
  {
    num: 5,
    position: "up" as const,
    title: "Launch &\nFeedback",
    timeframe: "Week 8",
    gradient: "from-orange-400 to-rose-500",
    circleBg: "from-orange-300 to-rose-500",
    ring: "border-orange-400/50",
    icon: Rocket,
    detail:
      "Zero-downtime cloud deployment, live observability dashboards, and real user feedback loops right from day one.",
  },
  {
    num: 6,
    position: "down" as const,
    title: "Iteration &\nImprovement",
    timeframe: "Ongoing",
    gradient: "from-blue-500 to-indigo-600",
    circleBg: "from-blue-400 to-indigo-600",
    ring: "border-blue-400/50",
    icon: TrendingUp,
    detail:
      "Continuous performance tuning, feature releases, and dedicated SLA support to keep your platform scaling fast.",
  },
];

export default function DeliveryRoadmapWave() {
  const [selected, setSelected] = useState(0);
  const current = ROADMAP_STAGES[selected];
  const CurrentIcon = current.icon;

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-secondary/35 dark:bg-secondary/20 border-y border-border overflow-x-clip">
      <div className="max-w-[1400px] mx-auto">
        {/* Heading matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 sm:mb-20"
        >
          <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-5 border border-primary/25">
            {"<How We Deliver/>"}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Key Stages Of{" "}
            <span className="text-primary italic">Product Development Roadmap</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            From napkin concept to global scale — hover or tap any stage to explore deliverables.
          </p>
        </motion.div>

        {/* Desktop Alternating Up / Down Wave Pillars */}
        <div className="hidden lg:grid grid-cols-6 gap-3.5 items-center max-w-[1220px] mx-auto py-6">
          {ROADMAP_STAGES.map((stage, idx) => {
            const isUp = stage.position === "up";
            const isActive = selected === idx;

            return (
              <motion.div
                key={stage.num}
                initial={{ opacity: 0, y: isUp ? -46 : 46 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setSelected(idx)}
                onClick={() => setSelected(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(idx);
                  }
                }}
                className={`relative flex flex-col items-center cursor-pointer group ${
                  isUp ? "-translate-y-12" : "translate-y-12"
                }`}
              >
                {/* Pillar Ribbon */}
                <div
                  className={`relative w-full h-[215px] rounded-2xl bg-gradient-to-b ${stage.gradient} text-white flex flex-col items-center px-3 shadow-xl transition-transform duration-300 ${
                    isActive ? "scale-[1.04] shadow-2xl" : "opacity-92 group-hover:opacity-100 group-hover:scale-[1.02]"
                  } ${isUp ? "justify-start pt-7" : "justify-end pb-7"}`}
                >
                  <span className="text-[15px] font-bold text-center leading-snug whitespace-pre-line drop-shadow-sm">
                    {stage.title}
                  </span>

                  {/* Arched Circular Cutout + Number Badge */}
                  <div
                    data-keep-radius="true"
                    className={`absolute left-1/2 -translate-x-1/2 w-[104px] h-[104px] rounded-full bg-background flex items-center justify-center shadow-inner ${
                      isUp ? "-bottom-[42px]" : "-top-[42px]"
                    }`}
                  >
                    {/* Subtle dashed ring inside cutout */}
                    <div
                      className={`absolute inset-1.5 rounded-full border-2 border-dashed ${stage.ring}`}
                    />
                    <div
                      data-keep-radius="true"
                      className={`w-[78px] h-[78px] rounded-full bg-gradient-to-br ${stage.circleBg} text-white flex items-center justify-center text-3xl font-black shadow-lg group-hover:scale-105 transition-transform duration-300`}
                    >
                      {stage.num}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tablet / Mobile Clean Grid */}
        <div className="grid lg:hidden sm:grid-cols-2 gap-4">
          {ROADMAP_STAGES.map((stage, idx) => {
            const isActive = selected === idx;
            return (
              <motion.div
                key={stage.num}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => setSelected(idx)}
                className={`p-5 bg-card border cursor-pointer transition-all flex items-center gap-4 ${
                  isActive ? "border-primary shadow-lg" : "border-border"
                }`}
              >
                <div
                  data-keep-radius="true"
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${stage.circleBg} text-white flex items-center justify-center text-lg font-black shrink-0`}
                >
                  {stage.num}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {stage.timeframe}
                  </div>
                  <h4 className="font-bold text-base text-foreground truncate">
                    {stage.title.replace("\n", " ")}
                  </h4>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Stage Detail Panel */}
        <div className="max-w-3xl mx-auto mt-14 lg:mt-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="p-6 sm:p-7 bg-card border border-border relative overflow-hidden"
            >
              <div
                className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${current.gradient}`}
              />
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div
                  className={`w-12 h-12 shrink-0 bg-gradient-to-br ${current.circleBg} text-white flex items-center justify-center shadow-md`}
                >
                  <CurrentIcon size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-1.5">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      Stage 0{current.num}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-secondary border border-border text-muted-foreground">
                      {current.timeframe}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={13} /> Milestone Verified
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1">
                    {current.title.replace("\n", " ")}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {current.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
