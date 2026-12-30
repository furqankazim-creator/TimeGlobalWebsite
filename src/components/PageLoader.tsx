import { GlassCardSkeleton } from "@/components/GlassCardLoader";

/**
 * Global frosted-glass route loader shown during lazy page transitions.
 * Matches both light and dark themes seamlessly.
 */
export function PageLoader() {
  return (
    <div
      className="min-h-[100dvh] w-full bg-background text-foreground flex flex-col"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      {/* Top emerald glass progress hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-border/50 overflow-hidden">
        <div className="h-full w-2/5 bg-gradient-to-r from-transparent via-primary to-emerald-400 animate-[tg-progress_1.1s_ease-in-out_infinite]" />
      </div>

      {/* Navbar glass placeholder */}
      <div className="h-[72px] w-full border-b border-border/60 bg-card/45 backdrop-blur-xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary/20 border border-primary/30" />
          <span className="font-display font-bold text-base tracking-tight text-foreground">
            Time Global
          </span>
        </div>
        <div className="hidden md:flex items-center gap-5">
          <div className="h-3 w-14 bg-foreground/10 tg-glass-shimmer" />
          <div className="h-3 w-16 bg-foreground/10 tg-glass-shimmer" />
          <div className="h-3 w-16 bg-foreground/10 tg-glass-shimmer" />
          <div className="h-3 w-14 bg-foreground/10 tg-glass-shimmer" />
        </div>
        <div className="h-9 w-28 bg-primary/20 border border-primary/30 tg-glass-shimmer" />
      </div>

      {/* Hero + Cards frosted-glass shimmer */}
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 flex-1">
        <div className="tg-glass-shimmer border border-border/70 bg-card/50 backdrop-blur-xl p-8 sm:p-14 text-center space-y-5">
          <div className="h-5 w-28 mx-auto bg-primary/15 border border-primary/25" />
          <div className="h-12 sm:h-14 w-3/4 max-w-xl mx-auto bg-foreground/10" />
          <div className="h-4 w-2/3 max-w-lg mx-auto bg-foreground/[0.07]" />
          <div className="flex items-center justify-center gap-3 pt-2">
            <div className="h-11 w-36 bg-primary/20 border border-primary/30" />
            <div className="h-11 w-32 bg-secondary/80 border border-border/70" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCardSkeleton lines={2} />
          <GlassCardSkeleton lines={2} />
          <GlassCardSkeleton lines={2} />
        </div>
      </div>
    </div>
  );
}
