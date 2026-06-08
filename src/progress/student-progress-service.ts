import type { MasteryLevel } from "../domain/models/mastery-level";
import type { StudentProgress } from "../domain/models/student-progress";

export function createEmptyStudentProgress(studentId: string): StudentProgress {
  return {
    studentId,
    skillProgress: {}
  };
}

export function updateSkillMastery(
  progress: StudentProgress,
  skillId: string,
  masteryLevel: MasteryLevel,
  now = new Date()
): StudentProgress {
  const previousProgress = progress.skillProgress[skillId];

  return {
    ...progress,
    skillProgress: {
      ...progress.skillProgress,
      [skillId]: {
        skillId,
        masteryLevel,
        attempts: previousProgress?.attempts ?? 0,
        correctAnswers: previousProgress?.correctAnswers ?? 0,
        updatedAt: now.toISOString()
      }
    }
  };
}

export function recordExerciseResult(
  progress: StudentProgress,
  skillId: string,
  isCorrect: boolean,
  now = new Date()
): StudentProgress {
  const previousProgress = progress.skillProgress[skillId];

  return {
    ...progress,
    skillProgress: {
      ...progress.skillProgress,
      [skillId]: {
        skillId,
        masteryLevel: previousProgress?.masteryLevel ?? "started",
        attempts: (previousProgress?.attempts ?? 0) + 1,
        correctAnswers: (previousProgress?.correctAnswers ?? 0) + (isCorrect ? 1 : 0),
        updatedAt: now.toISOString()
      }
    }
  };
}
