import { useState, useRef } from "react";
import { motion } from "framer-motion";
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
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HeroBackdrop } from "@/components/HeroBackdrop";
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
  "w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20";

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
        {/* Hero (Matches Work, Services, Stories, Awards & About pages) */}
        <section className="pt-24 pb-20 px-6 relative bg-secondary overflow-hidden border-b border-border/50">
          <HeroBackdrop />
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-lg bg-primary/10 text-primary font-mono text-sm font-bold mb-8 border border-primary/20"
            >
              {"<Contact Us/>"}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-bold mb-8 leading-[1.05] tracking-tight"
            >
              Start Your Software <br />
              <span className="text-primary italic">Or AI Project.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
            >
              Time Global Tech is a global software engineering company building custom web applications, mobile apps, enterprise ERP platforms, and AI automation systems. Tell us about your project and our team will respond within 24 hours.
            </motion.p>
          </div>
        </section>

        {/* Main Content: Form + Direct Contact & Map */}
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Full Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-xl">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-5"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/15 text-primary flex items-center justify-center mx-auto">
                      <CheckCircle2 size={34} />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold">Thank you — Enquiry Received</h2>
                    <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base leading-relaxed">
                      Our engineering leadership team has received your project details and will get
                      back to you within 24 hours.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setIsSuccess(false)}
                        className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition"
                      >
                        Send another enquiry
                      </button>
                      <Link
                        href="/work"
                        className="px-5 py-2.5 rounded-xl bg-secondary border border-border text-sm font-semibold hover:bg-muted transition"
                      >
                        Explore case studies
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="mb-2">
                      <h2 className="text-2xl font-bold">Project Enquiry Form</h2>
                      <p className="text-sm text-muted-foreground mt-1">
                        Share your scope, timeline, or questions. Average response under 24 hours.
                      </p>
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-firstName" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          First Name *
                        </label>
                        <input
                          id="contact-firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          placeholder="Ali"
                          className={FIELD_CLS}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-lastName" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Last Name *
                        </label>
                        <input
                          id="contact-lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={handleChange}
                          placeholder="Khan"
                          className={FIELD_CLS}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className={FIELD_CLS}
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-topic" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          What Are You Building?
                        </label>
                        <select
                          id="contact-topic"
                          name="topic"
                          value={formData.topic}
                          onChange={handleChange}
                          className={FIELD_CLS}
                        >
                          <option value="">Select project focus</option>
                          {TOPIC_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => setShowOptional((v) => !v)}
                        className="text-xs font-mono text-primary hover:underline cursor-pointer"
                      >
                        {showOptional
                          ? "− Hide optional company, phone & budget fields"
                          : "+ Add phone, company, industry & budget (optional)"}
                      </button>
                    </div>

                    {showOptional && (
                      <div className="space-y-4 p-4 rounded-xl bg-secondary/40 border border-border/60">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                              Phone / WhatsApp
                            </label>
                            <input
                              id="contact-phone"
                              name="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="+92 300 0000000"
                              className={FIELD_CLS}
                            />
                          </div>
                          <div>
                            <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                              Company
                            </label>
                            <input
                              id="contact-company"
                              name="company"
                              type="text"
                              value={formData.company}
                              onChange={handleChange}
                              placeholder="Company name"
                              className={FIELD_CLS}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="contact-industry" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                              Industry
                            </label>
                            <select
                              id="contact-industry"
                              name="industry"
                              value={formData.industry}
                              onChange={handleChange}
                              className={FIELD_CLS}
                            >
                              <option value="">Select industry</option>
                              {INDUSTRY_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label htmlFor="contact-budget" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                              Estimated Budget
                            </label>
                            <select
                              id="contact-budget"
                              name="budgetRange"
                              value={formData.budgetRange}
                              onChange={handleChange}
                              className={FIELD_CLS}
                            >
                              <option value="">Select budget range</option>
                              {BUDGET_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    )}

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
                        className="mt-0.5 h-4 w-4 rounded border-border accent-primary shrink-0"
                      />
                      <span>
                        I agree to Time Global Tech processing my enquiry in accordance with the{" "}
                        <Link href="/privacy-policy" className="text-primary underline">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs font-medium"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full min-h-[48px] px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-60 cursor-pointer shadow-lg"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={16} className="animate-spin" /> Sending Enquiry…
                        </>
                      ) : (
                        <>
                          <Send size={16} /> Get Free Proposal &amp; Estimate
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right: Direct Contact Details + Karachi Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-card border border-border p-6 sm:p-8 space-y-6 shadow-lg">
                <h2 className="text-xl font-bold">Direct Contact</h2>

                <div className="space-y-4">
                  <a
                    href="mailto:info@timeglobaltech.com"
                    onClick={() => trackContactClick("email", "contact_page")}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-secondary/50 border border-border/80 hover:border-primary/50 transition min-h-[48px]"
                  >
                    <Mail size={18} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        Email
                      </div>
                      <div className="text-sm font-semibold text-foreground">
                        info@timeglobaltech.com
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+923148455431"
                    onClick={() => trackContactClick("phone", "contact_page")}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-secondary/50 border border-border/80 hover:border-primary/50 transition min-h-[48px]"
                  >
                    <Phone size={18} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        Phone
                      </div>
                      <div className="text-sm font-semibold text-foreground">
                        +92 314 8455431
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/923148455431?text=I%20visited%20your%20website%20and%20would%20like%20to%20connect"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContactClick("whatsapp", "contact_page")}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-secondary/50 border border-border/80 hover:border-primary/50 transition min-h-[48px]"
                  >
                    <MessageCircle size={18} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        WhatsApp
                      </div>
                      <div className="text-sm font-semibold text-foreground">
                        Chat with our team on WhatsApp
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-secondary/50 border border-border/80">
                    <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        Karachi Office
                      </div>
                      <address className="not-italic text-sm text-foreground leading-relaxed">
                        Bungalow Office #1/2-L, Block 6, PECHS Society,
                        <br />
                        Shahrah-e-Faisal, PECHS, Karachi, 75350, Pakistan
                      </address>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/60 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} className="text-primary" /> Average response under 24 hours
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-primary" /> NDA available on request
                  </span>
                </div>
              </div>

              {/* What happens next — 3-step trust clarity */}
              <div className="rounded-2xl bg-card border border-border p-6 space-y-4 shadow-lg">
                <h3 className="text-base font-bold">What Happens Next?</h3>
                <ol className="space-y-3 text-xs text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/15 text-primary font-mono font-bold flex items-center justify-center shrink-0">1</span>
                    <span><strong className="text-foreground">Discovery Call (Within 24h):</strong> A principal engineer reviews your brief and aligns on goals.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/15 text-primary font-mono font-bold flex items-center justify-center shrink-0">2</span>
                    <span><strong className="text-foreground">Scope &amp; Estimate (48h):</strong> You receive a clear architecture plan, timeline, and transparent quote.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/15 text-primary font-mono font-bold flex items-center justify-center shrink-0">3</span>
                    <span><strong className="text-foreground">Weekly Sprint Delivery:</strong> NDA signed, live staging link from Week 1, zero surprises.</span>
                  </li>
                </ol>
              </div>

              {/* Embedded Google Map */}
              <div className="rounded-2xl bg-card border border-border overflow-hidden shadow-lg">
                <iframe
                  title="Time Global Tech Karachi Office Location"
                  src="https://www.google.com/maps?q=Block+6,+PECHS,+Shahrah-e-Faisal,+Karachi,+75350,+Pakistan&output=embed"
                  width="100%"
                  height="280"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="border-0 block w-full"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
