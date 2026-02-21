import type { SimpleLevel } from "./types";

export const LEVEL_1 = {
  id: 1,
  name: "Colors",
  type: "simple",
  sentence: "I like",
  words: [
    { word: "red", emoji: "❤️" },
    { word: "blue", emoji: "💙" },
    { word: "green", emoji: "💚" },
    { word: "yellow", emoji: "💛" },
    { word: "orange", emoji: "🧡" },
    { word: "purple", emoji: "💜" },
    { word: "pink", emoji: "🩷" },
    { word: "brown", emoji: "🤎" },
    { word: "black", emoji: "🖤" },
    { word: "white", emoji: "🤍" },
  ],
} as const satisfies SimpleLevel;
