import type { DifficultyLevel, ExercisePrompt } from "../../../domain/models/exercise";

export type AdditionExerciseType =
  | "addition_join_groups"
  | "addition_sum_to_5"
  | "addition_sum_to_10"
  | "addition_missing_addend"
  | "addition_word_problem";

export interface AdditionGroupsData {
  leftItem: string;
  rightItem: string;
  leftCount: number;
  rightCount: number;
}

export interface AdditionSentenceData {
  leftAddend: number;
  rightAddend: number;
}

export interface MissingAddendData {
  knownAddend: number;
  total: number;
  missingPosition: "left" | "right";
}

export interface AdditionWordProblemData {
  characterName: string;
  objectName: string;
  firstAmount: number;
  secondAmount: number;
}

export type AdditionInternalData =
  | AdditionGroupsData
  | AdditionSentenceData
  | MissingAddendData
  | AdditionWordProblemData;

export type AdditionExercise = ExercisePrompt<AdditionInternalData> & {
  type: AdditionExerciseType;
  difficulty: DifficultyLevel;
};
