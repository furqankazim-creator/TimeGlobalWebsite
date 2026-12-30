import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Quote } from "lucide-react";
import { useTeam, type CmsTeamMember } from "@/lib/cms";

/**
 * "Life at Time Global" — the team-quote marquee. Lifted out of the Careers
 * page so it can live on About (or anywhere) with its animation intact.
 * Reads team members from the admin panel; falls back to the bundled
 * stories when the CMS is empty or unreachable.
 */

const EMPLOYEE_STORIES = [
  {
    quote: "The culture of deep work and technical excellence here is unmatched. We tackle distributed system challenges that actually matter, all while maintaining a healthy remote balance.",
    author: "Zain Ahmed",
    role: "Senior Backend Engineer",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
  },
  {
    quote: "Time Global is where design meets high-scale engineering. I love that our design decisions are backed by data and that we have the technical freedom to build truly pixel-perfect interfaces.",
    author: "Emily Watson",
    role: "Lead Product Designer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
  },
  {
    quote: "Scaling global infrastructure requires a unique mindset. Here, I'm empowered to automate everything and build resilient systems that serve clients across four continents.",
    author: "Lucas Silva",
    role: "DevOps Architect",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
  },
  {
    quote: "The focus on continuous learning isn't just a perk—it's part of our DNA. The mentorship I've received here has been instrumental in my growth from a mid-level dev to a technical lead.",
    author: "Priya Sharma",
    role: "Frontend Specialist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
  },
  {
    quote: "Leading the engineering team at Time Global is about fostering innovation and maintaining a high bar for code quality. We're building technology that sets industry standards.",
    author: "Marcus Thorne",
    role: "VP of Engineering",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
  },
];

type Story = (typeof EMPLOYEE_STORIES)[0];

/** Bio is sanitized HTML; the quote card wants plain text. */
const stripTags = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

function toStory(m: CmsTeamMember): Story {
  return {
    // Members added without a bio still appear — with a neutral line rather
    // than being silently dropped from the marquee.
    quote:
      stripTags(m.bio ?? "") ||
      `Proud to be part of the Time Global ${m.department} team, building products that ship worldwide.`,
    author: m.name,
    role: m.role,
    // Deterministic placeholder keyed by id — a random one would change
    // every render and make the marquee flicker.
    image: m.photo?.url ?? `https://i.pravatar.cc/200?u=${m._id}`,
  };
}

export default function TeamMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Every published team member from the admin panel appears here — adding
  // a member is expected to add a card.
  const { data: cmsTeam, isFallback } = useTeam();
  const stories: Story[] = (!isFallback || cmsTeam.length > 0) ? cmsTeam.map(toStory) : EMPLOYEE_STORIES;

  useEffect(() => {
    if (!marqueeRef.current) return;
    const marquee = marqueeRef.current;

    const ctx = gsap.context(() => {
      // The list renders twice; sliding one copy's width loops seamlessly.
      const totalWidth = marquee.scrollWidth / 2;
      const tween = gsap.to(marquee, {
        x: `-=${totalWidth}`,
        duration: Math.max(28, stories.length * 7),
        ease: "none",
        repeat: -1,
      });

      const slow = () => gsap.to(tween, { timeScale: 0.12, duration: 0.45 });
      const fast = () => gsap.to(tween, { timeScale: 1, duration: 0.45 });
      marquee.addEventListener("mouseenter", slow);
      marquee.addEventListener("mouseleave", fast);

      return () => {
        marquee.removeEventListener("mouseenter", slow);
        marquee.removeEventListener("mouseleave", fast);
      };
    }, marquee);

    return () => ctx.revert();
    // scrollWidth is baked in at tween creation — rebuild when CMS data
    // changes the card count, or the loop distance goes stale.
  }, [stories.length]);

  return (
    <section className="py-16 sm:py-22 bg-secondary/50 dark:bg-secondary/35 border-y border-border overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-5 border border-primary/25">
            {"<Culture & People/>"}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-foreground tracking-tight">
            Life at <span className="text-primary italic">Time Global</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Hear directly from the engineers and designers building products that ship worldwide.
          </p>
        </div>
      </div>

      <div className="relative py-2">
        {/* Smooth edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-background/95 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-background/95 to-transparent z-10" />

        <div ref={marqueeRef} className="flex items-stretch gap-5 whitespace-nowrap" style={{ width: "max-content" }}>
          {[...stories, ...stories].map((story, i) => (
            <article
              key={`${story.author}-${i}`}
              className="flex flex-col w-[320px] sm:w-[360px] min-h-[250px] shrink-0 whitespace-normal group p-6 bg-card border border-border hover:border-primary/60 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top sliding emerald accent bar */}
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

              <div className="flex items-center justify-between mb-3.5">
                <Quote
                  size={22}
                  className="text-primary/40 group-hover:text-primary transition-colors"
                />
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground/60">
                  {String((i % stories.length) + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="text-[13.5px] sm:text-sm text-foreground/85 leading-[1.65] font-normal mb-5 flex-1">
                "{story.quote}"
              </p>

              <div className="mt-auto pt-4 border-t border-border/70 flex items-center gap-3.5">
                <img
                  src={story.image}
                  alt={story.author}
                  width="44"
                  height="44"
                  loading="lazy"
                  className="w-11 h-11 object-cover border border-border shrink-0 group-hover:border-primary/50 transition-colors"
                />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate">
                    {story.author}
                  </h4>
                  <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                    {story.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
