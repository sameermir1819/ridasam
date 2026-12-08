import { motion } from "framer-motion";
import { EXPERIENCE_CONFIG } from "../config/experience";

interface IntroScreenProps {
  onOpen: () => void;
}

export function IntroScreen({ onOpen }: IntroScreenProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.55 } }}
      className="relative z-20 flex min-h-[100dvh] w-full flex-col items-center justify-center px-8 text-center"
    >
      {/* Subtle Architectural Hairline Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-[#D4AF65]/12 sm:h-[400px] sm:w-[400px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#400510]/45 blur-3xl"
      />

      {/* Minimalist Sculpted Crimson Heart */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="relative mb-8"
      >
        <svg width="56" height="52" viewBox="0 0 78 72" fill="none">
          <path
            d="M39 67C39 67 6 46 6 22.5C6 11.5 14.5 3 25 3C31.2 3 36.6 6.1 39 10.7C41.4 6.1 46.8 3 53 3C63.5 3 72 11.5 72 22.5C72 46 39 67 39 67Z"
            fill="url(#introHeartGrad)"
            stroke="#D4AF65"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <defs>
            <linearGradient id="introHeartGrad" x1="12" y1="6" x2="66" y2="62" gradientUnits="userSpaceOnUse">
              <stop stopColor="#B8122E" />
              <stop offset="1" stopColor="#400510" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-romantic mb-3 max-w-xs text-base italic tracking-wide text-[#F4DDB0]/80 sm:text-lg"
      >
        {EXPERIENCE_CONFIG.intro.eyebrow}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className="font-script text-metallic-gold mb-12 text-6xl font-normal tracking-wide sm:text-7xl"
      >
        {EXPERIENCE_CONFIG.intro.heading}
      </motion.h1>

      <motion.button
        type="button"
        onClick={onOpen}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.45 }}
        whileTap={{ scale: 0.97 }}
        className="group relative inline-flex min-h-[48px] items-center gap-4 border-b border-t border-[#D4AF65]/45 bg-transparent px-8 py-3 text-[11px] font-medium tracking-[0.28em] text-[#F4DDB0] uppercase transition-all duration-300 hover:border-[#D4AF65] hover:bg-[#400510]/30"
      >
        <span>{EXPERIENCE_CONFIG.intro.cta}</span>
        <span className="text-[#D4AF65] transition-transform duration-300 group-hover:translate-x-1">
          &rarr;
        </span>
      </motion.button>
    </motion.section>
  );
}
