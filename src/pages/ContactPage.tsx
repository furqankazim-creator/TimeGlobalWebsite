import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  User,
  Building2,
  ArrowUpRight,
  Sparkles,
  CalendarClock,
  ChevronDown,
  ChevronUp,
  Briefcase,
  DollarSign,
  Globe,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactHeadArtwork from "@/components/ContactHeadArtwork";
import { usePageMeta } from "@/lib/usePageMeta";
import { JsonLd, TIME_GLOBAL_LOCAL_BUSINESS } from "@/components/JsonLd";
import { API_BASE } from "@/lib/api-base";
import { trackGenerateLead, trackContactClick } from "@/lib/tracking";

const LEADS_ENDPOINT = `${API_BASE}/api/v1/public/leads`;
const RATE_LIMIT_KEY = "tg_last_submit";
const RATE_LIMIT_MS = 60_000;
const MIN_FILL_MS = 3_000;

const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000–$5,000",
  "$5,000–$10,000",
  "$10,000+",
] as const;

const INDUSTRY_OPTIONS = [
  "Software / SaaS",
  "E-commerce & Retail",
  "Healthcare & Life Sciences",
  "Finance & Fintech",
  "Manufacturing & IoT",
  "Education & EdTech",
  "Real Estate & PropTech",
  "Logistics & Supply Chain",
  "Government & Public Sector",
  "Other",
] as const;

const TOPIC_OPTIONS = [
  "Custom Software / Web App",
  "AI & Automation Engineering",
  "Cloud & DevOps Architecture",
  "Mobile App (iOS / Android)",
  "Enterprise System Modernization",
  "General Partnership Enquiry",
] as const;

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  industry: "",
  topic: "",
  budgetRange: "",
  message: "",
};

const FIELD_CLS =
  "w-full rounded-none border border-border/90 bg-background/80 px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground/55 hover:border-foreground/30 focus:border-primary focus:bg-background focus:ring-2 focus:ring-primary/15";

const FIELD_ICON_CLS =
  "w-full rounded-none border border-border/90 bg-background/80 pl-10 pr-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground/55 hover:border-foreground/30 focus:border-primary focus:bg-background focus:ring-2 focus:ring-primary/15";

export default function ContactPage() {
  usePageMeta({
    title: "Contact Us - Start Your Project",
    description:
      "Tell us about your project. Time Global Tech replies within 24 hours. Email, phone and our Karachi office — or send the enquiry form.",
    canonical: "https://timeglobaltech.com/contact",
  });

  const [formData, setFormData] = useState({ ...EMPTY_FORM });
  const [showOptional, setShowOptional] = useState(false);
  const [consent, setConsent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const mountedAt = useRef<number>(Date.now());

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const data = new FormData(e.currentTarget);
    if (data.get("_gotcha")) return;

    if (Date.now() - mountedAt.current < MIN_FILL_MS) {
      setErrorMsg("Please take a moment to review your message before sending.");
      return;
    }

    try {
      const lastSubmit = Number(localStorage.getItem(RATE_LIMIT_KEY) || 0);
      if (Date.now() - lastSubmit < RATE_LIMIT_MS) {
        setErrorMsg("Please wait a minute before sending another enquiry.");
        return;
      }
    } catch {
      /* storage blocked */
    }

    const clientName = `${formData.firstName} ${formData.lastName}`.trim();

    setIsLoading(true);
    try {
      const response = await fetch(LEADS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: clientName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          industry: formData.industry,
          budgetRange: formData.budgetRange,
          preferredContact: "Email",
          topic: formData.topic,
          message: formData.message,
          sourcePage: "/contact",
          consent,
          website: String(data.get("_gotcha") ?? ""),
        }),
      });

      if (response.ok) {
        try {
          localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
        } catch {
          /* storage blocked */
        }
        trackGenerateLead("contact_form");
        setIsSuccess(true);
        setFormData({ ...EMPTY_FORM });
        setConsent(false);
      } else {
        const body = await response.json().catch(() => null);
        setErrorMsg(body?.error?.message || "Could not submit your enquiry. Please email us directly.");
      }
    } catch {
      setErrorMsg("Network error while sending your enquiry. Please email info@timeglobaltech.com.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <JsonLd schema={TIME_GLOBAL_LOCAL_BUSINESS} />
      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">
        {/* Hero (Interactive 3D Stipple Open-Head & Floating Channels Stage) */}
        <section className="pt-12 sm:pt-16 pb-4 px-6 relative bg-background overflow-hidden border-b border-border/40">
          {/* Subtle emerald radial aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-[540px] h-[340px] rounded-full bg-primary/12 blur-[110px]"
          />

          <div className="max-w-6xl mx-auto text-center relative z-10">
            {/* Compact live availability pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-card/85 backdrop-blur-md border border-border text-xs font-medium text-muted-foreground mb-7 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-foreground font-semibold">Direct</span>
              <span className="opacity-35">·</span>
              <span>24h Reply</span>
              <span className="opacity-35">·</span>
              <span>NDA Protected</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-6xl md:text-[78px] font-bold mb-4 leading-[1.01] tracking-[-0.035em] text-foreground"
            >
              Start Your{" "}
              <span className="text-primary">Project,</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.55 }}
              className="font-sans text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed mb-7"
            >
              and discover how fast we can architect, build, and scale it together.
            </motion.p>

            {/* Dual Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-3 mb-4"
            >
              <button
                type="button"
                onClick={() => {
                  document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 px-7 py-3 rounded-none bg-foreground text-background text-sm font-semibold shadow-md hover:opacity-95 transition-all cursor-pointer"
              >
                <span>Get Free Proposal</span>
                <Send size={14} className="transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="https://wa.me/923148455430?text=I%20visited%20your%20website%20and%20would%20like%20to%20connect"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick("whatsapp", "contact_page_hero")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-card/85 backdrop-blur-md border border-border text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-all"
              >
                <MessageCircle size={15} className="text-emerald-500" />
                <span>WhatsApp Direct</span>
              </a>
            </motion.div>

            {/* Subtle trust line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28 }}
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-mono text-muted-foreground/80"
            >
              <span className="inline-flex items-center gap-1">
                <ShieldCheck size={12} className="text-primary" />
                120+ projects delivered
              </span>
              <span className="opacity-35">·</span>
              <span>Avg. reply &lt; 4h</span>
              <span className="opacity-35">·</span>
              <span>Global delivery</span>
            </motion.div>

            <ContactHeadArtwork />
          </div>
        </section>

        {/* Quick Contact Channel Strip (4 Animated Icon Cards) */}
        <section className="py-10 px-6 border-b border-border/50 bg-secondary/25">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Phone,
                label: "Call Us Directly",
                value: "+92 314 8455430",
                sub: "Mon–Sat · Fast Pickup",
                href: "tel:+923148455430",
                accent: "text-sky-500 bg-sky-500/10 border-sky-500/20",
                onClick: () => trackContactClick("phone", "contact_page_strip"),
              },
              {
                icon: Mail,
                label: "Email Leadership",
                value: "info@timeglobaltech.com",
                sub: "Avg. reply under 4h",
                href: "mailto:info@timeglobaltech.com",
                accent: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
                onClick: () => trackContactClick("email", "contact_page_strip"),
              },
              {
                icon: MessageCircle,
                label: "WhatsApp Chat",
                value: "Instant Messaging",
                sub: "Direct with our team",
                href: "https://wa.me/923148455430?text=I%20visited%20your%20website%20and%20would%20like%20to%20connect",
                external: true,
                accent: "text-green-500 bg-green-500/10 border-green-500/20",
                onClick: () => trackContactClick("whatsapp", "contact_page_strip"),
              },
              {
                icon: CalendarClock,
                label: "Book Discovery",
                value: "30-Min Strategy Call",
                sub: "Scope & cost roadmap",
                href: "#enquiry-form",
                accent: "text-violet-500 bg-violet-500/10 border-violet-500/20",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={item.onClick}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-start gap-4 p-5 bg-card border border-border hover:border-primary/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`w-11 h-11 shrink-0 border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${item.accent}`}>
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </span>
                      <ArrowUpRight size={14} className="text-muted-foreground/50 transition-all duration-200 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <div className="text-sm font-bold text-foreground truncate mt-1">
                      {item.value}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {item.sub}
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </section>

        {/* Main Content: Modernized Form + Direct Contact & Map */}
        <section id="enquiry-form" className="py-16 sm:py-20 px-6 scroll-mt-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left: Modern Editorial Enquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="relative bg-card border border-border overflow-hidden shadow-xl">
                {/* Crisp gradient top bar */}
                <div className="h-1 w-full bg-gradient-to-r from-primary via-emerald-400 to-cyan-400" />

                <div className="p-6 sm:p-9">
                  {isSuccess ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-14 text-center space-y-5"
                    >
                      <div className="w-16 h-16 rounded-full bg-primary/15 text-primary flex items-center justify-center mx-auto border border-primary/30">
                        <CheckCircle2 size={34} />
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold">
                        Thank you — Enquiry Received
                      </h2>
                      <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base leading-relaxed">
                        Our engineering leadership team has received your project details and will get
                        back to you within 24 hours.
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 pt-4">
                        <button
                          type="button"
                          onClick={() => setIsSuccess(false)}
                          className="px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition cursor-pointer"
                        >
                          Send another enquiry
                        </button>
                        <Link
                          href="/work"
                          className="px-6 py-3 bg-secondary border border-border text-sm font-semibold hover:border-primary transition"
                        >
                          Explore case studies
                        </Link>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-border/70">
                        <div>
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-primary font-semibold mb-2">
                            <Sparkles size={12} />
                            <span>Start a Conversation</span>
                          </div>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                            Tell us about your project
                          </h2>
                          <p className="text-sm text-muted-foreground mt-1">
                            Share your scope and timeline — we reply with a clear estimate inside 24 hours.
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-semibold">
                          <ShieldCheck size={12} /> NDA Ready
                        </span>
                      </div>

                      {/* Honeypot */}
                      <input
                        type="text"
                        name="_gotcha"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="hidden"
                      />

                      {/* Interactive Project Focus Chips */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                          What are you building?
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {TOPIC_OPTIONS.map((opt) => {
                            const active = formData.topic === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    topic: prev.topic === opt ? "" : opt,
                                  }))
                                }
                                className={`px-3.5 py-2 text-xs font-medium border transition-all cursor-pointer ${
                                  active
                                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                    : "bg-background/70 text-foreground/85 border-border hover:border-primary/60 hover:text-primary"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Name Row with Icons */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-firstName" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                            First Name *
                          </label>
                          <div className="relative">
                            <User size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                            <input
                              id="contact-firstName"
                              name="firstName"
                              type="text"
                              required
                              value={formData.firstName}
                              onChange={handleChange}
                              placeholder="Ali"
                              className={FIELD_ICON_CLS}
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="contact-lastName" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                            Last Name *
                          </label>
                          <div className="relative">
                            <User size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                            <input
                              id="contact-lastName"
                              name="lastName"
                              type="text"
                              required
                              value={formData.lastName}
                              onChange={handleChange}
                              placeholder="Khan"
                              className={FIELD_ICON_CLS}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Work Email */}
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Work Email *
                        </label>
                        <div className="relative">
                          <Mail size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@company.com"
                            className={FIELD_ICON_CLS}
                          />
                        </div>
                      </div>

                      {/* Collapsible Optional Fields */}
                      <div>
                        <button
                          type="button"
                          onClick={() => setShowOptional((v) => !v)}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/70 border border-border hover:border-primary/60 text-xs font-mono font-medium text-foreground transition cursor-pointer"
                        >
                          {showOptional ? <ChevronUp size={14} className="text-primary" /> : <ChevronDown size={14} className="text-primary" />}
                          <span>
                            {showOptional
                              ? "Hide phone, company & budget details"
                              : "Add phone, company, industry & budget (optional)"}
                          </span>
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {showOptional && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-4 p-5 bg-secondary/35 border border-border/80">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                                    Phone / WhatsApp
                                  </label>
                                  <div className="relative">
                                    <Phone size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                                    <input
                                      id="contact-phone"
                                      name="phone"
                                      type="tel"
                                      value={formData.phone}
                                      onChange={handleChange}
                                      placeholder="+92 300 0000000"
                                      className={FIELD_ICON_CLS}
                                    />
                                  </div>
                                </div>
                                <div>
                                  <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                                    Company
                                  </label>
                                  <div className="relative">
                                    <Building2 size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                                    <input
                                      id="contact-company"
                                      name="company"
                                      type="text"
                                      value={formData.company}
                                      onChange={handleChange}
                                      placeholder="Company name"
                                      className={FIELD_ICON_CLS}
                                    />
                                  </div>
                                </div>
                              </div>

                              <div>
                                <label htmlFor="contact-industry" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                                  Industry
                                </label>
                                <div className="relative">
                                  <Briefcase size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/70" />
                                  <select
                                    id="contact-industry"
                                    name="industry"
                                    value={formData.industry}
                                    onChange={handleChange}
                                    className={FIELD_ICON_CLS}
                                  >
                                    <option value="">Select industry</option>
                                    {INDUSTRY_OPTIONS.map((opt) => (
                                      <option key={opt} value={opt}>
                                        {opt}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>

                              <div>
                                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                  <DollarSign size={13} className="text-primary" />
                                  <span>Estimated Budget</span>
                                </label>
                                <div className="flex flex-wrap gap-2">
                                  {BUDGET_OPTIONS.map((opt) => {
                                    const active = formData.budgetRange === opt;
                                    return (
                                      <button
                                        key={opt}
                                        type="button"
                                        onClick={() =>
                                          setFormData((prev) => ({
                                            ...prev,
                                            budgetRange: prev.budgetRange === opt ? "" : opt,
                                          }))
                                        }
                                        className={`px-3.5 py-2 text-xs font-medium border transition-all cursor-pointer ${
                                          active
                                            ? "bg-foreground text-background border-foreground"
                                            : "bg-background text-foreground border-border hover:border-primary/60"
                                        }`}
                                      >
                                        {opt}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Message */}
                      <div>
                        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Project Details *
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your goals, timeline, and what you want to build..."
                          className={FIELD_CLS}
                        />
                      </div>

                      <label className="flex items-start gap-3 text-xs text-muted-foreground cursor-pointer select-none">
                        <input
                          type="checkbox"
                          required
                          checked={consent}
                          onChange={(e) => setConsent(e.target.checked)}
                          className="mt-0.5 h-4 w-4 border-border accent-primary shrink-0"
                        />
                        <span>
                          I agree to Time Global Tech processing my enquiry in accordance with the{" "}
                          <Link href="/privacy-policy" className="text-primary underline hover:opacity-80">
                            Privacy Policy
                          </Link>
                          .
                        </span>
                      </label>

                      {errorMsg && (
                        <div
                          role="alert"
                          className="p-3.5 bg-destructive/10 border border-destructive/30 text-destructive text-xs font-medium"
                        >
                          {errorMsg}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="group w-full min-h-[52px] px-6 py-3.5 bg-primary text-primary-foreground font-bold text-sm tracking-wide flex items-center justify-center gap-2.5 hover:opacity-95 transition disabled:opacity-60 cursor-pointer shadow-lg"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 size={17} className="animate-spin" /> Sending Enquiry…
                          </>
                        ) : (
                          <>
                            <span>Get Free Proposal &amp; Estimate</span>
                            <Send size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Right: Modern Direct Contact, Timeline & Framed Map */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              {/* What Happens Next — Animated Vertical Timeline */}
              <div className="bg-card border border-border p-6 sm:p-7 shadow-lg">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-display text-lg font-bold">What Happens Next?</h3>
                  <span className="text-[11px] font-mono text-primary font-semibold uppercase tracking-wider">
                    3 Steps
                  </span>
                </div>
                <ol className="relative space-y-5 before:content-[''] before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-[1px] before:bg-gradient-to-b before:from-primary before:via-border before:to-transparent">
                  {[
                    {
                      step: "01",
                      title: "Discovery Call (Within 24h)",
                      desc: "A principal engineer reviews your brief and aligns on technical goals.",
                    },
                    {
                      step: "02",
                      title: "Architecture & Quote (48h)",
                      desc: "Receive a clear roadmap, timeline, and transparent fixed or sprint quote.",
                    },
                    {
                      step: "03",
                      title: "Kickoff & Weekly Sprints",
                      desc: "NDA signed, staging link live from Week 1, zero surprises.",
                    },
                  ].map((item) => (
                    <li key={item.step} className="relative flex gap-4">
                      <span className="relative z-10 w-8 h-8 shrink-0 bg-primary text-primary-foreground font-mono text-[11px] font-bold flex items-center justify-center shadow-sm">
                        {item.step}
                      </span>
                      <div className="pt-0.5">
                        <div className="text-sm font-bold text-foreground">{item.title}</div>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Direct Office & Global Info Card */}
              <div className="bg-card border border-border p-6 sm:p-7 space-y-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold">Global Headquarters</h2>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
                    <Globe size={13} className="text-primary" /> Global Delivery
                  </span>
                </div>

                <div className="flex items-start gap-3.5 p-4 bg-secondary/45 border border-border/80">
                  <div className="w-10 h-10 shrink-0 bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      Office Address
                    </div>
                    <address className="not-italic text-sm text-foreground leading-relaxed mt-0.5">
                      Bungalow Office #1/2-L, Block 6, PECHS Society,
                      <br />
                      Shahrah-e-Faisal, PECHS, Karachi, 75350, Pakistan
                    </address>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="flex items-center gap-2.5 p-3 bg-secondary/35 border border-border/70 text-xs text-foreground">
                    <Clock size={15} className="text-primary shrink-0" />
                    <div>
                      <div className="text-[10px] font-mono text-muted-foreground uppercase">Response</div>
                      <div className="font-semibold">Under 24h</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 bg-secondary/35 border border-border/70 text-xs text-foreground">
                    <ShieldCheck size={15} className="text-primary shrink-0" />
                    <div>
                      <div className="text-[10px] font-mono text-muted-foreground uppercase">Security</div>
                      <div className="font-semibold">NDA Protected</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Framed Google Map with Header Bar */}
              <div className="bg-card border border-border overflow-hidden shadow-lg">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-secondary/35">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">
                    <MapPin size={13} className="text-primary" />
                    PECHS Block 6, Karachi
                  </span>
                  <a
                    href="https://www.google.com/maps?q=Block+6,+PECHS,+Shahrah-e-Faisal,+Karachi,+75350,+Pakistan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-primary hover:underline"
                  >
                    Open Map <ArrowUpRight size={12} />
                  </a>
                </div>
                <iframe
                  title="Time Global Tech Karachi Office Location"
                  src="https://www.google.com/maps?q=Block+6,+PECHS,+Shahrah-e-Faisal,+Karachi,+75350,+Pakistan&output=embed"
                  width="100%"
                  height="250"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0 block w-full grayscale-[20%] contrast-[1.03] hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
