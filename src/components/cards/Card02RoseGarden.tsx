import { useState } from "react";
import { motion } from "framer-motion";
import { EXPERIENCE_CONFIG } from "../../config/experience";
import { Card3DShell } from "../Card3DShell";

export function Card02RoseGarden() {
  const [bloomCount, setBloomCount] = useState(0);
  const cfg = EXPERIENCE_CONFIG.card02RoseGarden;

  return (
    <Card3DShell>
      <div
        onClick={() => setBloomCount((c) => c + 1)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setBloomCount((c) => c + 1);
          }
        }}
        className="relative w-full cursor-pointer overflow-hidden rounded-3xl border border-[#D4AF65]/28 bg-[#400510] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.92),inset_0_0_48px_rgba(8,6,7,0.75)]"
      >
        {/* Subtle Real Petals Framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'url("/assets/petals-bg.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#400510]/80 via-[#2a030a]/75 to-[#160206]/95"
        />

        <div className="relative z-10">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-medium tracking-[0.24em] text-[#D4AF65] uppercase">
              {cfg.label}
            </span>
            <span className="font-romantic text-sm italic text-[#F4DDB0]/80">
              {cfg.title}
            </span>
          </div>

          {/* 3D Dark-Red Rose Centerpiece */}
          <motion.div
            key={bloomCount}
            initial={{ scale: 0.96 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="mx-auto my-3 h-40 w-40 overflow-hidden rounded-full border border-[#D4AF65]/35 shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
          >
            <img
              src="/assets/rose.jpg"
              alt="Deep crimson velvet rose"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <h2 className="font-display text-metallic-gold mt-4 text-center text-2xl font-semibold leading-snug">
            &ldquo;{cfg.message}&rdquo;
          </h2>
          <p className="font-romantic mt-2 text-center text-base italic text-[#F4DDB0]/85">
            {cfg.subtext}
          </p>
        </div>
      </div>
    </Card3DShell>
  );
}
