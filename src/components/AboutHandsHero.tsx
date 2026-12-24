import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function AboutHandsHero() {
  const [cycle, setCycle] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  // Subtle interactive cursor parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20 });

  const robotParallaxX = useTransform(smoothX, [-1, 1], [-8, 12]);
  const robotParallaxY = useTransform(smoothY, [-1, 1], [-5, 7]);
  const humanParallaxX = useTransform(smoothX, [-1, 1], [8, -12]);
  const humanParallaxY = useTransform(smoothY, [-1, 1], [-5, 7]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const replay = () => setCycle((c) => c + 1);

  return (
    <section
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[560px] sm:min-h-[640px] lg:min-h-[calc(100dvh-72px)] flex flex-col justify-between overflow-x-clip border-b border-border bg-transparent text-foreground select-none"
    >
      {/* Top Editorial Header — matches hero scale across all pages */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-6 pt-12 sm:pt-16 lg:pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary font-mono text-sm font-bold mb-6 border border-primary/25">
            <Sparkles size={14} />
            <span>{"<About Us/>"}</span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-bold mb-6 leading-[1.04] tracking-tight text-foreground">
            Empowering Digital <br />
            <span className="text-primary italic">Transformation.</span>
          </h1>
          <p className="font-sans text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Since 2013, Time Global has combined human engineering with intelligent
            automation to ship software trusted across 16+ countries worldwide.
          </p>
        </motion.div>
      </div>

      {/* Center Interactive Hands Stage — diagonal cross reach, edge-to-edge */}
      <div
        key={cycle}
        onClick={replay}
        title="Click to replay animation"
        className="relative z-10 w-full flex-1 flex items-center justify-center pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pb-24 cursor-pointer"
      >
        <div className="relative w-full h-[250px] sm:h-[340px] md:h-[400px] lg:h-[450px] flex items-center justify-between">
          {/* LEFT: Metallic Robotic Hand — angled diagonally upward from lower-left */}
          <motion.div
            style={{ x: robotParallaxX, y: robotParallaxY }}
            className="w-[51%] h-full flex items-center justify-start pointer-events-none"
          >
            <motion.div
              className="w-[114%] -ml-[12%] h-full flex items-center justify-start origin-left translate-y-[14%]"
              initial={{ x: "-20%", opacity: 0.25, rotate: -18 }}
              animate={{
                x: ["-20%", "2.5%", "0.5%", "1.5%", "0.5%"],
                opacity: [0.25, 1, 1, 1, 1],
                rotate: [-18, -11, -13.5, -9.5, -11],
                y: [18, 0, -6, 5, 0],
              }}
              transition={{
                duration: 2.5,
                times: [0, 0.52, 0.68, 0.84, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src="/assets/about-robot-hand.png"
                alt="Metallic robotic arm reaching diagonally upward"
                draggable={false}
                className="w-full max-w-none h-full object-contain object-left dark:brightness-110 dark:contrast-105"
                style={{ imageRendering: "-webkit-optimize-contrast" }}
              />
            </motion.div>
          </motion.div>

          {/* CENTER: Contact Spark / Handshake Energy Pulse */}
          <div className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
            <motion.span
              className="absolute w-16 h-16 sm:w-24 sm:h-24 rounded-full border border-primary/70"
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{
                scale: [0.2, 1.75, 2.2],
                opacity: [0, 0.85, 0],
              }}
              transition={{
                delay: 1.28,
                duration: 1.25,
                ease: "easeOut",
              }}
            />
            <motion.span
              className="absolute w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-emerald-400/80"
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{
                scale: [0.2, 1.45, 1.9],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                delay: 1.42,
                duration: 1.0,
                ease: "easeOut",
              }}
            />
            <motion.span
              className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-primary shadow-[0_0_24px_8px_rgba(16,185,129,0.55)]"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1.35, 0.85, 1.15, 0.9],
                opacity: [0, 1, 0.55, 0.85, 0.5],
              }}
              transition={{
                delay: 1.28,
                duration: 3.4,
                repeat: Infinity,
                repeatDelay: 0.8,
                ease: "easeInOut",
              }}
            />
          </div>

          {/* RIGHT: Human Hand — angled diagonally downward from upper-right */}
          <motion.div
            style={{ x: humanParallaxX, y: humanParallaxY }}
            className="w-[51%] h-full flex items-center justify-end pointer-events-none"
          >
            <motion.div
              className="w-[114%] -mr-[12%] h-full flex items-center justify-end origin-right -translate-y-[14%]"
              initial={{ x: "20%", opacity: 0.25, rotate: -18 }}
              animate={{
                x: ["20%", "-2.5%", "-0.5%", "-1.5%", "-0.5%"],
                opacity: [0.25, 1, 1, 1, 1],
                rotate: [-18, -11, -8.5, -12.5, -11],
                y: [-18, 0, -6, 5, 0],
              }}
              transition={{
                duration: 2.5,
                times: [0, 0.52, 0.68, 0.84, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src="/assets/about-human-hand.png"
                alt="Human hand reaching diagonally downward to connect"
                draggable={false}
                className="w-full max-w-none h-full object-contain object-right dark:brightness-105 dark:contrast-105"
                style={{ imageRendering: "-webkit-optimize-contrast" }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
