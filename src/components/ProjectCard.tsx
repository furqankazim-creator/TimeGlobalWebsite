import { useEffect, useRef, useState, useCallback, createContext, useContext, forwardRef } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Github, ExternalLink, ArrowLeft, ArrowRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";

// ─── Utility ──────────────────────────────────────────────────────────────────

export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

// ─── Card ─────────────────────────────────────────────────────────────────────

export const Card = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("rounded-xl border bg-card text-card-foreground shadow", className)} {...props} />
  )
);
Card.displayName = "Card";

export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

export const CardTitle = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("font-semibold leading-none tracking-tight", className)} {...props} />
  )
);
CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
  )
);
CardDescription.displayName = "CardDescription";

export const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

export const CardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
  )
);
CardFooter.displayName = "CardFooter";

// ─── Carousel ─────────────────────────────────────────────────────────────────

type CarouselApi = ReturnType<typeof useEmblaCarousel>[1];

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: CarouselApi;
  opts?: Parameters<typeof useEmblaCarousel>[0];
  orientation: "horizontal" | "vertical";
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
};

const CarouselContext = createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = useContext(CarouselContext);
  if (!context) throw new Error("useCarousel must be used within a <Carousel />");
  return context;
}

type CarouselProps = React.HTMLAttributes<HTMLDivElement> & {
  opts?: Parameters<typeof useEmblaCarousel>[0];
  plugins?: Parameters<typeof useEmblaCarousel>[1];
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};

export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(
  ({ orientation = "horizontal", opts, setApi, plugins, className, children, ...props }, ref) => {
    const [carouselRef, api] = useEmblaCarousel(
      { ...opts, axis: orientation === "horizontal" ? "x" : "y" },
      plugins,
    );
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const onSelect = useCallback((api: CarouselApi) => {
      if (!api) return;
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    }, []);

    const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
    const scrollNext = useCallback(() => api?.scrollNext(), [api]);

    const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); scrollPrev(); }
      else if (event.key === "ArrowRight") { event.preventDefault(); scrollNext(); }
    }, [scrollPrev, scrollNext]);

    useEffect(() => { if (api && setApi) setApi(api); }, [api, setApi]);
    useEffect(() => {
      if (!api) return;
      onSelect(api);
      api.on("reInit", onSelect);
      api.on("select", onSelect);
      return () => { api?.off("select", onSelect); };
    }, [api, onSelect]);

    return (
      <CarouselContext.Provider value={{
        carouselRef, api, opts,
        orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev, scrollNext, canScrollPrev, canScrollNext,
      }}>
        <div
          ref={ref}
          onKeyDownCapture={handleKeyDown}
          className={cn("relative", className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  }
);
Carousel.displayName = "Carousel";

export const CarouselContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { carouselRef, orientation } = useCarousel();
    return (
      <div ref={carouselRef} className="overflow-hidden">
        <div
          ref={ref}
          className={cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className)}
          {...props}
        />
      </div>
    );
  }
);
CarouselContent.displayName = "CarouselContent";

export const CarouselItem = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { orientation } = useCarousel();
    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={cn(
          "min-w-0 shrink-0 grow-0 basis-full",
          orientation === "horizontal" ? "pl-4" : "pt-4",
          className,
        )}
        {...props}
      />
    );
  }
);
CarouselItem.displayName = "CarouselItem";

export const CarouselPrevious = forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => {
    const { orientation, scrollPrev, canScrollPrev } = useCarousel();
    return (
      <button
        ref={ref}
        className={cn(
          "absolute h-8 w-8 rounded-full border bg-background shadow flex items-center justify-center disabled:opacity-50",
          orientation === "horizontal" ? "-left-12 top-1/2 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
          className,
        )}
        disabled={!canScrollPrev}
        onClick={scrollPrev}
        {...props}
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="sr-only">Previous slide</span>
      </button>
    );
  }
);
CarouselPrevious.displayName = "CarouselPrevious";

export const CarouselNext = forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, ...props }, ref) => {
    const { orientation, scrollNext, canScrollNext } = useCarousel();
    return (
      <button
        ref={ref}
        className={cn(
          "absolute h-8 w-8 rounded-full border bg-background shadow flex items-center justify-center disabled:opacity-50",
          orientation === "horizontal" ? "-right-12 top-1/2 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
          className,
        )}
        disabled={!canScrollNext}
        onClick={scrollNext}
        {...props}
      >
        <ArrowRight className="h-4 w-4" />
        <span className="sr-only">Next slide</span>
      </button>
    );
  }
);
CarouselNext.displayName = "CarouselNext";

// ─── ProjectCard ──────────────────────────────────────────────────────────────

export interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  tags?: string[];
  technologies?: string[];
  liveUrl?: string;
  githubUrl?: string;
  index?: number;
  wide?: boolean;
}

export function ProjectCard({
  image,
  title,
  description,
  tags = [],
  technologies = [],
  liveUrl = "#",
  githubUrl = "#",
  index = 0,
  wide = false,
}: ProjectCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { setVisible(true); io.unobserve(e.target); }
      }),
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      style={{ transitionDelay: visible ? `${index * 70}ms` : "0ms" }}
      className={cn(
        "group relative isolate overflow-hidden border border-border/60 hover:border-primary/70 bg-slate-950",
        wide ? "aspect-[3/2] sm:col-span-2" : "aspect-[4/5]",
        "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        "hover:-translate-y-1.5 hover:shadow-[0_24px_55px_-20px_rgba(0,0,0,0.65)]",
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
      )}
    >
      {/* Top Emerald Accent Bar sliding across on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[3px] w-0 bg-gradient-to-r from-primary via-emerald-400 to-teal-300 group-hover:w-full transition-all duration-500 ease-out z-20"
      />

      <img
        src={image}
        alt={`${title} project preview`}
        loading="lazy"
        width={1024}
        height={1024}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200";
        }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-black/15" />

      {/* Whole-card link so clicking anywhere navigates into the case study */}
      {liveUrl.startsWith("/") ? (
        <Link
          href={liveUrl}
          aria-label={`View case study: ${title}`}
          className="absolute inset-0 z-[1] cursor-pointer"
        />
      ) : (
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`View case study: ${title}`}
          className="absolute inset-0 z-[1] cursor-pointer"
        />
      )}

      {/* Clean Minimal Top Row: Primary Category + crisp +N counter (Uncluttered!) */}
      <div className="absolute left-4 top-4 right-4 z-10 flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {tags.slice(0, 2).map((t, idx) => (
            <span
              key={t}
              className={cn(
                "px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider backdrop-blur-md border",
                idx === 0
                  ? "bg-primary text-primary-foreground border-primary/80"
                  : "bg-black/60 text-white border-white/20"
              )}
            >
              {t}
            </span>
          ))}
          {tags.length > 2 && (
            <span className="px-2 py-1 text-[10px] font-mono font-semibold bg-black/55 text-white/80 backdrop-blur-md border border-white/15">
              +{tags.length - 2}
            </span>
          )}
        </div>

        {/* Crisp Architectural Arrow Action Button */}
        {liveUrl.startsWith("/") ? (
          <Link
            href={liveUrl}
            aria-label={`Open ${title}`}
            data-keep-radius="true"
            className="grid h-10 w-10 shrink-0 place-items-center bg-black/60 text-white backdrop-blur-md border border-white/25 transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        ) : (
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${title}`}
            data-keep-radius="true"
            className="grid h-10 w-10 shrink-0 place-items-center bg-black/60 text-white backdrop-blur-md border border-white/25 transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>

      {/* Bottom Content Panel */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white leading-tight line-clamp-2 group-hover:text-emerald-300 transition-colors">
          {title}
        </h3>
        <p className="mt-1.5 line-clamp-1 font-sans text-xs sm:text-sm text-white/75">
          {description}
        </p>

        {/* Tech tags + Crisp Action Bar sliding up cleanly on hover */}
        <div className="mt-4 pt-3.5 border-t border-white/15 flex items-center justify-between gap-3">
          {liveUrl.startsWith("/") ? (
            <Link
              href={liveUrl}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-primary transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Case Study</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          ) : (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-primary transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>View Case Study</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          )}

          <div className="flex items-center gap-2">
            {technologies.slice(0, 2).map((tech) => (
              <span
                key={tech}
                className="hidden sm:inline-block px-2 py-0.5 bg-white/10 text-[10px] font-mono text-white/85 border border-white/15 backdrop-blur-xs"
              >
                {tech}
              </span>
            ))}
            {githubUrl && githubUrl !== "#" && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${title} on GitHub`}
                data-keep-radius="true"
                className="grid h-7 w-7 place-items-center bg-white/10 text-white border border-white/20 hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}