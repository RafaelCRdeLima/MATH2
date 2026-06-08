import type { DifficultyLevel, ExercisePrompt } from "../../../domain/models/exercise";

export type CountingExerciseType =
  | "count_objects"
  | "count_objects_to_10"
  | "compare_groups"
  | "number_sequence"
  | "countdown_sequence";

export interface CountObjectsData {
  item: string;
  count: number;
}

export interface CompareGroupsData {
  leftItem: string;
  rightItem: string;
  leftCount: number;
  rightCount: number;
}

export interface SequenceData {
  sequence: Array<number | "_">;
  missingNumber: number;
}

export type CountingInternalData =
  | CountObjectsData
  | CompareGroupsData
  | SequenceData;

export type CountingExercise = ExercisePrompt<CountingInternalData> & {
  type: CountingExerciseType;
  difficulty: DifficultyLevel;
};
