import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ShieldCheck } from "lucide-react";
import { applyConsentChoice, getSavedConsent } from "@/lib/tracking";

/**
 * Cookie Consent Banner wired to Google Consent Mode v2.
 * Analytics and ad storage default to "denied" (set in index.html) until
 * the visitor explicitly accepts. Positioned bottom-left so it never covers
 * the bottom-right chat bubble or mobile enquiry buttons.
 */
export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = getSavedConsent();
    if (saved) {
      applyConsentChoice(saved);
      setVisible(false);
    } else {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: "granted" | "denied") => {
    applyConsentChoice(choice);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-[60] rounded-2xl border border-border bg-card/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl text-foreground"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
          <ShieldCheck size={18} />
        </div>
        <div className="space-y-3 text-xs leading-relaxed">
          <p className="text-foreground/90">
            We use cookies for <strong>Google Analytics 4</strong> and the <strong>Meta Pixel</strong>{" "}
            (via Google Tag Manager) to measure site traffic and enquiries. Tracking stays off until
            you accept. Read our{" "}
            <Link href="/privacy-policy" className="text-primary underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice("granted")}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition cursor-pointer"
            >
              Accept analytics
            </button>
            <button
              type="button"
              onClick={() => handleChoice("denied")}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-secondary border border-border text-muted-foreground hover:text-foreground transition cursor-pointer"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
