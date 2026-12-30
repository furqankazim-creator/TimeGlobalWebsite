import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Code2, Cpu, Cloud } from "lucide-react";

export default function ServicesIsometricHero({
  onSchedule,
}: {
  onSchedule: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 20 });
  const sy = useSpring(my, { stiffness: 90, damping: 20 });

  const artX = useTransform(sx, [-1, 1], [-10, 10]);
  const artY = useTransform(sy, [-1, 1], [-8, 8]);
  const rotateY = useTransform(sx, [-1, 1], [-5, 5]);
  const rotateX = useTransform(sy, [-1, 1], [4, -4]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative w-full py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-border overflow-x-clip"
    >
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy & Actions */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 text-center lg:text-left relative z-10"
        >
          <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-6 border border-primary/25">
            {"<Our Expertise/>"}
          </div>

          <h1 className="font-display text-5xl sm:text-6xl xl:text-[74px] font-bold mb-6 leading-[1.04] tracking-tight text-foreground">
            Excellent Work. <br />
            <span className="text-primary italic">Zero Time Wasted.</span>
          </h1>

          <p className="text-base sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-9">
            Time Global combines technical mastery with a core motive to save our clients' time, delivering scalable solutions that drive sustainable growth.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <button
              type="button"
              onClick={onSchedule}
              className="px-7 py-3.5 bg-primary text-primary-foreground font-semibold text-sm sm:text-base hover:opacity-90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
            >
              <span>Schedule Strategy Session</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#services-breakdown"
              className="px-7 py-3.5 bg-card border border-border text-foreground font-semibold text-sm sm:text-base hover:border-primary/60 hover:text-primary transition-all"
            >
              Explore Offerings
            </a>
          </div>
        </motion.div>

        {/* Right 3D Full-Stack Artwork Card with Cursor Parallax & Floating Badges */}
        <motion.div
          initial={{ opacity: 0, x: 32, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex items-center justify-center relative"
          style={{ perspective: 1200 }}
        >
          <motion.div
            style={{ x: artX, y: artY, rotateX, rotateY }}
            className="relative w-full max-w-[600px] will-change-transform"
          >
            {/* Outer subtle architectural frame */}
            <div className="relative p-2.5 bg-card border border-border shadow-2xl overflow-hidden">
              <div className="h-[3px] w-full bg-gradient-to-r from-blue-500 via-primary to-purple-500 absolute top-0 left-0 z-20" />
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#b9d4f2]">
                <img
                  src="/assets/services-3d-hero.jpg"
                  alt="Full-stack software engineering, APIs, cloud, and AI architecture"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Floating Glossy 3D Pill Badge — Top Left */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex absolute -top-4 -left-4 z-30 items-center gap-2 px-3.5 py-2 bg-card border border-border shadow-xl"
            >
              <span className="w-7 h-7 bg-blue-500 text-white flex items-center justify-center">
                <Code2 size={14} />
              </span>
              <span className="text-xs font-bold text-foreground whitespace-nowrap">
                Full-Stack &amp; APIs
              </span>
            </motion.div>

            {/* Floating Glossy 3D Pill Badge — Bottom Right */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="hidden sm:flex absolute -bottom-4 -right-4 z-30 items-center gap-2 px-3.5 py-2 bg-card border border-border shadow-xl"
            >
              <span className="w-7 h-7 bg-primary text-primary-foreground flex items-center justify-center">
                <Cpu size={14} />
              </span>
              <span className="text-xs font-bold text-foreground whitespace-nowrap">
                AI &amp; Automation
              </span>
            </motion.div>

            {/* Floating Glossy 3D Pill Badge — Top Right */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="hidden md:flex absolute -top-4 right-8 z-30 items-center gap-2 px-3 py-1.5 bg-card border border-border shadow-lg"
            >
              <Cloud size={14} className="text-cyan-500" />
              <span className="text-[11px] font-bold text-foreground whitespace-nowrap">
                Cloud Native
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
