import { Link } from "wouter";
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
    <section className="py-20 px-6 bg-background border-t border-border/50">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-primary tracking-[0.2em] uppercase mb-3">
              Clear Engagement Models
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              How We Turn Your Idea Into{" "}
              <span className="text-primary italic">Production Software</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition shrink-0 self-start md:self-auto"
          >
            Get Free Proposal in 48h <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MODELS.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.title}
                className="rounded-2xl bg-card border border-border p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-primary/40 transition shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon size={22} />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-secondary border border-border text-primary">
                      {m.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold">{m.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
                  <ul className="space-y-2.5 pt-2">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-foreground/90">
                        <CheckCircle2 size={14} className="text-primary shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-secondary border border-border text-sm font-semibold hover:border-primary hover:text-primary transition"
                >
                  {m.cta} <ArrowRight size={14} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Trust strip */}
        <div className="rounded-2xl bg-secondary/50 border border-border px-6 py-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-muted-foreground">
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
