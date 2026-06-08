export const masteryLevels = [
  "UNKNOWN",
  "STARTED",
  "PRACTICING",
  "CONFIDENT",
  "MASTERED"
] as const;

export type MasteryLevel = (typeof masteryLevels)[number];

export const masteryRank: Record<MasteryLevel, number> = {
  UNKNOWN: 0,
  STARTED: 1,
  PRACTICING: 2,
  CONFIDENT: 3,
  MASTERED: 4
};

export const masteryAliases = {
  unknown: "UNKNOWN",
  started: "STARTED",
  practicing: "PRACTICING",
  confident: "CONFIDENT",
  mastered: "MASTERED"
} as const;
