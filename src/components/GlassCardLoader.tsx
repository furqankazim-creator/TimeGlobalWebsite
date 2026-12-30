import React from "react";

/**
 * Frosted-glass shimmer card skeleton loader.
 * Matches Time Global's sharp architectural cards in both light & dark themes.
 */
export function GlassCardSkeleton({
  className = "",
  showImage = true,
  lines = 3,
}: {
  className?: string;
  showImage?: boolean;
  lines?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`tg-glass-shimmer relative overflow-hidden border border-border/70 bg-card/55 backdrop-blur-xl ${className}`}
    >
      <div className="h-[2px] w-full bg-gradient-to-r from-primary/35 via-emerald-400/20 to-transparent" />
      {showImage && (
        <div className="aspect-[16/10] w-full bg-secondary/70 border-b border-border/50" />
      )}
      <div className="p-5 sm:p-6 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="h-4 w-20 bg-primary/15 border border-primary/20" />
          <div className="h-4 w-10 bg-secondary/80" />
        </div>
        <div className="h-5 w-4/5 bg-foreground/10" />
        <div className="space-y-2 pt-1">
          {Array.from({ length: lines }).map((_, i) => (
            <div
              key={i}
              className="h-3.5 bg-foreground/[0.07]"
              style={{ width: i === lines - 1 ? "62%" : "100%" }}
            />
          ))}
        </div>
        <div className="pt-4 border-t border-border/50 flex items-center justify-between">
          <div className="h-3.5 w-24 bg-primary/15" />
          <div className="h-7 w-7 bg-secondary/80 border border-border/60" />
        </div>
      </div>
    </div>
  );
}

/**
 * Responsive grid of frosted-glass card skeletons for Work / Blog / Stories sections.
 */
export function GlassCardGridSkeleton({
  count = 6,
  cols = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
}: {
  count?: number;
  cols?: string;
}) {
  return (
    <div className={`grid ${cols} gap-6`} role="status" aria-label="Loading content">
      {Array.from({ length: count }).map((_, i) => (
        <GlassCardSkeleton key={i} />
      ))}
    </div>
  );
}

/**
 * Full frosted-glass skeleton layout for Case Study & Detail pages.
 */
export function GlassDetailSkeleton() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8" role="status" aria-label="Loading case study">
      {/* Hero header glass skeleton */}
      <div className="tg-glass-shimmer border border-border/70 bg-card/55 backdrop-blur-xl p-8 sm:p-12 space-y-5">
        <div className="h-4 w-32 bg-primary/15 border border-primary/20" />
        <div className="h-11 w-3/4 bg-foreground/10" />
        <div className="h-5 w-1/2 bg-foreground/[0.07]" />
        <div className="flex gap-3 pt-2">
          <div className="h-11 w-28 bg-secondary/80 border border-border/60" />
          <div className="h-11 w-36 bg-primary/20 border border-primary/30" />
        </div>
      </div>

      {/* Hero media glass skeleton */}
      <div className="tg-glass-shimmer aspect-[16/9] lg:aspect-[21/9] w-full border border-border/70 bg-card/55 backdrop-blur-xl" />

      {/* KPI strip glass skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border border-border/70 bg-card/55 backdrop-blur-xl divide-y sm:divide-y-0 sm:divide-x divide-border/60">
        {[0, 1, 2].map((i) => (
          <div key={i} className="tg-glass-shimmer p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/15 border border-primary/25 shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="h-3 w-20 bg-foreground/[0.08]" />
              <div className="h-5 w-32 bg-foreground/12" />
            </div>
          </div>
        ))}
      </div>

      {/* Content + Sidebar glass skeleton */}
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <GlassCardSkeleton showImage={false} lines={4} />
          <GlassCardSkeleton showImage={false} lines={4} />
        </div>
        <div className="lg:col-span-4 space-y-6">
          <GlassCardSkeleton showImage={false} lines={3} />
        </div>
      </div>
    </div>
  );
}
