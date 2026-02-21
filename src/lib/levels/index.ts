import type { Level } from "./types";
import { LEVEL_1 } from "./1";
import { LEVEL_2 } from "./2";
import { LEVEL_3 } from "./3";
import { LEVEL_4 } from "./4";
import { LEVEL_5 } from "./5";
import { LEVEL_6 } from "./6";

export const LEVELS = [
  LEVEL_1,
  LEVEL_2,
  LEVEL_3,
  LEVEL_4,
  LEVEL_5,
  LEVEL_6,
] as const satisfies Level[];
