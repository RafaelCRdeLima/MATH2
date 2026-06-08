import type { MasteryLevel } from "./mastery-level";

export type ExerciseType =
  | "count_objects"
  | "count_objects_to_10"
  | "compare_groups"
  | "number_sequence"
  | "countdown_sequence"
  | "addition_visual"
  | "addition_sentence"
  | "subtraction_visual"
  | "subtraction_sentence";

export type DifficultyLevel = 1 | 2 | 3 | 4 | 5;

export type ExerciseAnswer = number | string;

export interface ExercisePrompt<TInternalData = unknown> {
  id: string;
  type: ExerciseType;
  skillId: string;
  difficulty: DifficultyLevel;
  statement: string;
  internalData: TInternalData;
  correctAnswer: ExerciseAnswer;
  answerOptions: ExerciseAnswer[];
  successFeedback: string;
  errorFeedback: string;
}

export interface AnswerValidationResult {
  isCorrect: boolean;
  feedback: string;
  suggestedMasteryLevel: MasteryLevel;
}
