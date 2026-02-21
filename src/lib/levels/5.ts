import type { LongSentenceLevel } from "./types";

export const LEVEL_5 = {
  id: 5,
  name: "My family and their jobs",
  type: "long-sentence",
  sentence: "My {family} is {job}.",
  words: {
    family: [
      { word: "mom", emoji: "👩" },
      { word: "dad", emoji: "👨" },
      { word: "sister", emoji: "👧" },
      { word: "brother", emoji: "👦" },
      { word: "grandmother", emoji: "👵" },
      { word: "grandfather", emoji: "👴" },
      { word: "aunt", emoji: "👩‍🦱" },
      { word: "uncle", emoji: "👨‍🦱" },
    ],
    job: [
      { word: "teacher", emoji: "👨‍🏫" },
      { word: "doctor", emoji: "👨‍⚕️" },
      { word: "nurse", emoji: "👩‍⚕️" },
      { word: "chef", emoji: "👨‍🍳" },
      { word: "firefighter", emoji: "👨‍🚒" },
      { word: "police officer", emoji: "👮" },
      { word: "engineer", emoji: "👨‍🔧" },
      { word: "farmer", emoji: "👨‍🌾" },
    ],
  },
} as const satisfies LongSentenceLevel;
