import { motion } from "framer-motion";
import { EXPERIENCE_CONFIG } from "../../config/experience";
import { Card3DShell } from "../Card3DShell";

const ORBIT_SPARKS = [
  { x: "-52px", y: "-24px", delay: 0 },
  { x: "54px", y: "-18px", delay: 0.4 },
  { x: "-44px", y: "34px", delay: 0.8 },
  { x: "48px", y: "38px", delay: 1.2 },
  { x: "0px", y: "-56px", delay: 0.6 },
];

export function Card03MyHeart() {
  const cfg = EXPERIENCE_CONFIG.card03MyHeart;

  return (
    <Card3DShell>
      <div className="relative w-full overflow-hidden rounded-3xl border border-[#A10D25]/45 bg-gradient-to-b from-[#170609] via-[#100406] to-[#080607] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(244,221,176,0.12)]">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[10px] font-medium tracking-[0.24em] text-[#D4AF65] uppercase">
            {cfg.label}
          </span>
          <span className="font-romantic text-sm italic text-[#F4DDB0]/75">
            {cfg.title}
          </span>
        </div>

        {/* Glossy Crimson 3D Heart + Orbiting Golden Particles */}
        <div className="relative mx-auto my-6 flex h-36 w-36 items-center justify-center">
          <div className="absolute inset-2 rounded-full bg-[#A10D25]/30 blur-2xl" />

          {ORBIT_SPARKS.map((sp, idx) => (
            <motion.span
              key={idx}
              animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.25, 0.7] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: sp.delay }}
              style={{ transform: `translate(${sp.x}, ${sp.y})` }}
              className="absolute h-1.5 w-1.5 rounded-full bg-[#D4AF65] shadow-[0_0_8px_#D4AF65]"
            />
          ))}

          <motion.svg
            width="104"
            height="96"
            viewBox="0 0 104 96"
            fill="none"
            animate={{ scale: [1, 1.11, 1.03, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="drop-shadow-[0_16px_30px_rgba(161,13,37,0.65)]"
          >
            <path
              d="M52 89C52 89 8 61 8 29.5C8 14.8 19.5 4 33.5 4C41.8 4 48.8 8.1 52 14.2C55.2 8.1 62.2 4 70.5 4C84.5 4 96 14.8 96 29.5C96 61 52 89 52 89Z"
              fill="url(#glossyCrimson)"
            />
            {/* Subtle 3D Specular Highlight */}
            <ellipse
              cx="34"
              cy="24"
              rx="10"
              ry="5.5"
              transform="rotate(-28 34 24)"
              fill="rgba(255,255,255,0.22)"
            />
            <defs>
              <radialGradient id="glossyCrimson" cx="0.38" cy="0.3" r="0.72">
                <stop offset="0%" stopColor="#E01B3C" />
                <stop offset="55%" stopColor="#A10D25" />
                <stop offset="100%" stopColor="#400510" />
              </radialGradient>
            </defs>
          </motion.svg>
        </div>

        <h2 className="font-display text-metallic-gold text-center text-2xl font-semibold">
          &ldquo;{cfg.message}&rdquo;
        </h2>
        <p className="font-romantic mt-2 text-center text-base italic text-[#F4DDB0]/80">
          {cfg.subtext}
        </p>
      </div>
    </Card3DShell>
  );
}
