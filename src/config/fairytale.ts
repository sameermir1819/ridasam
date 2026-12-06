export type SceneId =
  | "welcome"
  | "garden"
  | "gift"
  | "tree"
  | "moon"
  | "letter"
  | "finale";

export interface SceneMeta {
  id: SceneId;
  label: string;
  subtitle: string;
}

export const SCENES: SceneMeta[] = [
  { id: "welcome", label: "Welcome", subtitle: "The Threshold of Dreams" },
  { id: "garden", label: "Garden", subtitle: "The Enchanted Garden" },
  { id: "gift", label: "Gift", subtitle: "The Magical Keepsake" },
  { id: "tree", label: "Blossom Tree", subtitle: "Tree of Little Things" },
  { id: "moon", label: "Moonlight", subtitle: "The Moonlit Surprise" },
  { id: "letter", label: "Letter", subtitle: "A Letter for Rida" },
  { id: "finale", label: "Finale", subtitle: "Written in Starlight" },
];

export const FAIRYTALE_CONFIG = {
  recipientName: "RIDA",
  recipientDisplay: "Rida",
  welcomeWhisper:
    "Somewhere between dreams and magic, a little world was created for you...",
  dedicationBadge: "For Rida · Crafted by Sam",
  enterButtonLabel: "Enter My World",

  garden: {
    title: "The Enchanted Garden",
    instruction:
      "Touch the glowing flowers, butterflies, fireflies, stars, and the rune stone to awaken their secrets.",
    flowerCompliments: [
      "Your smile turns ordinary evenings into something unforgettable.",
      "You carry a warmth that makes every space feel softer and brighter.",
      "Even in silence, your presence feels like the gentlest poetry.",
      "There is a quiet grace in the way you notice little things.",
    ],
    fireflySecrets: [
      "Secret: You are my favorite thought when the night grows quiet.",
      "Secret: Every little moment with you feels worth keeping forever.",
      "Secret: Watching you happy is still the brightest sight I know.",
    ],
    starWishes: [
      "May your days always hold gentle mornings and unhurried joy.",
      "May every dream you whisper quietly find its way to you.",
      "May you always see yourself the way you are cherished—radiant and rare.",
    ],
    stoneSurprise:
      "Hidden beneath the moonlight: no matter how many stars fill the sky, my favorite light will always be yours, Rida.",
  },

  gift: {
    title: "The Magical Gift",
    closedPrompt: "A keepsake awaits beneath the willow light. Tap to open it.",
    appreciationMessage:
      "Rida, thank you for being effortlessly yourself—for every laugh, every gentle word, and every quiet moment that feels like home.",
    extraSurprises: [
      "Second Surprise: Every chapter ahead is brighter simply because you are in it.",
      "Third Surprise: Even on the busiest days, a little piece of my heart is always cheering for you.",
      "Final Secret: You never have to do anything extraordinary to be deeply appreciated.",
    ],
  },

  tree: {
    title: "The Tree of Little Things",
    subtitle: "Click any glowing heart drifting among the cherry blossoms.",
    // At least 15 unique appreciation messages
    heartMessages: [
      "The way your eyes brighten when you talk about something you love.",
      "How effortlessly you bring calm into chaotic days.",
      "The tiny smile you have right before you start laughing.",
      "Your kindness toward people even when nobody is watching.",
      "The comforting warmth in your voice after a long day.",
      "How every simple conversation with you feels meaningful.",
      "The quiet strength you carry through every challenge.",
      "The way you remember small details that others overlook.",
      "How safe and understood it feels just to be near you.",
      "Your gentle patience and thoughtful heart.",
      "The way your laughter lingers long after a joke ends.",
      "How you make ordinary places feel like somewhere special.",
      "Your honesty, softness, and unmistakable warmth.",
      "The way you inspire me to notice more beauty in the world.",
      "How simply thinking of you makes any day feel lighter.",
      "The rare magic of how completely yourself you are.",
    ],
  },

  moon: {
    title: "The Moonlit Surprise",
    subtitle: "Look up at the silver clouds and make a wish.",
    buttonLabel: "Make a Wish",
    wishMessages: [
      "Your wish is drifting across the night sky—may every good thing you hope for bloom in its own time.",
      "A shooting star carried your wish tonight: may peace, laughter, and wonder always surround you, Rida.",
      "Beneath this quiet moon, may you always feel cherished, protected, and endlessly loved.",
      "Even if a thousand stars fall tonight, none shine quite as warmly as your heart.",
    ],
  },

  letter: {
    title: "A Letter for Rida",
    envelopePrompt: "Tap the sealed envelope to read what was written for you.",
    // Editable letter content in one centralized configuration file
    body: `Dear Rida,

I wanted to create something different, something beyond an ordinary webpage.

So I created this little magical world, where every flower, every star and every little surprise has been placed here just for you.

I hope every click brings a smile to your face.

You deserve beautiful little moments, not just today, but every day.

With love.`,
  },

  finale: {
    quote:
      "Rida, if I could create a universe, I would still make my favourite part of it you.",
    finalLine: "Made especially for you — Always, Sam.",
    replayLabel: "Replay the Fairytale",
  },
} as const;
