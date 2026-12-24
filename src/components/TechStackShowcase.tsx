import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiPython, SiTypescript,
  SiJavascript, SiGo, SiSwift, SiKotlin, SiFlutter,
  SiDocker, SiKubernetes, SiPostgresql, SiMongodb, SiOpenai,
  SiTensorflow, SiPytorch, SiHuggingface, SiLangchain, SiAnthropic,
  SiPandas, SiNumpy, SiScikitlearn, SiJupyter,
  SiTailwindcss, SiVuedotjs, SiRedux, SiVite,
  SiExpress, SiGraphql, SiNestjs, SiRedis, SiLaravel,
  SiFirebase, SiJetpackcompose, SiAndroid, SiIonic,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

export type TechCategory = "all" | "frontend" | "backend" | "cloud" | "mobile" | "ai";

interface TechItem {
  icon: React.ComponentType<{ size?: number; color?: string; className?: string }>;
  label: string;
  color: string;
  mono?: boolean;
  category: Exclude<TechCategory, "all">;
}

const TECH_LIST: TechItem[] = [
  { icon: SiReact, label: "React", color: "#61DAFB", category: "frontend" },
  { icon: SiNextdotjs, label: "Next.js", color: "#10b981", mono: true, category: "frontend" },
  { icon: SiTypescript, label: "TypeScript", color: "#3178C6", category: "frontend" },
  { icon: SiJavascript, label: "JavaScript", color: "#EAB308", category: "frontend" },
  { icon: SiTailwindcss, label: "Tailwind CSS", color: "#06B6D4", category: "frontend" },
  { icon: SiVuedotjs, label: "Vue.js", color: "#4FC08D", category: "frontend" },
  { icon: SiRedux, label: "Redux", color: "#764ABC", category: "frontend" },
  { icon: SiVite, label: "Vite", color: "#646CFF", category: "frontend" },

  { icon: SiNodedotjs, label: "Node.js", color: "#339933", category: "backend" },
  { icon: SiPython, label: "Python", color: "#3776AB", category: "backend" },
  { icon: SiGo, label: "Go", color: "#00ADD8", category: "backend" },
  { icon: SiPostgresql, label: "PostgreSQL", color: "#336791", category: "backend" },
  { icon: SiMongodb, label: "MongoDB", color: "#47A248", category: "backend" },
  { icon: SiExpress, label: "Express", color: "#10b981", mono: true, category: "backend" },
  { icon: SiNestjs, label: "NestJS", color: "#E0234E", category: "backend" },
  { icon: SiGraphql, label: "GraphQL", color: "#E10098", category: "backend" },
  { icon: SiRedis, label: "Redis", color: "#DC382D", category: "backend" },
  { icon: SiLaravel, label: "Laravel", color: "#FF2D20", category: "backend" },

  { icon: FaAws, label: "AWS", color: "#FF9900", category: "cloud" },
  { icon: SiDocker, label: "Docker", color: "#2496ED", category: "cloud" },
  { icon: SiKubernetes, label: "Kubernetes", color: "#326CE5", category: "cloud" },

  { icon: SiSwift, label: "Swift", color: "#FA7343", category: "mobile" },
  { icon: SiKotlin, label: "Kotlin", color: "#7F52FF", category: "mobile" },
  { icon: SiFlutter, label: "Flutter", color: "#02569B", category: "mobile" },
  { icon: SiJetpackcompose, label: "Jetpack Compose", color: "#4285F4", category: "mobile" },
  { icon: SiAndroid, label: "Android", color: "#3DDC84", category: "mobile" },
  { icon: SiIonic, label: "Ionic", color: "#3880FF", category: "mobile" },
  { icon: SiFirebase, label: "Firebase", color: "#F59E0B", category: "mobile" },

  { icon: SiOpenai, label: "OpenAI", color: "#00A67E", category: "ai" },
  { icon: SiAnthropic, label: "Claude", color: "#d97757", category: "ai" },
  { icon: SiTensorflow, label: "TensorFlow", color: "#FF6F00", category: "ai" },
  { icon: SiPytorch, label: "PyTorch", color: "#EE4C2C", category: "ai" },
  { icon: SiHuggingface, label: "Hugging Face", color: "#F59E0B", category: "ai" },
  { icon: SiLangchain, label: "LangChain", color: "#10b981", mono: true, category: "ai" },
  { icon: SiScikitlearn, label: "scikit-learn", color: "#F7931E", category: "ai" },
  { icon: SiPandas, label: "Pandas", color: "#6366f1", mono: true, category: "ai" },
  { icon: SiNumpy, label: "NumPy", color: "#0ea5e9", mono: true, category: "ai" },
  { icon: SiJupyter, label: "Jupyter", color: "#F37626", category: "ai" },
];

const CATEGORIES: { id: TechCategory; label: string }[] = [
  { id: "all", label: "All Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Data" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "mobile", label: "Mobile" },
  { id: "ai", label: "AI & ML" },
];

export default function TechStackShowcase() {
  const [selected, setSelected] = useState<TechCategory>("all");

  const filtered =
    selected === "all"
      ? TECH_LIST
      : TECH_LIST.filter((t) => t.category === selected);

  const countFor = (id: TechCategory) =>
    id === "all"
      ? TECH_LIST.length
      : TECH_LIST.filter((t) => t.category === id).length;

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-secondary/25 dark:bg-secondary/15 border-b border-border overflow-x-clip">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-5 border border-primary/25">
            {"<Tech Stack/>"}
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 tracking-tight text-foreground">
            Built with the <span className="text-primary italic">Best</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Our mastery of {TECH_LIST.length}+ modern frameworks, cloud platforms, and AI engines lets us ship faster and scale reliably.
          </p>
        </motion.div>

        {/* Liquid-Slide Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = selected === cat.id;
            return (
              <div
                key={cat.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelected(cat.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(cat.id);
                  }
                }}
                className={`relative px-4 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer select-none border transition-colors ${
                  isActive
                    ? "text-primary-foreground border-primary"
                    : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="techActiveTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-primary -z-0"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 ${
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {countFor(cat.id)}
                  </span>
                </span>
              </div>
            );
          })}
        </div>

        {/* Animated Brand-Tinted Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-3.5"
          >
            {filtered.map((tech, i) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={`${selected}-${tech.label}`}
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.08 }}
                  transition={{
                    duration: 0.35,
                    delay: (i % 7) * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="group relative bg-card border border-border hover:border-primary/50 p-4 flex flex-col items-center justify-center gap-3 overflow-hidden transition-colors duration-300 cursor-default"
                >
                  {/* Brand-colored sliding top bar */}
                  <div
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                    style={{ backgroundColor: tech.color }}
                  />

                  {/* Subtle brand glow on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(120px circle at 50% 35%, ${tech.color}22, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10 w-12 h-12 bg-background border border-border/70 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon
                      size={26}
                      color={tech.mono ? undefined : tech.color}
                      className={
                        tech.mono
                          ? "text-foreground transition-colors"
                          : "opacity-90 group-hover:opacity-100 transition-opacity"
                      }
                    />
                  </div>

                  <span className="relative z-10 text-xs font-semibold text-foreground/80 group-hover:text-foreground text-center leading-tight transition-colors">
                    {tech.label}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
