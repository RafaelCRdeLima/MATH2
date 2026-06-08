import type { LearningPath, Skill } from "../domain/models/learning-path";
import type { MasteryLevel } from "../domain/models/mastery-level";
import { masteryRank } from "../domain/models/mastery-level";
import type { StudentProgress } from "../domain/models/student-progress";

export function listLearningPaths(paths: LearningPath[]): LearningPath[] {
  return paths;
}

export function listSkillsByPath(paths: LearningPath[], pathId: string): Skill[] {
  return findLearningPath(paths, pathId)?.skills ?? [];
}

export function canUnlockSkill(skill: Skill, progress: StudentProgress): boolean {
  return skill.prerequisites.every((requiredSkillId) => {
    const requiredProgress = progress.skillProgress[requiredSkillId];

    return (
      requiredProgress !== undefined &&
      masteryRank[requiredProgress.masteryLevel] >= masteryRank.CONFIDENT
    );
  });
}

export function getEffectiveMasteryLevel(
  skill: Skill,
  progress: StudentProgress
): MasteryLevel {
  return progress.skillProgress[skill.id]?.masteryLevel ?? skill.masteryLevel;
}

export function chooseNextRecommendedSkill(
  paths: LearningPath[],
  progress: StudentProgress
): Skill | undefined {
  const skills = paths.flatMap((path) => path.skills);

  return skills
    .filter((skill) => canUnlockSkill(skill, progress))
    .filter((skill) => getEffectiveMasteryLevel(skill, progress) !== "MASTERED")
    .sort((left, right) => {
      const leftRank = masteryRank[getEffectiveMasteryLevel(left, progress)];
      const rightRank = masteryRank[getEffectiveMasteryLevel(right, progress)];

      return leftRank - rightRank;
    })[0];
}

export function findLearningPath(
  paths: LearningPath[],
  pathId: string
): LearningPath | undefined {
  return paths.find((path) => path.id === pathId);
}

export function findSkill(
  paths: LearningPath[],
  skillId: string
): Skill | undefined {
  return paths.flatMap((path) => path.skills).find((skill) => skill.id === skillId);
}
