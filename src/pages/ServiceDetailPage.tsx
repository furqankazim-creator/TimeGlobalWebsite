import { Link } from "wouter";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, HelpCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CollaborateCTA from "@/components/CollaborateCTA";
import { CtaButton } from "@/components/ui/cta-button";
import { JsonLd } from "@/components/JsonLd";
import { usePageMeta } from "@/lib/usePageMeta";
import { getServicePage, SERVICE_PAGES } from "@/data/servicePages";
import { STATIC_PROJECTS } from "@/data/staticContent";
import NotFoundPage from "@/pages/NotFoundPage";

export default function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getServicePage(slug);

  usePageMeta({
    title: service ? service.seoTitle : "Service Not Found",
    description: service?.seoDescription,
    ogImage: service?.heroImage,
    canonical: service ? `https://timeglobaltech.com/services/${service.slug}` : undefined,
    noIndex: !service,
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedProjects = STATIC_PROJECTS.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );
  const otherServices = SERVICE_PAGES.filter((s) => s.slug !== service.slug);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <JsonLd
        schema={{
          type: "Service",
          name: service.name,
          description: service.seoDescription,
          url: `https://timeglobaltech.com/services/${service.slug}`,
        }}
      />
      <JsonLd
        schema={{
          type: "BreadcrumbList",
          items: [
            { name: "Home", url: "https://timeglobaltech.com/" },
            { name: "Services", url: "https://timeglobaltech.com/services" },
            { name: service.name, url: `https://timeglobaltech.com/services/${service.slug}` },
          ],
        }}
      />
      {service.faqs.length > 0 && (
        <JsonLd
          schema={{
            type: "FAQPage",
            items: service.faqs.map((f) => ({ question: f.question, answer: f.answer })),
          }}
        />
      )}

      <Navbar />
      <div className="h-[72px] shrink-0" />

      <main id="main-content" className="flex-1">
        {/* Hero with high-resolution service visual */}
        <section className="pt-14 pb-16 px-6 border-b border-border/50 relative overflow-hidden bg-secondary/40">
          <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto relative z-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-primary mb-6 transition"
            >
              <ArrowLeft size={14} /> All Services
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs text-primary uppercase tracking-[0.22em] mb-3">
                  {service.eyebrow}
                </p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] mb-5">
                  {service.h1}
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mb-8">
                  {service.intro}
                </p>
                <div className="flex flex-wrap gap-3">
                  <CtaButton size="lg" arrow href="/contact">
                    Get Free Proposal
                  </CtaButton>
                  <CtaButton size="lg" variant="glass" href="/work">
                    View Case Studies
                  </CtaButton>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-border/60 shadow-2xl bg-card aspect-[16/10] relative">
                  <img
                    src={service.heroImage}
                    alt={service.heroImageAlt}
                    width="1400"
                    height="875"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-white/90">
                    <span className="px-2.5 py-1 rounded bg-background/80 border border-border text-primary font-bold">
                      {service.name}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-background/80 border border-border text-foreground">
                      120+ Projects
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Overview & Capabilities */}
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold">How We Deliver {service.name}</h2>
              {service.paragraphs.map((p, idx) => (
                <p key={idx} className="text-muted-foreground leading-relaxed text-base">
                  {p}
                </p>
              ))}

              {/* SEO Keyword & Domain Focus Tags */}
              <div className="pt-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
                  Core Search &amp; Domain Specializations
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 border border-primary/20 text-primary"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-card border border-border p-6 space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Layers size={18} className="text-primary" /> Core Capabilities
                </h3>
                <ul className="space-y-3">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-foreground/90">
                      <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-card border border-border p-6 space-y-3">
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
                  Technologies We Use
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-secondary border border-border text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Step Delivery Process */}
        <section className="py-16 px-6 border-t border-border/50 bg-secondary/15">
          <div className="max-w-7xl mx-auto">
            <p className="font-mono text-xs text-primary uppercase tracking-[0.2em] mb-2">
              Delivery Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">
              From Discovery to Production Launch
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-card border border-border p-6 space-y-3"
                >
                  <span className="font-mono text-xs font-bold text-primary">STEP {item.step}</span>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Case Studies */}
        {relatedProjects.length > 0 && (
          <section className="py-16 px-6 border-t border-border/50 bg-secondary/20">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <p className="font-mono text-xs text-primary uppercase tracking-[0.2em] mb-2">
                    Proven Work
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold">Related Case Studies</h2>
                </div>
                <Link
                  href="/work"
                  className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
                >
                  All case studies <ArrowRight size={14} />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/work/${proj.slug}`}
                    className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 transition flex flex-col"
                  >
                    {proj.coverImage?.url && (
                      <div className="aspect-[16/10] overflow-hidden bg-secondary">
                        <img
                          src={proj.coverImage.url}
                          alt={proj.coverImage.alt || proj.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono text-primary mb-1">{proj.client}</p>
                        <h3 className="font-bold text-base leading-snug group-hover:text-primary transition">
                          {proj.title}
                        </h3>
                      </div>
                      <span className="text-xs font-semibold text-muted-foreground group-hover:text-primary inline-flex items-center gap-1">
                        Read case study <ArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Service FAQs */}
        {service.faqs.length > 0 && (
          <section className="py-14 px-6 border-t border-border/50">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <HelpCircle size={20} className="text-primary" /> Frequently Asked Questions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {service.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-2xl bg-card border border-border p-6 space-y-2"
                  >
                    <h3 className="font-bold text-base">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Explore Other Services */}
        <section className="py-14 px-6 border-t border-border/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xl font-bold mb-5">Explore Other Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition flex items-center justify-between text-sm font-semibold"
                >
                  <span>{s.name}</span>
                  <ArrowRight size={14} className="text-primary shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CollaborateCTA />
      </main>

      <Footer />
    </div>
  );
}
