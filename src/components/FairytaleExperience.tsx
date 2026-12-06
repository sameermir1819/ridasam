"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { SCENES, type SceneId } from "@/config/fairytale";
import { fairytaleAudio } from "@/lib/audio";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { LoadingCurtain } from "@/components/LoadingCurtain";
import { StardustTrail } from "@/components/StardustTrail";
import { WelcomeScene } from "@/components/scenes/WelcomeScene";
import { GardenScene } from "@/components/scenes/GardenScene";
import { GiftScene } from "@/components/scenes/GiftScene";
import { TreeScene } from "@/components/scenes/TreeScene";
import { MoonScene } from "@/components/scenes/MoonScene";
import { LetterScene } from "@/components/scenes/LetterScene";
import { FinaleScene } from "@/components/scenes/FinaleScene";

export function FairytaleExperience() {
  const [loading, setLoading] = useState(true);
  const [scene, setScene] = useState<SceneId>("welcome");
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 220);
    return () => {
      window.clearTimeout(timer);
      fairytaleAudio.stop();
    };
  }, []);

  const handleToggleSound = () => {
    const nextState = fairytaleAudio.toggle();
    setSoundOn(nextState);
  };

  const handleReplay = () => {
    setScene("welcome");
  };

  const currentMeta = SCENES.find((s) => s.id === scene);

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden bg-[#070615]">
      <LoadingCurtain visible={loading} />
      <AmbientBackdrop dimmed={scene === "finale"} />
      <StardustTrail />

      {/* Top Storybook Header: Chapter Indicator + Sound Control */}
      <div className="fixed inset-x-4 top-3 z-40 flex items-center justify-between md:inset-x-6 md:top-5">
        {scene !== "welcome" && currentMeta ? (
          <div className="rounded-full border border-purple-200/20 bg-[#120d29]/75 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] text-amber-200/90 uppercase backdrop-blur-md">
            {currentMeta.subtitle}
          </div>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={soundOn ? "Mute background melody" : "Play background melody"}
          aria-pressed={soundOn}
          className="inline-flex items-center gap-2 rounded-full border border-purple-200/25 bg-[#120d29]/75 px-3.5 py-2 text-xs text-purple-100 backdrop-blur-md transition-all hover:border-amber-200/60"
        >
          {soundOn ? (
            <Volume2 className="h-3.5 w-3.5 text-amber-200" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-purple-300/80" />
          )}
          <span className="hidden sm:inline">{soundOn ? "Sound On" : "Sound Off"}</span>
        </button>
      </div>

      {/* Active Scene Stage */}
      <div className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="min-h-full w-full"
          >
            {scene === "welcome" && (
              <WelcomeScene onEnter={() => setScene("garden")} />
            )}
            {scene === "garden" && (
              <GardenScene onNext={() => setScene("gift")} />
            )}
            {scene === "gift" && (
              <GiftScene onNext={() => setScene("tree")} />
            )}
            {scene === "tree" && (
              <TreeScene onNext={() => setScene("moon")} />
            )}
            {scene === "moon" && (
              <MoonScene onNext={() => setScene("letter")} />
            )}
            {scene === "letter" && (
              <LetterScene onNext={() => setScene("finale")} />
            )}
            {scene === "finale" && <FinaleScene onReplay={handleReplay} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Bottom Chapter Dots (Visible after Welcome) */}
      {scene !== "welcome" && (
        <nav
          aria-label="Fairytale chapters"
          className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-purple-200/20 bg-[#110c28]/70 px-4 py-2 backdrop-blur-md"
        >
          {SCENES.map((item) => {
            const active = item.id === scene;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScene(item.id)}
                title={item.subtitle}
                aria-label={`Go to ${item.label}`}
                aria-current={active ? "step" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active
                    ? "w-6 bg-amber-200 shadow-[0_0_10px_#ffe9b8]"
                    : "w-2 bg-purple-300/40 hover:bg-pink-200/75"
                }`}
              />
            );
          })}
        </nav>
      )}
    </main>
  );
}
