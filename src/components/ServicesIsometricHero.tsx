import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

function IsometricTechIllustration() {
  return (
    <svg
      viewBox="0 0 640 500"
      className="w-full h-auto max-w-[660px] select-none overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Subtle isometric grid connector lines */}
      <g className="stroke-border" strokeWidth="1" opacity="0.65">
        <line x1="20" y1="300" x2="360" y2="495" />
        <line x1="160" y1="40" x2="620" y2="305" />
        <line x1="30" y1="150" x2="480" y2="410" />
        <line x1="40" y1="420" x2="540" y2="130" />
        <line x1="240" y1="470" x2="620" y2="250" />
      </g>

      {/* Traveling signal dots along isometric connectors */}
      <motion.circle
        r="4"
        className="fill-primary"
        animate={{ cx: [110, 290, 110], cy: [195, 298, 195], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        r="4"
        className="fill-primary"
        animate={{ cx: [540, 410, 540], cy: [175, 250, 175], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />
      <circle cx="84" cy="182" r="9" className="fill-background stroke-primary/50" strokeWidth="1.2" />
      <circle cx="84" cy="182" r="3.5" className="fill-primary" />
      <circle cx="558" cy="212" r="9" className="fill-background stroke-primary/50" strokeWidth="1.2" />
      <circle cx="558" cy="212" r="3.5" className="fill-primary" />

      {/* Isometric Keyboard (lower left) */}
      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M68 308 L182 242 L310 316 L196 382 Z"
          className="fill-card stroke-foreground/45"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M68 308 L196 382 L196 392 L68 318 Z"
          className="fill-secondary stroke-foreground/40"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M196 382 L310 316 L310 326 L196 392 Z"
          className="fill-muted stroke-foreground/40"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Keyboard key rows */}
        <g className="stroke-foreground/25" strokeWidth="0.9">
          {[0, 1, 2, 3].map((r) => (
            <line
              key={`r-${r}`}
              x1={92 + r * 22}
              y1={314 - r * 12.5}
              x2={208 + r * 22}
              y2={380 - r * 12.5}
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((c) => (
            <line
              key={`c-${c}`}
              x1={96 + c * 17}
              y1={302 + c * 9.8}
              x2={176 + c * 17}
              y2={256 + c * 9.8}
            />
          ))}
        </g>
      </motion.g>

      {/* Main Isometric Desktop Display / Analytics Board */}
      <motion.g
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Stand base */}
        <ellipse cx="268" cy="285" rx="34" ry="18" className="fill-secondary stroke-foreground/35" strokeWidth="1.2" />
        {/* Screen body */}
        <path
          d="M180 76 L374 188 L374 306 L180 194 Z"
          className="fill-card stroke-foreground/55"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Screen 3D side edge */}
        <path
          d="M374 188 L384 182 L384 300 L374 306 Z"
          className="fill-secondary stroke-foreground/45"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M180 76 L190 70 L384 182 L374 188 Z"
          className="fill-muted stroke-foreground/45"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Window dots */}
        <circle cx="198" cy="96" r="2.2" className="fill-primary" />
        <circle cx="206" cy="100.5" r="2.2" className="fill-foreground/35" />
        <circle cx="214" cy="105" r="2.2" className="fill-foreground/25" />

        {/* Animated Bar Chart inside Desktop */}
        {[
          { x: 294, h: 36, base: 244, primary: true, delay: 0 },
          { x: 308, h: 52, base: 252, primary: false, delay: 0.25 },
          { x: 322, h: 28, base: 260, primary: true, delay: 0.5 },
          { x: 336, h: 60, base: 268, primary: true, delay: 0.15 },
          { x: 350, h: 42, base: 276, primary: false, delay: 0.4 },
        ].map((bar, idx) => (
          <motion.line
            key={idx}
            x1={bar.x}
            y1={bar.base}
            x2={bar.x}
            y2={bar.base - bar.h}
            strokeWidth="6"
            strokeLinecap="square"
            className={bar.primary ? "stroke-primary" : "stroke-foreground/35"}
            animate={{ y2: [bar.base - bar.h, bar.base - bar.h - 14, bar.base - bar.h + 6, bar.base - bar.h] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: bar.delay }}
          />
        ))}
      </motion.g>

      {/* Floating 4.8 Rating / KPI Card (left of desktop) */}
      <motion.g
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M150 130 L262 195 L262 284 L150 219 Z"
          className="fill-background stroke-foreground/60"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <text
          x="166"
          y="174"
          className="fill-foreground font-black"
          fontSize="24"
          transform="skewY(30) translate(0 -95)"
        >
          4.9
        </text>
        {/* KPI mini bars */}
        <path d="M164 186 L236 227 L236 235 L164 194 Z" className="fill-primary" />
        <path d="M164 202 L218 233 L218 240 L164 209 Z" className="fill-foreground/15" />
        <path d="M164 216 L204 239 L204 246 L164 223 Z" className="fill-foreground/12" />
        {/* Star row accent */}
        <circle cx="222" cy="186" r="2.6" className="fill-primary" />
        <circle cx="231" cy="191" r="2.6" className="fill-primary" />
        <circle cx="240" cy="196" r="2.6" className="fill-primary" />
        <circle cx="249" cy="201" r="2.6" className="fill-primary/50" />
      </motion.g>

      {/* Floating 3D Pie Chart (far left) */}
      <motion.g
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.0, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      >
        <ellipse cx="122" cy="212" rx="30" ry="17" className="fill-secondary stroke-foreground/45" strokeWidth="1.2" />
        <path
          d="M122 212 L152 212 A30 17 0 0 0 128 196 Z"
          className="fill-primary stroke-foreground/50"
          strokeWidth="1.1"
        />
        <path
          d="M122 212 L152 212 L152 220 A30 17 0 0 1 122 229 Z"
          className="fill-primary/65 stroke-foreground/40"
          strokeWidth="1"
        />
      </motion.g>

      {/* Floating Chat / Notification Bubble (top right of desktop) */}
      <motion.g
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      >
        <path
          d="M276 58 L352 102 L352 174 L334 164 L328 182 L318 154 L276 130 Z"
          className="fill-card stroke-foreground/55"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <line x1="290" y1="88" x2="338" y2="116" className="stroke-primary" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="290" y1="104" x2="326" y2="125" className="stroke-foreground/30" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="290" y1="118" x2="314" y2="132" className="stroke-foreground/20" strokeWidth="2.5" strokeLinecap="round" />
      </motion.g>

      {/* Isometric DEPLOY / QR Block (upper right) */}
      <motion.g
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.0 }}
      >
        <path
          d="M412 106 L502 158 L502 252 L412 200 Z"
          className="fill-card stroke-foreground/55"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M412 106 L440 90 L530 142 L502 158 Z"
          className="fill-secondary stroke-foreground/45"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M502 158 L530 142 L530 236 L502 252 Z"
          className="fill-muted stroke-foreground/45"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Matrix / QR blocks */}
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <motion.rect
              key={`qr-${r}-${c}`}
              x={430 + c * 15}
              y={132 + r * 14 + c * 8.5}
              width="9"
              height="9"
              className={(r + c) % 2 === 0 ? "fill-primary" : "fill-foreground/25"}
              transform="skewY(30) translate(0 -248)"
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: (r + c) * 0.2 }}
            />
          ))
        )}
        {/* Pill button */}
        <path
          d="M428 190 L488 225 L488 238 L428 203 Z"
          className="fill-primary/15 stroke-primary"
          strokeWidth="1.2"
        />
      </motion.g>

      {/* Isometric Mobile Phone Base (lower right) */}
      <g>
        <path
          d="M272 372 L456 266 L548 319 L364 425 Z"
          className="fill-card stroke-foreground/60"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M272 372 L364 425 L364 438 L272 385 Z"
          className="fill-secondary stroke-foreground/45"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M364 425 L548 319 L548 332 L364 438 Z"
          className="fill-muted stroke-foreground/45"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Inner glowing screen */}
        <path
          d="M294 370 L452 279 L526 321 L368 412 Z"
          className="fill-primary/10 stroke-primary/40"
          strokeWidth="1.1"
        />
      </g>

      {/* Rising Layered UI Card 1 above Mobile Phone */}
      <motion.g
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M300 330 L384 282 L442 315 L358 363 Z"
          className="fill-background stroke-foreground/55"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="348" cy="322" r="10" className="fill-primary/20 stroke-primary" strokeWidth="1.2" />
        <line x1="368" y1="312" x2="404" y2="332" className="stroke-foreground/40" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="378" y1="304" x2="412" y2="323" className="stroke-foreground/20" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {/* Rising Layered UI Card 2 (higher layer above Mobile Phone) */}
      <motion.g
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 4.0, repeat: Infinity, ease: "easeInOut", delay: 0.45 }}
      >
        <path
          d="M388 278 L466 233 L526 268 L448 313 Z"
          className="fill-card stroke-primary/70"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="458" cy="272" r="11" className="fill-primary/20 stroke-primary" strokeWidth="1.4" />
        <circle cx="458" cy="272" r="4" className="fill-primary" />
        {/* Connector floating icon dots */}
        <circle cx="408" cy="252" r="8" className="fill-background stroke-primary/60" strokeWidth="1.2" />
        <circle cx="428" cy="240" r="8" className="fill-background stroke-primary/60" strokeWidth="1.2" />
        <circle cx="448" cy="228" r="8" className="fill-primary" />
      </motion.g>
    </svg>
  );
}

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

  const artX = useTransform(sx, [-1, 1], [-12, 12]);
  const artY = useTransform(sy, [-1, 1], [-8, 8]);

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
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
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

        {/* Right Animated Isometric Tech Ecosystem */}
        <motion.div
          initial={{ opacity: 0, x: 32, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex items-center justify-center relative"
        >
          <motion.div
            style={{ x: artX, y: artY }}
            className="w-full flex items-center justify-center will-change-transform"
          >
            <IsometricTechIllustration />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
