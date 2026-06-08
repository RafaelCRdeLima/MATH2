import type { LearningPath } from "../../domain/models/learning-path";
import type { StudentProgress } from "../../domain/models/student-progress";
import {
  canUnlockSkill,
  chooseNextRecommendedSkill,
  getEffectiveMasteryLevel
} from "../../pedagogy/learning-path-service";

export interface SkillCardViewModel {
  id: string;
  title: string;
  description: string;
  masteryLabel: string;
  isUnlocked: boolean;
  isRecommended: boolean;
}

export interface LearningPathViewModel {
  id: string;
  title: string;
  description: string;
  suggestedAgeLabel: string;
  skills: SkillCardViewModel[];
}

export function createLearningMapViewModel(
  paths: LearningPath[],
  progress: StudentProgress
): LearningPathViewModel[] {
  const recommendedSkill = chooseNextRecommendedSkill(paths, progress);

  return paths.map((path) => ({
    id: path.id,
    title: path.name,
    description: path.description,
    suggestedAgeLabel: formatAgeRange(path.suggestedAgeRange.min, path.suggestedAgeRange.max),
    skills: path.skills.map(
      (skill): SkillCardViewModel => ({
        id: skill.id,
        title: skill.name,
        description: skill.description,
        masteryLabel: formatMasteryLabel(getEffectiveMasteryLevel(skill, progress)),
        isUnlocked: canUnlockSkill(skill, progress),
        isRecommended: recommendedSkill?.id === skill.id
      })
    )
  }));
}

function formatAgeRange(min: number, max?: number): string {
  return max === undefined ? `${min}+ years` : `${min}-${max} years`;
}

function formatMasteryLabel(masteryLevel: string): string {
  const labels: Record<string, string> = {
    UNKNOWN: "Unknown",
    STARTED: "Started",
    PRACTICING: "Practicing",
    CONFIDENT: "Confident",
    MASTERED: "Mastered"
  };

  return labels[masteryLevel] ?? masteryLevel;
}
