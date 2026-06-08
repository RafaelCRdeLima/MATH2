export type ExerciseType =
  | "count_objects"
  | "number_sequence"
  | "addition_visual"
  | "addition_sentence"
  | "subtraction_visual"
  | "subtraction_sentence";

export interface ExercisePrompt {
  id: string;
  type: ExerciseType;
  skillId: string;
  question: string;
  answer: number | string;
  choices?: Array<number | string>;
}
