import type { LearningPath } from "../../domain/models/learning-path";
import type { StudentProgress } from "../../domain/models/student-progress";
import { canUnlockSkill, getEffectiveMasteryLevel } from "../../pedagogy/learning-path-service";

export interface TrailIslandNode {
  id: string;
  skillId: string;
  title: string;
  order: number;
  isUnlocked: boolean;
  isCompleted: boolean;
}

export interface IslandArchipelago {
  pathId: string;
  title: string;
  islands: TrailIslandNode[];
}

export function createIslandMap(
  paths: LearningPath[],
  progress: StudentProgress
): IslandArchipelago[] {
  return paths.map((path) => ({
    pathId: path.id,
    title: path.name,
    islands: path.skills.map((skill, index) => ({
      id: `${path.id}-island-${index + 1}`,
      skillId: skill.id,
      title: skill.name,
      order: index + 1,
      isUnlocked: canUnlockSkill(skill, progress),
      isCompleted: getEffectiveMasteryLevel(skill, progress) === "MASTERED"
    }))
  }));
}
