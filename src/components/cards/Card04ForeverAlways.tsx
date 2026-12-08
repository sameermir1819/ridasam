import { motion } from "framer-motion";
import { EXPERIENCE_CONFIG } from "../../config/experience";
import { Card3DShell } from "../Card3DShell";

export function Card04ForeverAlways() {
  const cfg = EXPERIENCE_CONFIG.card04ForeverAlways;

  return (
    <Card3DShell>
      <div className="relative w-full overflow-hidden rounded-3xl border border-[#D4AF65]/40 bg-gradient-to-br from-[#161114]/90 via-[#0b080a]/95 to-[#18120c]/90 p-6 shadow-[0_28px_70px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(244,221,176,0.22)] backdrop-blur-md">
        {/* Glass Reflective Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 -top-20 h-40 rotate-12 bg-gradient-to-b from-[#F4DDB0]/10 to-transparent"
        />

        <div className="relative z-10">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[10px] font-medium tracking-[0.24em] text-[#D4AF65] uppercase">
              {cfg.label}
            </span>
            <span className="font-romantic text-sm italic text-[#F4DDB0]/75">
              {cfg.title}
            </span>
          </div>

          {/* Intertwined Metallic Gold Rings */}
          <motion.div
            animate={{ rotateY: [-6, 6, -6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto my-6 flex h-32 w-48 items-center justify-center"
          >
            <svg width="164" height="104" viewBox="0 0 164 104" fill="none">
              <circle
                cx="64"
                cy="52"
                r="34"
                stroke="url(#ringGold1)"
                strokeWidth="7"
              />
              <circle
                cx="100"
                cy="52"
                r="34"
                stroke="url(#ringGold2)"
                strokeWidth="7"
              />
              <defs>
                <linearGradient id="ringGold1" x1="30" y1="18" x2="98" y2="86" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F4DDB0" />
                  <stop offset="0.5" stopColor="#D4AF65" />
                  <stop offset="1" stopColor="#856324" />
                </linearGradient>
                <linearGradient id="ringGold2" x1="66" y1="18" x2="134" y2="86" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#D4AF65" />
                  <stop offset="0.5" stopColor="#F9ECCB" />
                  <stop offset="1" stopColor="#9E762E" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          <h2 className="font-display text-metallic-gold text-center text-2xl font-semibold leading-snug">
            &ldquo;{cfg.message}&rdquo;
          </h2>
          <p className="font-romantic mt-2 text-center text-base italic text-[#F4DDB0]/80">
            {cfg.subtext}
          </p>
        </div>
      </div>
    </Card3DShell>
  );
}
