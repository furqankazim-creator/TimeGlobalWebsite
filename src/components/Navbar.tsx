import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useContactModal } from "@/hooks/use-contact-modal";
import { useTheme } from "@/hooks/use-theme";
import { Menu, X, Sun, Moon, ChevronDown, ArrowRight, Code2, Globe, Smartphone, Cpu, Layers, Briefcase } from "lucide-react";
import { CtaButton } from "@/components/ui/cta-button";
import { SERVICE_PAGES } from "@/data/servicePages";

const SERVICE_ICONS: Record<string, typeof Code2> = {
  "custom-software-development": Code2,
  "web-development": Globe,
  "mobile-app-development": Smartphone,
  "ai-solutions": Cpu,
  "erp-and-enterprise-platforms": Layers,
  "it-consulting": Briefcase,
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const [location] = useLocation();
  const { openModal } = useContactModal();
  const { theme, toggleTheme } = useTheme();

  const openServicesMenu = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServicesMenu = () => {
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  useEffect(() => {
    let prev = false;
    const handleScroll = () => {
      const isPast = window.scrollY > 20;
      if (isPast !== prev) {
        prev = isPast;
        setScrolled(isPast);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "<about>", href: "/about" },
    { label: "<our work>", href: "/work" },
    { label: "<services>", href: "/services" },
    { label: "<stories>", href: "/stories" },
    { label: "<blog>", href: "/blog" },
    { label: "<contact>", href: "/contact" },
  ];

  const isLinkActive = (href: string) => {
    if (location === href) return true;
    if (href === "/work" && (location.startsWith("/work") || location.startsWith("/case-stud"))) return true;
    if (href === "/services" && location.startsWith("/services")) return true;
    if (href === "/blog" && location.startsWith("/blog")) return true;
    return false;
  };

  return (
    <nav
      className={`fixed left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 shadow-lg shadow-black/5 border-b border-border backdrop-blur-xl"
          : "bg-transparent"
      }`}
      style={{ top: "0px" }}
    >
      <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl tracking-tight text-foreground cursor-pointer shrink-0">
          <img 
            src="/assets/tg-logo.png" 
            alt="Time Global Logo" 
            width="32"
            height="32"
            className="w-8 h-8 object-contain dark:invert-0 light-logo-filter"
          />
          Time Global
        </Link>

        {/* Desktop — industry pills (shown cleanly at xl+ so 1024–1279px laptops never wrap) */}
        <div className="hidden xl:flex items-center gap-2 shrink-0">
          <Link
            href="/services#services-breakdown"
            className="h-8 px-3.5 inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-primary/10 hover:bg-primary/20 text-primary font-display text-xs font-semibold tracking-wide border border-primary/25 hover:border-primary/50 transition-colors cursor-pointer"
            title="Explore Web & Software Development Services"
          >
            Web &amp; Software
          </Link>
          <Link
            href="/services#services-breakdown"
            className="h-8 px-3.5 inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-primary/10 hover:bg-primary/20 text-primary font-display text-xs font-semibold tracking-wide border border-primary/25 hover:border-primary/50 transition-colors cursor-pointer"
            title="Explore AI & Automation Solutions"
          >
            AI &amp; Automation
          </Link>
        </div>

        {/* Desktop — nav links */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8 font-mono text-sm text-muted-foreground shrink-0">
          {navLinks.map((link) => {
            if (link.href === "/services") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={closeServicesMenu}
                >
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className={`inline-flex items-center gap-1 ${
                      isLinkActive("/services") ? "text-primary font-bold" : "text-muted-foreground"
                    } hover:text-primary transition-colors duration-200 cursor-pointer whitespace-nowrap`}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${servicesOpen ? "rotate-180 text-primary" : ""}`}
                    />
                  </Link>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px] z-50 font-sans"
                      >
                        <div className="rounded-2xl bg-card/95 backdrop-blur-xl border border-border shadow-2xl p-4">
                          <div className="grid grid-cols-2 gap-2">
                            {SERVICE_PAGES.map((svc) => {
                              const Icon = SERVICE_ICONS[svc.slug] || Code2;
                              return (
                                <Link
                                  key={svc.slug}
                                  href={`/services/${svc.slug}`}
                                  onClick={() => setServicesOpen(false)}
                                  className="group flex items-start gap-3 p-3 rounded-xl hover:bg-secondary/80 border border-transparent hover:border-border/80 transition"
                                >
                                  <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                                    <Icon size={17} />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="text-sm font-semibold text-foreground group-hover:text-primary transition truncate">
                                      {svc.name}
                                    </div>
                                    <div className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                                      {svc.shortDesc}
                                    </div>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="mt-3 pt-3 border-t border-border/60 flex items-center justify-end px-2">
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                            >
                              Explore All Services <ArrowRight size={13} />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`${
                  isLinkActive(link.href) ? "text-primary font-bold" : "text-muted-foreground"
                } hover:text-primary transition-colors duration-200 cursor-pointer whitespace-nowrap`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop — theme toggle + CTA */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <div
            role="button"
            tabIndex={0}
            onClick={toggleTheme}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleTheme(); } }}
            data-testid="button-theme-toggle"
            className="w-10 h-10 shrink-0 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-secondary/60 transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </div>
          <CtaButton onClick={openModal} data-testid="button-lets-talk-nav" size="md" className="whitespace-nowrap shrink-0">
            Get Free Proposal
          </CtaButton>
        </div> 

        {/* Mobile hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className="w-9 h-9 rounded-lg flex items-center justify-center text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="button-mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain px-6 py-6 flex flex-col gap-5">
              <div className="flex gap-3">
                <Link
                  href="/services#services-breakdown"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold border border-primary/20 hover:bg-primary/20 transition-all cursor-pointer"
                >
                  Web & Software
                </Link>
                <Link
                  href="/services#services-breakdown"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold border border-primary/20 hover:bg-primary/20 transition-all cursor-pointer"
                >
                  AI & Automation
                </Link>
              </div>
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => {
                  if (link.href === "/services") {
                    return (
                      <div key={link.href} className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <Link
                            href="/services"
                            onClick={() => { setIsOpen(false); window.scrollTo(0, 0); }}
                            className={`font-mono text-base ${isLinkActive("/services") ? "text-primary font-bold" : "text-muted-foreground"} hover:text-primary transition-colors cursor-pointer`}
                          >
                            {link.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((v) => !v)}
                            aria-label="Toggle services submenu"
                            className="p-1.5 rounded-lg border border-border text-muted-foreground hover:text-primary"
                          >
                            <ChevronDown size={15} className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                          </button>
                        </div>
                        {mobileServicesOpen && (
                          <div className="pl-3 border-l border-border/70 flex flex-col gap-2.5 py-1">
                            {SERVICE_PAGES.map((svc) => (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                onClick={() => { setIsOpen(false); window.scrollTo(0, 0); }}
                                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                              >
                                {svc.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => { setIsOpen(false); window.scrollTo(0, 0); }}
                      className={`font-mono text-base ${isLinkActive(link.href) ? "text-primary font-bold" : "text-muted-foreground"} hover:text-primary transition-colors cursor-pointer`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
              <CtaButton
                onClick={() => { setIsOpen(false); openModal(); }}
                className="mt-2 w-full"
              >
                Get Free Proposal
              </CtaButton> 
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
