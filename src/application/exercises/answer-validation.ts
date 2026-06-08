import type {
  AnswerValidationResult,
  ExerciseAnswer,
  ExercisePrompt
} from "../../domain/models/exercise";

export function validateAnswer(
  exercise: ExercisePrompt,
  userAnswer: ExerciseAnswer
): AnswerValidationResult {
  const isCorrect = normalizeAnswer(userAnswer) === normalizeAnswer(exercise.correctAnswer);

  return {
    isCorrect,
    feedback: isCorrect ? exercise.successFeedback : exercise.errorFeedback,
    suggestedMasteryLevel: isCorrect ? "PRACTICING" : "STARTED"
  };
}

function normalizeAnswer(answer: ExerciseAnswer): string {
  return String(answer).trim().toLowerCase();
}
