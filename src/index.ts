export { sampleLearningPaths } from "./domain/fixtures/learning-paths";
export type { ExercisePrompt, ExerciseType } from "./domain/models/exercise";
export type { LearningPath, Skill } from "./domain/models/learning-path";
export type { MasteryLevel } from "./domain/models/mastery-level";
export type { StudentProgress } from "./domain/models/student-progress";
export type { StudentProfile } from "./domain/models/profile/student-profile";
export type { MascotId } from "./domain/models/visual/mascot";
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
export { createLearningMapViewModel } from "./application/learning-map/learning-map-presenter";
export { defaultTheme } from "./ui/theme/tokens";
export { generateCountingExercise } from "./application/exercises/counting/counting-exercise-generator";
export type { CountingExercise } from "./application/exercises/counting/counting-exercise-types";
export { generateAdditionExercise } from "./application/exercises/addition/addition-exercise-generator";
export type { AdditionExercise } from "./application/exercises/addition/addition-exercise-types";
export { generateSubtractionExercise } from "./application/exercises/subtraction/subtraction-exercise-generator";
export type { SubtractionExercise } from "./application/exercises/subtraction/subtraction-exercise-types";
export { generateExerciseForSkill } from "./application/exercises/exercise-generator";
export { validateAnswer } from "./application/exercises/answer-validation";
export { HeartsSystem } from "./application/rewards/hearts-system";
export { StarSystem } from "./application/rewards/star-system";
export { ProgressTracker } from "./application/progress/progress-tracker";
export { createIslandMap } from "./application/map/island-map";
export { MascotManager } from "./application/mascots/mascot-manager";
export { answerExercise, createExerciseSession } from "./application/session/exercise-session";
export { LearningSessionEngine } from "./application/learning-session/learning-session-engine";
export type {
  LearningSessionGoal,
  LearningSessionState,
  LearningSessionStatus
} from "./application/learning-session/learning-session-engine";
export { visualTheme } from "./theme/theme-config";
export { ProfileProgressService } from "./application/profile/profile-progress-service";
export type { CreateProfileInput } from "./application/profile/profile-progress-service";
export { AppFlowController } from "./application/app-flow/app-flow-controller";
export type { AppFlowState, AppFlowStatus } from "./application/app-flow/app-flow-controller";
export type { StorageProvider } from "./persistence/storage-provider";
export { InMemoryStorageProvider } from "./persistence/in-memory-storage-provider";
export { FileStorageProvider } from "./persistence/file-storage-provider";
export { assetConfig } from "./assets/asset-config";
export type {
  AssetConfig,
  AssetFile,
  BackgroundAssetId,
  IconAssetId,
  IslandAssetId,
  MascotAnimation
} from "./assets/asset-config";
export { AssetManager } from "./assets/asset-manager";
export type { ResolvedAsset } from "./assets/asset-manager";
export { createExerciseSessionViewModel } from "./presentation/view-models/exercise/exercise-session-view-model";
export { createExerciseTestScreenModel } from "./ui/screens/exercise-test-screen";
export { createLearningSessionViewModel } from "./presentation/view-models/session/learning-session-view-model";
export { createLearningSessionTestScreenModel } from "./ui/screens/learning-session-test-screen";
export { createProfileSelectionViewModel } from "./presentation/view-models/app-flow/profile-selection-view-model";
export { createMascotSelectionViewModel } from "./presentation/view-models/app-flow/mascot-selection-view-model";
export { createTrailMapViewModel } from "./presentation/view-models/app-flow/trail-map-view-model";
export { createAppShellViewModel } from "./presentation/view-models/app-flow/app-shell-view-model";
export { createProfileSelectionScreenModel } from "./ui/screens/app-flow/profile-selection-screen";
export { createMascotSelectionScreenModel } from "./ui/screens/app-flow/mascot-selection-screen";
export { createTrailMapScreenModel } from "./ui/screens/app-flow/trail-map-screen";
export { createAppShellTestScreenModel } from "./ui/screens/app-flow/app-shell-test-screen";
