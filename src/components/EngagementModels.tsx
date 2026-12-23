import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Rocket, ShieldCheck, Users, Cpu } from "lucide-react";

const MODELS = [
  {
    icon: Rocket,
    tag: "4–8 Weeks",
    title: "Fixed-Scope MVP Build",
    desc: "Ideal for founders and product leaders launching a new web, mobile, or SaaS product with clear milestones and a fixed budget.",
    points: [
      "Discovery & architecture blueprint first",
      "Weekly live staging demos",
      "Full source code & IP ownership",
    ],
    cta: "Scope Your MVP",
  },
  {
    icon: Users,
    tag: "Monthly Retainer",
    title: "Dedicated Engineering Squad",
    desc: "Scale your roadmap immediately with senior full-stack, mobile, and QA engineers working directly in your Slack and GitHub.",
    points: [
      "Direct engineer-to-client communication",
      "Flexible scaling with zero hiring overhead",
      "CI/CD, automated QA & SLA support",
    ],
    cta: "Build Your Squad",
  },
  {
    icon: Cpu,
    tag: "2–4 Weeks",
    title: "AI & Workflow Automation Sprint",
    desc: "Eliminate manual operational bottlenecks with private LLM assistants, document extraction, and ERP/CRM integrations.",
    points: [
      "Private data & RBAC security built-in",
      "Measurable hours & cost reduction",
      "Clean integration into existing tools",
    ],
    cta: "Automate Workflows",
  },
];

const TRUST_ITEMS = [
  "PSEB Registered Agency",
  "Serving 16+ Countries Since 2013",
  "120+ Projects Delivered",
  "98% Client Retention",
  "NDA & IP Protection Guaranteed",
  "24-Hour Proposal Response",
];

export default function EngagementModels() {
  return (
    <section className="py-24 px-6 bg-background border-t border-border/50 relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[420px] bg-primary/6 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-block px-3.5 py-1 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold mb-4 border border-primary/20">
              {"<Engagement Models/>"}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              How We Turn Your Idea Into{" "}
              <span className="text-primary italic">Production Software</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition shadow-lg shadow-primary/20 shrink-0 self-start md:self-auto"
          >
            Get Free Proposal in 48h <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {MODELS.map((m, idx) => {
            const Icon = m.icon;
            const isPopular = idx === 1;
            return (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-300 ${
                  isPopular
                    ? "bg-card border-2 border-primary/55 shadow-2xl shadow-primary/10 ring-1 ring-primary/20"
                    : "bg-card border border-border shadow-md hover:shadow-xl hover:border-primary/40"
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-primary-foreground text-[11px] font-mono font-bold tracking-wide shadow-md">
                    MOST POPULAR
                  </span>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        isPopular ? "bg-primary text-primary-foreground shadow-md shadow-primary/25" : "bg-primary/10 text-primary border border-primary/20"
                      }`}>
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-mono font-black text-muted-foreground/50">
                        0{idx + 1}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-secondary border border-border text-primary">
                      {m.tag}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold">{m.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                  <ul className="space-y-2.5 pt-2">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90">
                        <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className={`inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-bold transition ${
                    isPopular
                      ? "bg-primary text-primary-foreground hover:opacity-90 shadow-md shadow-primary/20"
                      : "bg-secondary border border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  {m.cta} <ArrowRight size={14} />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Trust strip */}
        <div className="rounded-2xl bg-card/80 border border-border px-6 py-4 backdrop-blur-md shadow-sm flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-mono">
          {TRUST_ITEMS.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5 text-foreground/85">
              <ShieldCheck size={14} className="text-primary shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
