import type { MascotId } from "../../../domain/models/visual/mascot";
import type { ExerciseAnswer } from "../../../domain/models/exercise";
import type { LearningSessionState } from "../../../application/learning-session/learning-session-engine";
import type { VisualTheme } from "../../../theme/theme-config";

export interface LearningSessionViewModel {
  status: LearningSessionState["status"];
  mascotId: MascotId;
  mascotAnimation: "idle" | "jump" | "happy" | "sad" | "thinking";
  trailTitle?: string;
  islandTitle?: string;
  islandProgressRatio: number;
  maxHearts: number;
  remainingHearts: number;
  totalStars: number;
  currentExerciseStars: number;
  exerciseStatement?: string;
  answerOptions: ExerciseAnswer[];
  feedback?: string;
  completionMessage?: string;
  encouragementMessage?: string;
  canGoNext: boolean;
  canTryAgain: boolean;
  pendingAnimation?: LearningSessionState["pendingAnimation"];
  theme: VisualTheme;
}

export function createLearningSessionViewModel(input: {
  state: LearningSessionState;
  mascotId: MascotId;
  theme: VisualTheme;
}): LearningSessionViewModel {
  return {
    status: input.state.status,
    mascotId: input.mascotId,
    mascotAnimation: input.state.mascotExpression,
    trailTitle: input.state.trailName,
    islandTitle: input.state.islandTitle,
    islandProgressRatio: input.state.islandProgressRatio,
    maxHearts: input.state.hearts.maxHearts,
    remainingHearts: input.state.hearts.remainingHearts,
    totalStars: input.state.stars.totalStars,
    currentExerciseStars: input.state.stars.currentExerciseStars,
    exerciseStatement: input.state.currentExercise?.statement,
    answerOptions: input.state.currentExercise?.answerOptions ?? [],
    feedback: input.state.feedback,
    completionMessage: input.state.completionMessage,
    encouragementMessage: input.state.encouragementMessage,
    canGoNext: input.state.canGoNext,
    canTryAgain: input.state.canTryAgain,
    pendingAnimation: input.state.pendingAnimation,
    theme: input.theme
  };
}
