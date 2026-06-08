export const masteryLevels = [
  "unknown",
  "started",
  "practicing",
  "confident",
  "mastered"
] as const;

export type MasteryLevel = (typeof masteryLevels)[number];

export const masteryRank: Record<MasteryLevel, number> = {
  unknown: 0,
  started: 1,
  practicing: 2,
  confident: 3,
  mastered: 4
};
