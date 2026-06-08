export { sampleLearningPaths } from "./domain/fixtures/learning-paths";
export type { ExercisePrompt, ExerciseType } from "./domain/models/exercise";
export type { LearningPath, Skill } from "./domain/models/learning-path";
export type { MasteryLevel } from "./domain/models/mastery-level";
export type { StudentProgress } from "./domain/models/student-progress";
export {
  canUnlockSkill,
  chooseNextRecommendedSkill,
  findLearningPath,
  findSkill,
  listLearningPaths,
  listSkillsByPath
} from "./pedagogy/learning-path-service";
export {
  createEmptyStudentProgress,
  recordExerciseResult,
  updateSkillMastery
} from "./progress/student-progress-service";
export { createExerciseForSkill } from "./exercise-engine/exercise-engine";
export { createExerciseRegistry } from "./exercise-engine/exercise-registry";
export { createLearningMapViewModel } from "./presentation/view-models/learning-map-view-model";
export { defaultTheme } from "./ui/theme/tokens";
