import { useState } from "react";
import { motion } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiPython, SiTypescript,
  SiJavascript, SiGo, SiSwift, SiKotlin, SiFlutter,
  SiDocker, SiKubernetes, SiPostgresql, SiMongodb, SiOpenai,
  SiTensorflow, SiPytorch, SiHuggingface, SiLangchain, SiAnthropic,
  SiPandas, SiNumpy, SiScikitlearn, SiJupyter,
  SiTailwindcss, SiVuedotjs, SiRedux, SiVite,
  SiExpress, SiGraphql, SiNestjs, SiRedis, SiLaravel,
  SiFirebase, SiJetpackcompose, SiAndroid, SiIonic,
  SiHtml5, SiCss, SiAngular, SiSvelte, SiBootstrap, SiFramer,
  SiRust, SiPhp, SiDjango, SiSpring, SiRubyonrails, SiPrisma,
  SiSupabase, SiMysql, SiTerraform, SiNginx, SiGithub, SiGitlab,
  SiVercel, SiGooglecloud, SiCloudflare, SiStripe, SiOllama,
  SiGooglegemini, SiPerplexity, SiGithubcopilot,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

export type TechCategory = "all" | "frontend" | "backend" | "cloud" | "mobile" | "ai";

interface TechItem {
  icon: React.ComponentType<{ size?: number; color?: string; className?: string }>;
  label: string;
  color: string;
  mono?: boolean;
  category: Exclude<TechCategory, "all">;
  rot: number;
  size: "sm" | "md" | "lg";
}

const TECH_LIST: TechItem[] = [
  // Core Languages & Web
  { icon: SiReact, label: "React", color: "#61DAFB", category: "frontend", rot: 4, size: "lg" },
  { icon: SiNextdotjs, label: "Next.js", color: "#10b981", mono: true, category: "frontend", rot: -3, size: "md" },
  { icon: SiTypescript, label: "TypeScript", color: "#3178C6", category: "frontend", rot: -4, size: "lg" },
  { icon: SiJavascript, label: "JavaScript", color: "#EAB308", category: "frontend", rot: 6, size: "md" },
  { icon: SiHtml5, label: "HTML5", color: "#E34F26", category: "frontend", rot: -4, size: "md" },
  { icon: SiCss, label: "CSS3", color: "#1572B6", category: "frontend", rot: 4, size: "md" },
  { icon: SiTailwindcss, label: "Tailwind CSS", color: "#06B6D4", category: "frontend", rot: -4, size: "md" },
  { icon: SiVuedotjs, label: "Vue.js", color: "#4FC08D", category: "frontend", rot: -4, size: "md" },
  { icon: SiAngular, label: "Angular", color: "#DD0031", category: "frontend", rot: 5, size: "sm" },
  { icon: SiSvelte, label: "Svelte", color: "#FF3E00", category: "frontend", rot: -5, size: "sm" },
  { icon: SiBootstrap, label: "Bootstrap", color: "#7952B3", category: "frontend", rot: 3, size: "sm" },
  { icon: SiRedux, label: "Redux", color: "#764ABC", category: "frontend", rot: 5, size: "sm" },
  { icon: SiVite, label: "Vite", color: "#646CFF", category: "frontend", rot: -3, size: "sm" },
  { icon: SiFramer, label: "Framer Motion", color: "#0055FF", category: "frontend", rot: 4, size: "sm" },

  // Backend & Databases
  { icon: SiNodedotjs, label: "Node.js", color: "#339933", category: "backend", rot: -6, size: "lg" },
  { icon: SiPython, label: "Python", color: "#3776AB", category: "backend", rot: 5, size: "lg" },
  { icon: SiGo, label: "Go", color: "#00ADD8", category: "backend", rot: 3, size: "md" },
  { icon: SiRust, label: "Rust", color: "#DEA584", category: "backend", rot: -5, size: "md" },
  { icon: SiPhp, label: "PHP", color: "#777BB4", category: "backend", rot: 4, size: "sm" },
  { icon: SiDjango, label: "Django", color: "#44B78B", category: "backend", rot: -4, size: "md" },
  { icon: SiSpring, label: "Spring Boot", color: "#6DB33F", category: "backend", rot: 3, size: "sm" },
  { icon: SiRubyonrails, label: "Rails", color: "#CC0000", category: "backend", rot: -4, size: "sm" },
  { icon: SiNestjs, label: "NestJS", color: "#E0234E", category: "backend", rot: 6, size: "md" },
  { icon: SiLaravel, label: "Laravel", color: "#FF2D20", category: "backend", rot: 4, size: "sm" },
  { icon: SiExpress, label: "Express", color: "#10b981", mono: true, category: "backend", rot: 3, size: "sm" },
  { icon: SiGraphql, label: "GraphQL", color: "#E10098", category: "backend", rot: -3, size: "md" },
  { icon: SiPostgresql, label: "PostgreSQL", color: "#336791", category: "backend", rot: 4, size: "lg" },
  { icon: SiMysql, label: "MySQL", color: "#4479A1", category: "backend", rot: -5, size: "md" },
  { icon: SiMongodb, label: "MongoDB", color: "#47A248", category: "backend", rot: -6, size: "md" },
  { icon: SiRedis, label: "Redis", color: "#DC382D", category: "backend", rot: -5, size: "sm" },
  { icon: SiPrisma, label: "Prisma", color: "#2D3748", mono: true, category: "backend", rot: 4, size: "sm" },
  { icon: SiSupabase, label: "Supabase", color: "#3ECF8E", category: "backend", rot: -3, size: "md" },
  { icon: SiStripe, label: "Stripe", color: "#635BFF", category: "backend", rot: 3, size: "sm" },

  // Cloud & DevOps
  { icon: FaAws, label: "AWS", color: "#FF9900", category: "cloud", rot: -5, size: "lg" },
  { icon: SiDocker, label: "Docker", color: "#2496ED", category: "cloud", rot: 3, size: "lg" },
  { icon: SiKubernetes, label: "Kubernetes", color: "#326CE5", category: "cloud", rot: 5, size: "lg" },
  { icon: SiGooglecloud, label: "Google Cloud", color: "#4285F4", category: "cloud", rot: -4, size: "md" },
  { icon: SiCloudflare, label: "Cloudflare", color: "#F38020", category: "cloud", rot: 4, size: "md" },
  { icon: SiTerraform, label: "Terraform", color: "#7B42BC", category: "cloud", rot: -4, size: "sm" },
  { icon: SiNginx, label: "Nginx", color: "#009639", category: "cloud", rot: 3, size: "md" },
  { icon: SiVercel, label: "Vercel", color: "#10b981", mono: true, category: "cloud", rot: -3, size: "sm" },
  { icon: SiGithub, label: "GitHub", color: "#10b981", mono: true, category: "cloud", rot: 4, size: "md" },
  { icon: SiGitlab, label: "GitLab", color: "#FC6D26", category: "cloud", rot: -4, size: "sm" },

  // Mobile
  { icon: SiFlutter, label: "Flutter", color: "#02569B", category: "mobile", rot: 5, size: "lg" },
  { icon: SiSwift, label: "Swift", color: "#FA7343", category: "mobile", rot: -5, size: "md" },
  { icon: SiKotlin, label: "Kotlin", color: "#7F52FF", category: "mobile", rot: 4, size: "md" },
  { icon: SiFirebase, label: "Firebase", color: "#F59E0B", category: "mobile", rot: -4, size: "md" },
  { icon: SiAndroid, label: "Android", color: "#3DDC84", category: "mobile", rot: 3, size: "md" },
  { icon: SiJetpackcompose, label: "Compose", color: "#4285F4", category: "mobile", rot: -5, size: "sm" },
  { icon: SiIonic, label: "Ionic", color: "#3880FF", category: "mobile", rot: 4, size: "sm" },

  // AI & Data Science
  { icon: SiOpenai, label: "OpenAI", color: "#10b981", category: "ai", rot: -5, size: "lg" },
  { icon: SiAnthropic, label: "Claude", color: "#d97757", category: "ai", rot: -4, size: "md" },
  { icon: SiGooglegemini, label: "Gemini", color: "#4285F4", category: "ai", rot: 4, size: "md" },
  { icon: SiPerplexity, label: "Perplexity", color: "#20B2AA", category: "ai", rot: -3, size: "sm" },
  { icon: SiGithubcopilot, label: "Copilot", color: "#9B6EFF", category: "ai", rot: 5, size: "sm" },
  { icon: SiOllama, label: "Ollama", color: "#10b981", mono: true, category: "ai", rot: -4, size: "sm" },
  { icon: SiTensorflow, label: "TensorFlow", color: "#FF6F00", category: "ai", rot: -5, size: "md" },
  { icon: SiPytorch, label: "PyTorch", color: "#EE4C2C", category: "ai", rot: 4, size: "md" },
  { icon: SiHuggingface, label: "Hugging Face", color: "#F59E0B", category: "ai", rot: -3, size: "md" },
  { icon: SiLangchain, label: "LangChain", color: "#10b981", mono: true, category: "ai", rot: 5, size: "sm" },
  { icon: SiScikitlearn, label: "scikit-learn", color: "#F7931E", category: "ai", rot: -4, size: "sm" },
  { icon: SiPandas, label: "Pandas", color: "#6366f1", mono: true, category: "ai", rot: 3, size: "sm" },
  { icon: SiNumpy, label: "NumPy", color: "#0ea5e9", mono: true, category: "ai", rot: -3, size: "sm" },
  { icon: SiJupyter, label: "Jupyter", color: "#F37626", category: "ai", rot: 4, size: "sm" },
];

const CATEGORIES: { id: TechCategory; label: string }[] = [
  { id: "all", label: "All Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Data" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "mobile", label: "Mobile" },
  { id: "ai", label: "AI & ML" },
];

function CircuitTracesBackdrop() {
  const lines = [
    "M 0 110 H 120 L 160 150 H 250",
    "M 0 165 H 95 L 135 205 H 210",
    "M 0 220 H 150 L 185 185 H 260",
    "M 0 290 H 110 L 145 325 H 235",
    "M 0 355 H 140 L 180 315 H 250",
    "M 1400 110 H 1280 L 1240 150 H 1150",
    "M 1400 165 H 1305 L 1265 205 H 1190",
    "M 1400 220 H 1250 L 1215 185 H 1140",
    "M 1400 290 H 1290 L 1255 325 H 1165",
    "M 1400 355 H 1260 L 1220 315 H 1150",
    "M 460 0 V 60 L 500 95",
    "M 560 0 V 75",
    "M 660 0 V 50 L 685 75",
    "M 760 0 V 75",
    "M 860 0 V 55 L 820 95",
    "M 960 0 V 65 L 920 100",
    "M 460 470 V 410 L 500 375",
    "M 560 470 V 395",
    "M 660 470 V 420 L 685 395",
    "M 760 470 V 395",
    "M 860 470 V 415 L 820 375",
    "M 960 470 V 405 L 920 370",
  ];

  const nodes = [
    [250, 150], [210, 205], [260, 185], [235, 325], [250, 315],
    [1150, 150], [1190, 205], [1140, 185], [1165, 325], [1150, 315],
    [500, 95], [560, 75], [685, 75], [760, 75], [820, 95], [920, 100],
    [500, 375], [560, 395], [685, 395], [760, 395], [820, 375], [920, 370],
  ];

  return (
    <svg
      viewBox="0 0 1400 470"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-35 dark:opacity-55"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pcb-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#10b981" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {lines.map((d, i) => (
        <path key={i} d={d} stroke="url(#pcb-gold)" strokeWidth="1.2" />
      ))}

      {nodes.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="4.5" className="fill-background" stroke="#f59e0b" strokeWidth="1.3" opacity="0.85" />
          <motion.circle
            cx={cx}
            cy={cy}
            r="2"
            fill={i % 2 === 0 ? "#f59e0b" : "#10b981"}
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.2 + (i % 4) * 0.4, repeat: Infinity, delay: (i % 5) * 0.25 }}
          />
        </g>
      ))}
    </svg>
  );
}

export default function TechStackShowcase() {
  const [selected, setSelected] = useState<TechCategory>("all");

  const countFor = (id: TechCategory) =>
    id === "all"
      ? TECH_LIST.length
      : TECH_LIST.filter((t) => t.category === id).length;

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-y border-border overflow-hidden bg-transparent">
      {/* Subtle PCB Circuit Board Traces Backdrop */}
      <CircuitTracesBackdrop />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-5 border border-primary/25">
            {"<Tech Stack/>"}
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight text-foreground">
            Built with the <span className="text-primary italic">Best</span>
          </h2>
          <p className="text-sm sm:text-lg text-muted-foreground leading-relaxed">
            {TECH_LIST.length}+ production technologies connected across frontend, backend, mobile, cloud, and AI.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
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
                className={`relative px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer select-none border transition-colors ${
                  isActive
                    ? "text-primary-foreground border-primary"
                    : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="techConstellationTab"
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

        {/* Vibrant Floating Brand Tech Constellation (60+ tools) */}
        <div className="max-w-[1260px] mx-auto flex flex-wrap items-center justify-center gap-3 sm:gap-4 py-4">
          {TECH_LIST.map((tech, idx) => {
            const Icon = tech.icon;
            const isMatch = selected === "all" || tech.category === selected;
            const sizeCls =
              tech.size === "lg"
                ? "w-16 h-16 sm:w-[70px] sm:h-[70px]"
                : tech.size === "md"
                ? "w-14 h-14 sm:w-[58px] sm:h-[58px]"
                : "w-12 h-12 sm:w-[50px] sm:h-[50px]";
            const iconSz = tech.size === "lg" ? 34 : tech.size === "md" ? 27 : 22;

            return (
              <motion.div
                key={tech.label}
                initial={{ opacity: 0, scale: 0.72, y: 18 }}
                whileInView={{
                  opacity: isMatch ? 1 : 0.16,
                  scale: isMatch ? (selected !== "all" ? 1.12 : 1) : 0.8,
                  y: 0,
                  rotate: isMatch && selected !== "all" ? 0 : tech.rot,
                }}
                viewport={{ once: false, amount: 0.08 }}
                transition={{
                  duration: 0.38,
                  delay: selected === "all" ? (idx % 12) * 0.025 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  scale: 1.28,
                  rotate: 0,
                  y: -8,
                  zIndex: 40,
                  opacity: 1,
                }}
                className="group relative"
                style={{ zIndex: isMatch && selected !== "all" ? 20 : 1 }}
              >
                <div
                  className={`${sizeCls} relative rounded-2xl bg-card border border-border hover:border-foreground/30 flex items-center justify-center shadow-md transition-all duration-300 cursor-pointer`}
                  style={{
                    boxShadow: isMatch
                      ? `0 10px 24px -8px ${tech.color}38`
                      : undefined,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      boxShadow: `0 0 22px ${tech.color}66, inset 0 0 10px ${tech.color}28`,
                    }}
                  />
                  <Icon
                    size={iconSz}
                    color={tech.mono ? undefined : tech.color}
                    className={
                      tech.mono
                        ? "text-foreground relative z-10"
                        : "relative z-10"
                    }
                  />
                </div>

                {/* Crisp Hover Label Tooltip */}
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-foreground text-background text-[10px] font-bold whitespace-nowrap z-50 shadow-md">
                  {tech.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Crisp Architectural Footer Strip */}
        <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 border border-border bg-card divide-y sm:divide-y-0 sm:divide-x divide-border">
          {[
            { value: `${TECH_LIST.length}+`, label: "Production Technologies" },
            { value: "Cloud-Native", label: "Zero-Downtime CI/CD" },
            { value: "100% Ownership", label: "No Vendor Lock-In" },
          ].map((stat) => (
            <div key={stat.label} className="p-4 text-center">
              <div className="text-base sm:text-lg font-bold text-primary">{stat.value}</div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
