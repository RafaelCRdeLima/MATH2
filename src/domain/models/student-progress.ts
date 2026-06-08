import type { MasteryLevel } from "./mastery-level";

export interface SkillProgress {
  skillId: string;
  masteryLevel: MasteryLevel;
  attempts: number;
  correctAnswers: number;
  updatedAt: string;
}

export interface StudentProgress {
  studentId: string;
  skillProgress: Record<string, SkillProgress>;
}
