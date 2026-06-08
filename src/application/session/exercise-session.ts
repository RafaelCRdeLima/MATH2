import type {
  AnswerValidationResult,
  ExerciseAnswer,
  ExercisePrompt
} from "../../domain/models/exercise";
import type { MasteryLevel } from "../../domain/models/mastery-level";
import { validateAnswer } from "../exercises/answer-validation";
import type { HeartsState } from "../rewards/hearts-system";
import { HeartsSystem } from "../rewards/hearts-system";
import type { StarsState } from "../rewards/star-system";
import { StarSystem } from "../rewards/star-system";
import { ProgressTracker } from "../progress/progress-tracker";

export interface ExerciseSessionState {
  exercise: ExercisePrompt;
  hearts: HeartsState;
  stars: StarsState;
  mistakes: number;
  correctStreak: number;
  currentMasteryLevel: MasteryLevel;
  feedback?: string;
  canGoNext: boolean;
  shouldRestartChallenge: boolean;
}

export interface ExerciseAttemptResult {
  validation: AnswerValidationResult;
  nextState: ExerciseSessionState;
}

export function createExerciseSession(
  exercise: ExercisePrompt,
  currentMasteryLevel: MasteryLevel = "UNKNOWN"
): ExerciseSessionState {
  return {
    exercise,
    hearts: new HeartsSystem().createInitialState(),
    stars: new StarSystem().createInitialState(),
    mistakes: 0,
    correctStreak: 0,
    currentMasteryLevel,
    canGoNext: false,
    shouldRestartChallenge: false
  };
}

export function answerExercise(
  state: ExerciseSessionState,
  userAnswer: ExerciseAnswer
): ExerciseAttemptResult {
  const validation = validateAnswer(state.exercise, userAnswer);
  const heartsSystem = new HeartsSystem();
  const starSystem = new StarSystem();
  const progressTracker = new ProgressTracker();

  if (validation.isCorrect) {
    const correctStreak = state.correctStreak + 1;
    const suggestedMasteryLevel = progressTracker.suggestMasteryAfterValidation(
      state.currentMasteryLevel,
      true,
      correctStreak
    );

    return {
      validation: {
        ...validation,
        suggestedMasteryLevel
      },
      nextState: {
        ...state,
        stars: starSystem.awardForExercise(state.stars, state.mistakes),
        correctStreak,
        currentMasteryLevel: suggestedMasteryLevel,
        feedback: validation.feedback,
        canGoNext: true,
        shouldRestartChallenge: false
      }
    };
  }

  const hearts = heartsSystem.loseHeart(state.hearts);

  return {
    validation,
    nextState: {
      ...state,
      hearts,
      mistakes: state.mistakes + 1,
      currentMasteryLevel: validation.suggestedMasteryLevel,
      feedback: hearts.isDepleted
        ? "Let's try this challenge again. You can do it!"
        : validation.feedback,
      canGoNext: false,
      shouldRestartChallenge: hearts.isDepleted
    }
  };
}
