import type { MasteryLevel } from "./mastery-level";

export type ExerciseType =
  | "count_objects"
  | "count_objects_to_10"
  | "compare_groups"
  | "number_sequence"
  | "countdown_sequence"
  | "addition_join_groups"
  | "addition_sum_to_5"
  | "addition_sum_to_10"
  | "addition_missing_addend"
  | "addition_word_problem"
  | "subtraction_remove_objects"
  | "subtraction_to_5"
  | "subtraction_to_10"
  | "subtraction_missing_part"
  | "subtraction_word_problem";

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
