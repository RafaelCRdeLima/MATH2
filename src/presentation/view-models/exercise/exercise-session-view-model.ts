import type { ExerciseAnswer, ExercisePrompt } from "../../../domain/models/exercise";
import type { HeartsState } from "../../../application/rewards/hearts-system";
import type { StarsState } from "../../../application/rewards/star-system";
import type { MascotProfile } from "../../../application/mascots/mascot-manager";
import type { VisualTheme } from "../../../theme/theme-config";

export interface ExerciseSessionViewModel {
  mascotId: MascotProfile["id"];
  mascotMood: "happy" | "thinking" | "encouraging";
  progressRatio: number;
  maxHearts: number;
  remainingHearts: number;
  totalStars: number;
  currentExerciseStars: number;
  statement: string;
  answerOptions: ExerciseAnswer[];
  feedback?: string;
  canGoNext: boolean;
  theme: VisualTheme;
}

export function createExerciseSessionViewModel(input: {
  exercise: ExercisePrompt;
  hearts: HeartsState;
  stars: StarsState;
  mascot: MascotProfile;
  progressRatio: number;
  theme: VisualTheme;
  feedback?: string;
  canGoNext: boolean;
}): ExerciseSessionViewModel {
  return {
    mascotId: input.mascot.id,
    mascotMood: input.feedback === undefined ? "thinking" : "encouraging",
    progressRatio: input.progressRatio,
    maxHearts: input.hearts.maxHearts,
    remainingHearts: input.hearts.remainingHearts,
    totalStars: input.stars.totalStars,
    currentExerciseStars: input.stars.currentExerciseStars,
    statement: input.exercise.statement,
    answerOptions: input.exercise.answerOptions,
    feedback: input.feedback,
    canGoNext: input.canGoNext,
    theme: input.theme
  };
}
