export interface MemoryFrame {
  id: string;
  caption: string;
  date: string;
  imageUrl?: string; // Drop in a real photo URL or /assets/photo.jpg later
}

export const EXPERIENCE_CONFIG = {
  projectName: "RIDA — FOREVER & ALWAYS",
  recipientName: "Rida",

  intro: {
    eyebrow: "Someone Special Deserves Something Special",
    heading: "For My Rida",
    cta: "Open Your Surprise",
  },

  card01LoveLetter: {
    label: "CARD 01",
    title: "The Love Letter",
    sealText: "R",
    prompt: "Tap the gold seal to open",
    salutation: "My Dearest Rida,",
    letterBody:
      "Every day beside you feels like a quiet luxury I never take for granted. You bring grace into ordinary mornings, warmth into our home, and meaning into every tomorrow.",
    signature: "Forever yours",
  },

  card02RoseGarden: {
    label: "CARD 02",
    title: "Rose Garden",
    message: "Every rose reminds me of you.",
    subtext:
      "Velvet deep crimson, timeless, and effortlessly rare—just like the love you carry in your heart.",
  },

  card03MyHeart: {
    label: "CARD 03",
    title: "My Heart",
    message: "My heart belongs to you.",
    subtext: "Every beat, every quiet prayer, and every dream I hold.",
  },

  card04ForeverAlways: {
    label: "CARD 04",
    title: "Forever & Always",
    message: "In every lifetime, I would choose you.",
    subtext: "Two lives, intertwined in gold and grace.",
  },

  card05Memories: {
    label: "CARD 05",
    title: "Little Memories",
    subtitle: "Swipe or tap to turn frames (ready for your photos)",
    frames: [
      {
        id: "mem-1",
        caption: "The moment everything felt certain",
        date: "Chapter I",
      },
      {
        id: "mem-2",
        caption: "Our quiet evenings & endless laughter",
        date: "Chapter II",
      },
      {
        id: "mem-3",
        caption: "Every place becomes home with you",
        date: "Chapter III",
      },
    ] as MemoryFrame[],
  },

  card06Promise: {
    label: "CARD 06",
    title: "A Promise",
    message: "I promise to keep choosing you, every single day.",
    subtext:
      "In the quiet moments, in the busy seasons, and in every year still waiting for us.",
    signature: "With all my love",
  },

  card07FinalSurprise: {
    label: "CARD 07",
    title: "Final Surprise",
    closedPrompt: "Tap the golden ribbon to unwrap",
    finalMessage: "Rida, You Are My Forever.",
    closingSubtext: "Today, tomorrow, and for all of time.",
  },
} as const;
