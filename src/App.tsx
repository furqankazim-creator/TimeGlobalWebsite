import { lazy, Suspense, useEffect, useState, useCallback, type ComponentType } from "react";
import { Switch, Route, Redirect, useLocation } from "wouter";
import { MutationCache, QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { toast } from "@/hooks/use-toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ContactModalProvider } from "@/hooks/use-contact-modal";
import { JobModalProvider } from "@/hooks/use-job-modal";
import { ThemeProvider } from "@/hooks/use-theme";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { JsonLd, TIME_GLOBAL_ORG, TIME_GLOBAL_WEBSITE } from "@/components/JsonLd";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { useAnalytics } from "@/hooks/use-analytics";
import HomePage from "@/pages/HomePage";
import { Preloader } from "@/components/Preloader";
import { PageLoader } from "@/components/PageLoader";

/**
 * Wraps React.lazy with a one-time page reload if a dynamically imported
 * chunk fails to load (e.g. after a new deployment or dev server restart).
 */
function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
) {
  return lazy(async () => {
    const storageKey = "tg_chunk_retry";
    try {
      const mod = await importer();
      sessionStorage.removeItem(storageKey);
      return mod;
    } catch (err) {
      const hasRetried = sessionStorage.getItem(storageKey) === "1";
      if (!hasRetried && typeof window !== "undefined") {
        sessionStorage.setItem(storageKey, "1");
        window.location.reload();
        return new Promise<{ default: T }>(() => {});
      }
      sessionStorage.removeItem(storageKey);
      throw err;
    }
  });
}

const WorkPage = lazyWithRetry(() => import("@/pages/WorkPage"));
const ProductsPage = lazyWithRetry(() => import("@/pages/ProductsPage"));
const ProductDetailPage = lazyWithRetry(() => import("@/pages/ProductDetailPage"));
const ServicesPage = lazyWithRetry(() => import("@/pages/ServicesPage"));
const ServiceDetailPage = lazyWithRetry(() => import("@/pages/ServiceDetailPage"));
const ContactPage = lazyWithRetry(() => import("@/pages/ContactPage"));
const StoriesPage = lazyWithRetry(() => import("@/pages/StoriesPage"));
const StoryDetailPage = lazyWithRetry(() => import("@/pages/StoryDetailPage"));
const CareersPage = lazyWithRetry(() => import("@/pages/CareersPage"));
const AwardsPage = lazyWithRetry(() => import("@/pages/AwardsPage"));
const AboutPage = lazyWithRetry(() => import("@/pages/AboutPage"));
const BlogPage = lazyWithRetry(() => import("@/pages/BlogPage"));
const BlogPostPage = lazyWithRetry(() => import("@/pages/BlogPostPage"));
const ProjectPage = lazyWithRetry(() => import("@/pages/ProjectPage"));
const PrivacyPolicy = lazyWithRetry(() => import("@/pages/PrivacyPolicy"));
const TermsAndConditions = lazyWithRetry(() => import("@/pages/TermsAndConditions"));
const CookiePolicy = lazyWithRetry(() => import("@/pages/CookiePolicy"));
const RefundPolicy = lazyWithRetry(() => import("@/pages/RefundPolicy"));
const NotFoundPage = lazyWithRetry(() => import("@/pages/NotFoundPage"));
import ContactModal from "@/components/ContactModal";
import { JobApplicationModal } from "@/components/JobApplicationModal";
import ChatWidget from "@/components/ChatWidget";

// Lazy: keeps the admin bundle out of the public site's initial load.
const AdminApp = lazy(() => import("@/admin/AdminApp"));

/**
 * Every admin write confirms itself. Handled centrally on the mutation cache
 * rather than per-page, so a save added later is covered without anyone
 * remembering to wire up a toast.
 *
 * Opt out or relabel per mutation:
 *   meta: { silent: true }              — no toast (background writes)
 *   meta: { success: "Service saved" }  — custom confirmation
 */
declare module "@tanstack/react-query" {
  interface Register {
    mutationMeta: { silent?: boolean; success?: string };
  }
}

const mutationCache = new MutationCache({
  onSuccess: (_data, _vars, _ctx, mutation) => {
    // Gated on the admin surface: the public site has no mutations today, and
    // a future contact form shouldn't inherit admin-flavoured confirmations.
    if (!location.pathname.startsWith("/admin")) return;
    if (mutation.meta?.silent) return;
    toast({ title: mutation.meta?.success ?? "Saved" });
  },
  onError: (error, _vars, _ctx, mutation) => {
    if (!location.pathname.startsWith("/admin")) return;
    if (mutation.meta?.silent) return;
    toast({
      variant: "destructive",
      title: "Couldn't save",
      description: error instanceof Error ? error.message : "Something went wrong.",
    });
  },
});

const queryClient = new QueryClient({ mutationCache });

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/work" component={WorkPage} />
      <Route path="/work/:slug">{(p) => <ProjectPage slug={p.slug} />}</Route>
      <Route path="/products" component={ProductsPage} />
      <Route path="/products/:slug">{(p) => <ProductDetailPage slug={p.slug} />}</Route>
      <Route path="/case-studies" component={WorkPage} />
      <Route path="/case-study" component={WorkPage} />
      <Route path="/case-studies/:slug">{(p) => <ProjectPage slug={p.slug} />}</Route>
      <Route path="/case-study/:slug">{(p) => <ProjectPage slug={p.slug} />}</Route>
      <Route path="/services" component={ServicesPage} />
      <Route path="/services/:slug">{(p) => <ServiceDetailPage slug={p.slug} />}</Route>
      <Route path="/contact" component={ContactPage} />
      <Route path="/stories" component={StoriesPage} />
      <Route path="/stories/:slug">{(p) => <StoryDetailPage slug={p.slug} />}</Route>
      <Route path="/story" component={StoriesPage} />
      <Route path="/careers" component={CareersPage} />
      <Route path="/awards" component={AwardsPage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/:slug">{(p) => <BlogPostPage slug={p.slug} />}</Route>
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/privacy_and_policy">{() => <Redirect to="/privacy-policy" replace />}</Route>
      <Route path="/product">{() => <Redirect to="/products" replace />}</Route>
      <Route path="/product/:slug">{(p) => <Redirect to={`/products/${p.slug}`} replace />}</Route>
      <Route path="/terms-and-conditions" component={TermsAndConditions} />
      <Route path="/cookie-policy" component={CookiePolicy} />
      <Route path="/refund-policy" component={RefundPolicy} />
      <Route component={NotFoundPage} />
    </Switch>
  );
}

/** Fires a page-view event on every SPA route change. */
function AnalyticsWatcher() {
  useAnalytics();
  return null;
}

/** Scrolls window to top instantly on every route change. */
function ScrollToTop() {
  const [pathname] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

/** Listens for admin content updates across all browser tabs and refreshes website live */
function LiveCmsWatcher() {
  const qc = useQueryClient();
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "tg_cms_updated_at") {
        qc.invalidateQueries({ queryKey: ["cms"] });
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [qc]);
  return null;
}

const AdminFallback = () => (
  <div className="min-h-[100dvh] bg-background p-6 sm:p-10 flex flex-col gap-6" role="status" aria-label="Loading admin panel">
    <div className="tg-glass-shimmer h-14 border border-border/70 bg-card/55 backdrop-blur-xl px-6 flex items-center justify-between">
      <div className="h-4 w-32 bg-primary/20" />
      <div className="h-4 w-24 bg-foreground/10" />
    </div>
    <div className="grid sm:grid-cols-3 gap-5">
      <div className="tg-glass-shimmer h-28 border border-border/70 bg-card/55 backdrop-blur-xl" />
      <div className="tg-glass-shimmer h-28 border border-border/70 bg-card/55 backdrop-blur-xl" />
      <div className="tg-glass-shimmer h-28 border border-border/70 bg-card/55 backdrop-blur-xl" />
    </div>
    <div className="tg-glass-shimmer flex-1 min-h-[260px] border border-border/70 bg-card/55 backdrop-blur-xl" />
  </div>
);

function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const finishIntro = useCallback(() => setIntroComplete(true), []);
  const isAdmin = useLocation()[0].startsWith("/admin");

  if (!introComplete) return <Preloader onComplete={finishIntro} />;

  // The admin is a separate surface: no marketing modal or site chrome.
  if (isAdmin) {
    return (
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Suspense fallback={<AdminFallback />}>
              <AdminApp />
            </Suspense>
            <Toaster />
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <ContactModalProvider>
            <JobModalProvider>
            {/*
             * Skip-to-content: visually hidden until focused via keyboard Tab.
             * Targets #main-content which every page's <main> carries.
             * sr-only + focus:not-sr-only pattern keeps it out of the visual
             * flow while remaining fully accessible.
             */}
            <a
              href="#main-content"
              className={[
                "sr-only focus:not-sr-only",
                "fixed top-4 left-4 z-[9999]",
                "px-6 py-3 rounded-xl",
                "bg-primary text-white font-bold text-sm",
                "focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary",
                "transition-all",
              ].join(" ")}
            >
              Skip to main content
            </a>

            <ScrollToTop />

            {/* Organization + LocalBusiness & WebSite JSON-LD */}
            <JsonLd schema={TIME_GLOBAL_ORG} />
            <JsonLd schema={TIME_GLOBAL_WEBSITE} />

            {/* ErrorBoundary catches any unhandled JS error in the page tree */}
            <ErrorBoundary>
              <AnalyticsWatcher />
              <LiveCmsWatcher />
              <Suspense fallback={<PageLoader />}>
                <Router />
              </Suspense>
            </ErrorBoundary>

            <ContactModal />
            <JobApplicationModal />
            <ChatWidget />
            <CookieConsentBanner />
            <Toaster />
            </JobModalProvider>
          </ContactModalProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
