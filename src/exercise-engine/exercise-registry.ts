import type { ExercisePrompt, ExerciseType } from "../domain/models/exercise";
import type { Skill } from "../domain/models/learning-path";

export type ExerciseGenerator = (skill: Skill) => ExercisePrompt;

export type ExerciseRegistry = Partial<Record<ExerciseType, ExerciseGenerator>>;

export function createExerciseRegistry(): ExerciseRegistry {
  return {
    count_objects: (skill) => ({
      id: `${skill.id}-count-objects-demo`,
      type: "count_objects",
      skillId: skill.id,
      difficulty: 1,
      statement: "How many objects are shown?",
      internalData: { item: "apple", count: 5 },
      correctAnswer: 5,
      answerOptions: [3, 4, 5],
      successFeedback: "Excellent!",
      errorFeedback: "Let's count together one more time."
    }),
    number_sequence: (skill) => ({
      id: `${skill.id}-number-sequence-demo`,
      type: "number_sequence",
      skillId: skill.id,
      difficulty: 4,
      statement: "What number comes next: 7, 8, 9, ...?",
      internalData: { sequence: [7, 8, 9, "_"], missingNumber: 10 },
      correctAnswer: 10,
      answerOptions: [9, 10, 11],
      successFeedback: "Excellent!",
      errorFeedback: "Observe the sequence carefully."
    })
  };
}
