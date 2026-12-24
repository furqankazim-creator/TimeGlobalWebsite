import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { trackContactClick } from "@/lib/tracking";
import FooterGlobeMap from "@/components/FooterGlobeMap";
import {
  FaLinkedinIn,
  FaGithub,
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";

const NAV_LINKS = [
  { label: "<about>", href: "/about" },
  { label: "<our work>", href: "/work" },
  { label: "<products>", href: "/products" },
  { label: "<services>", href: "/services" },
  { label: "<stories>", href: "/stories" },
  { label: "<blog>", href: "/blog" },
  { label: "<awards>", href: "/awards" },
  { label: "<careers>", href: "/careers" },
  { label: "<contact>", href: "/contact" },
];

const SERVICES_LINKS = [
  { label: "Custom Software Development", href: "/services/custom-software-development" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "AI Solutions & Automation", href: "/services/ai-solutions" },
  { label: "ERP & Enterprise Platforms", href: "/services/erp-and-enterprise-platforms" },
  { label: "IT Consulting", href: "/services/it-consulting" },
];

const SOCIAL = [
  { icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/company/timeglobaltech" },
  { icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/timeglobaltech/" },
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/timeglobal_tech/" },
  { icon: FaYoutube, label: "YouTube", href: "https://www.youtube.com/@timeglobaltech" },
  { icon: FaTiktok, label: "TikTok", href: "https://www.tiktok.com/@time.global.tech" },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/timeglobaltech" },
  { icon: FaPinterestP, label: "Pinterest", href: "https://www.pinterest.com/timeglobaltech/" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-secondary text-foreground">
      {/* Oversized subtle watermark wordmark — sits cleanly in the footer body above the solid legal bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-[62px] sm:bottom-[56px] flex justify-center overflow-hidden z-0"
      >
        <span className="font-display font-black uppercase tracking-[-0.045em] leading-[0.78] whitespace-nowrap text-[clamp(3.6rem,15vw,15rem)] bg-gradient-to-t from-slate-900/28 via-slate-800/20 to-emerald-700/10 dark:from-emerald-400/16 dark:via-white/[0.08] dark:to-white/[0.02] bg-clip-text text-transparent">
          Time Global
        </span>
      </div>

      {/* Main footer body (original UI + static globe artwork) */}
      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Brand column */}
          <div className="lg:col-span-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display font-bold text-xl tracking-tight mb-5 text-foreground"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-950 border border-border/60 p-1.5 shadow-sm shrink-0">
                <img
                  src="/assets/tg-logo.png"
                  alt="Time Global Tech Logo"
                  width="28"
                  height="28"
                  className="w-6 h-6 object-contain"
                />
              </span>
              Time Global Tech
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-[240px]">
              Delivering world-class custom software, web &amp; mobile apps, and AI solutions to startups and enterprises worldwide since 2013.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-foreground text-sm uppercase tracking-widest mb-5">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-mono text-sm text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-foreground text-sm uppercase tracking-widest mb-5">Services</h4>
            <ul className="flex flex-col gap-3">
              {SERVICES_LINKS.map((svc) => (
                <li key={svc.href}>
                  <Link
                    href={svc.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {svc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Static Globe (exact reference look, no spinning, no country labels) */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <FooterGlobeMap />
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-foreground text-sm uppercase tracking-widest mb-5">Contact</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="mailto:info@timeglobaltech.com"
                  onClick={() => trackContactClick("email", "footer")}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Mail size={15} className="mt-0.5 shrink-0 text-primary" />
                  info@timeglobaltech.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/923148455430?text=I%20visited%20your%20website%20and%20would%20like%20to%20connect"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick("phone", "footer")}
                  className="flex items-start gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <MessageCircle size={15} className="mt-0.5 shrink-0 text-primary" />
                  +92 314 8455430
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                <span>
                  Bungalow Office #1/2-L, Block 6, PECHS Society
                  <br />
                  Shahrah-e-Faisal, PECHS, Karachi, 75350
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Social links row */}
      <div className="relative z-10 border-t border-foreground/15 dark:border-white/15 bg-secondary/55 backdrop-blur-[2px]">
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          <span className="text-foreground text-sm font-semibold tracking-wide">Follow us:</span>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-7">
            {SOCIAL.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/85 hover:text-primary transition-all duration-200 hover:-translate-y-0.5"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="relative z-10 border-t border-foreground/15 dark:border-white/15 bg-background/95 backdrop-blur-sm">
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-foreground/80 text-xs font-medium">
            © 2013 to {new Date().getFullYear()} Time Global — AI based Software Development Agency — Pakistan Registered —{" "}
            <a
              href="https://www.pseb.org.pk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary underline-offset-2 hover:underline transition-colors"
            >
              PSEB
            </a>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/privacy-policy" className="text-xs font-medium text-foreground/80 hover:text-primary transition-colors cursor-pointer">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="text-xs font-medium text-foreground/80 hover:text-primary transition-colors cursor-pointer">
              Terms
            </Link>
            <Link href="/cookie-policy" className="text-xs font-medium text-foreground/80 hover:text-primary transition-colors cursor-pointer">
              Cookie Policy
            </Link>
            <Link href="/refund-policy" className="text-xs font-medium text-foreground/80 hover:text-primary transition-colors cursor-pointer">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
