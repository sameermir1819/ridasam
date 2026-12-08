import { EXPERIENCE_CONFIG } from "../../config/experience";
import { Card3DShell } from "../Card3DShell";

export function Card06Promise() {
  const cfg = EXPERIENCE_CONFIG.card06Promise;

  return (
    <Card3DShell>
      <div className="relative w-full overflow-hidden rounded-3xl border-2 border-[#D4AF65]/70 bg-gradient-to-b from-[#F4E7CE] via-[#EEDAB8] to-[#E3C89C] p-6 text-[#400510] shadow-[0_28px_70px_rgba(0,0,0,0.9),inset_0_0_28px_rgba(161,115,45,0.28)]">
        {/* Embossed Inner Gold Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#A67C33]/45"
        />

        <div className="relative z-10 py-2">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#7D581B] uppercase">
              {cfg.label}
            </span>
            <span className="font-romantic text-sm italic text-[#400510]/80">
              {cfg.title}
            </span>
          </div>

          <h2 className="font-display text-center text-2xl font-semibold leading-snug text-[#400510]">
            &ldquo;{cfg.message}&rdquo;
          </h2>

          <div className="mx-auto my-4 h-px w-24 bg-[#A67C33]/50" />

          <p className="font-romantic text-center text-lg italic leading-relaxed text-[#571220]">
            {cfg.subtext}
          </p>

          <p className="font-script mt-5 text-center text-3xl text-[#A10D25]">
            {cfg.signature}
          </p>
        </div>
      </div>
    </Card3DShell>
  );
}
