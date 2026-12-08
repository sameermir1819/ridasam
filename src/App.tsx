import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { luxuryAudio } from "./lib/audio";
import { PetalCanvas } from "./components/PetalCanvas";
import { IntroScreen } from "./components/IntroScreen";
import { Card01LoveLetter } from "./components/cards/Card01LoveLetter";
import { Card02RoseGarden } from "./components/cards/Card02RoseGarden";
import { Card03MyHeart } from "./components/cards/Card03MyHeart";
import { Card04ForeverAlways } from "./components/cards/Card04ForeverAlways";
import { Card05LittleMemories } from "./components/cards/Card05LittleMemories";
import { Card06Promise } from "./components/cards/Card06Promise";
import { Card07FinalSurprise } from "./components/cards/Card07FinalSurprise";

const CARD_SECTIONS = [
  { id: "card-01", roman: "I", title: "Love Letter", Component: Card01LoveLetter },
  { id: "card-02", roman: "II", title: "Rose Garden", Component: Card02RoseGarden },
  { id: "card-03", roman: "III", title: "My Heart", Component: Card03MyHeart },
  { id: "card-04", roman: "IV", title: "Forever & Always", Component: Card04ForeverAlways },
  { id: "card-05", roman: "V", title: "Little Memories", Component: Card05LittleMemories },
  { id: "card-06", roman: "VI", title: "A Promise", Component: Card06Promise },
  { id: "card-07", roman: "VII", title: "Final Surprise", Component: Card07FinalSurprise },
];

export function App() {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    return () => luxuryAudio.stop();
  }, []);

  const handleToggleSound = () => {
    setSoundOn(luxuryAudio.toggle());
  };

  const stepLayer = (delta: number) => {
    setDirection(delta);
    setActiveIdx((prev) => (prev + delta + CARD_SECTIONS.length) % CARD_SECTIONS.length);
  };

  // Render top 3 real cards in 3D layer order (back -> mid -> front)
  const visibleLayers = [2, 1, 0].map((depth) => {
    const idx = (activeIdx + depth) % CARD_SECTIONS.length;
    return { depth, idx, item: CARD_SECTIONS[idx] };
  });

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#080607] text-[#F4DDB0]">
      <PetalCanvas />

      {/* Quiet Editorial Top Bar */}
      <header className="fixed inset-x-0 top-0 z-40 mx-auto flex max-w-[440px] items-center justify-between px-6 py-4">
        <span className="text-[10px] font-medium tracking-[0.28em] text-[#D4AF65]/85 uppercase">
          Rida &middot; Forever &amp; Always
        </span>

        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={soundOn ? "Mute background music" : "Play background music"}
          aria-pressed={soundOn}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF65]/25 bg-[#0d090b]/70 text-[#D4AF65] transition-colors hover:border-[#D4AF65]/70"
        >
          {soundOn ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-[#F4DDB0]/50" />
          )}
        </button>
      </header>

      <AnimatePresence mode="wait">
        {!entered ? (
          <IntroScreen key="intro" onOpen={() => setEntered(true)} />
        ) : (
          <motion.main
            key="layered-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-20 mx-auto flex h-[100dvh] w-full max-w-[440px] flex-col justify-between px-5 pb-6 pt-16"
          >
            {/* Active Chapter Title */}
            <div className="text-center">
              <p className="font-romantic text-sm italic tracking-wider text-[#F4DDB0]/65">
                {CARD_SECTIONS[activeIdx].title}
              </p>
            </div>

            {/* Real 3D Layered Card Stack */}
            <div className="perspective-1600 relative my-auto flex w-full flex-1 items-center justify-center">
              {visibleLayers.map(({ depth, idx, item }) => {
                const LayerComponent = item.Component;
                const isFront = depth === 0;

                if (!isFront) {
                  return (
                    <div
                      key={`${item.id}-bg-${depth}`}
                      aria-hidden="true"
                      style={{
                        transform: `translate3d(0, ${depth * 14}px, ${-depth * 40}px) scale(${1 - depth * 0.045})`,
                        opacity: depth === 1 ? 0.55 : 0.25,
                        zIndex: 10 - depth,
                      }}
                      className="pointer-events-none absolute w-full transition-all duration-500 ease-out"
                    >
                      <LayerComponent />
                    </div>
                  );
                }

                return (
                  <div key="front-slot" className="relative z-20 w-full">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={item.id}
                        custom={direction}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.22}
                        onDragEnd={(_, info) => {
                          if (info.offset.x < -45) stepLayer(1);
                          else if (info.offset.x > 45) stepLayer(-1);
                        }}
                        initial={{
                          opacity: 0,
                          x: direction > 0 ? 44 : -44,
                          scale: 0.95,
                          rotateY: direction > 0 ? 6 : -6,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          scale: 1,
                          rotateY: 0,
                        }}
                        exit={{
                          opacity: 0,
                          x: direction > 0 ? -54 : 54,
                          scale: 0.93,
                          rotateY: direction > 0 ? -8 : 8,
                        }}
                        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full cursor-grab active:cursor-grabbing"
                      >
                        <LayerComponent />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Minimalist Editorial Roman Chapter Index */}
            <footer className="flex flex-col items-center gap-2.5 pt-2">
              <nav aria-label="Card chapters" className="flex items-center gap-4">
                {CARD_SECTIONS.map((item, i) => {
                  const isCurrent = i === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (i === activeIdx) return;
                        setDirection(i > activeIdx ? 1 : -1);
                        setActiveIdx(i);
                      }}
                      aria-label={`Open ${item.title}`}
                      aria-current={isCurrent ? "step" : undefined}
                      className={`relative py-1 font-display text-xs tracking-widest transition-colors ${
                        isCurrent
                          ? "text-[#D4AF65]"
                          : "text-[#F4DDB0]/35 hover:text-[#F4DDB0]/75"
                      }`}
                    >
                      {item.roman}
                      {isCurrent && (
                        <motion.span
                          layoutId="chapter-underline"
                          className="absolute inset-x-0 -bottom-0.5 h-px bg-[#D4AF65]"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
              <p className="text-[10px] tracking-[0.2em] text-[#F4DDB0]/35 uppercase">
                Swipe card or select chapter
              </p>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
