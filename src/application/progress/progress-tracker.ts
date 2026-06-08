import type { LearningPath } from "../../domain/models/learning-path";
import type { MasteryLevel } from "../../domain/models/mastery-level";
import type { StudentProgress } from "../../domain/models/student-progress";
import { masteryRank } from "../../domain/models/mastery-level";
import { canUnlockSkill, getEffectiveMasteryLevel } from "../../pedagogy/learning-path-service";
import { updateSkillMastery } from "../../progress/student-progress-service";

export interface PathProgressSummary {
  pathId: string;
  completedSkills: number;
  totalSkills: number;
  ratio: number;
}

export interface GlobalProgressSummary {
  completedSkills: number;
  totalSkills: number;
  ratio: number;
}

export class ProgressTracker {
  updateSkillMastery(
    progress: StudentProgress,
    skillId: string,
    masteryLevel: MasteryLevel
  ): StudentProgress {
    return updateSkillMastery(progress, skillId, masteryLevel);
  }

  getPathProgress(path: LearningPath, progress: StudentProgress): PathProgressSummary {
    const completedSkills = path.skills.filter(
      (skill) => getEffectiveMasteryLevel(skill, progress) === "MASTERED"
    ).length;

    return {
      pathId: path.id,
      completedSkills,
      totalSkills: path.skills.length,
      ratio: path.skills.length === 0 ? 0 : completedSkills / path.skills.length
    };
  }

  getGlobalProgress(paths: LearningPath[], progress: StudentProgress): GlobalProgressSummary {
    const summaries = paths.map((path) => this.getPathProgress(path, progress));
    const completedSkills = summaries.reduce((total, item) => total + item.completedSkills, 0);
    const totalSkills = summaries.reduce((total, item) => total + item.totalSkills, 0);

    return {
      completedSkills,
      totalSkills,
      ratio: totalSkills === 0 ? 0 : completedSkills / totalSkills
    };
  }

  suggestMasteryAfterValidation(
    currentLevel: MasteryLevel,
    isCorrect: boolean,
    correctStreak: number
  ): MasteryLevel {
    if (!isCorrect) {
      return currentLevel === "UNKNOWN" ? "STARTED" : currentLevel;
    }

    if (correctStreak >= 5) {
      return "MASTERED";
    }

    if (correctStreak >= 3) {
      return "CONFIDENT";
    }

    if (masteryRank[currentLevel] < masteryRank.PRACTICING) {
      return "PRACTICING";
    }

    return currentLevel;
  }

  isSkillUnlocked(
    path: LearningPath,
    skillId: string,
    progress: StudentProgress
  ): boolean {
    const skill = path.skills.find((item) => item.id === skillId);

    return skill === undefined ? false : canUnlockSkill(skill, progress);
  }
}
