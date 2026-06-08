import type { DifficultyLevel, ExercisePrompt } from "../../../domain/models/exercise";

export type SubtractionExerciseType =
  | "subtraction_remove_objects"
  | "subtraction_to_5"
  | "subtraction_to_10"
  | "subtraction_missing_part"
  | "subtraction_word_problem";

export interface RemoveObjectsData {
  item: string;
  startCount: number;
  removedCount: number;
}

export interface SubtractionSentenceData {
  minuend: number;
  subtrahend: number;
}

export interface MissingSubtractionPartData {
  minuend: number;
  result: number;
  missingPart: "subtrahend";
}

export interface SubtractionWordProblemData {
  characterName: string;
  objectName: string;
  startAmount: number;
  removedAmount: number;
}

export type SubtractionInternalData =
  | RemoveObjectsData
  | SubtractionSentenceData
  | MissingSubtractionPartData
  | SubtractionWordProblemData;

export type SubtractionExercise = ExercisePrompt<SubtractionInternalData> & {
  type: SubtractionExerciseType;
  difficulty: DifficultyLevel;
};
