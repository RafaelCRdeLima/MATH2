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
      question: "How many objects are shown?",
      answer: 5,
      choices: [3, 4, 5]
    }),
    number_sequence: (skill) => ({
      id: `${skill.id}-number-sequence-demo`,
      type: "number_sequence",
      skillId: skill.id,
      question: "What number comes next: 7, 8, 9, ...?",
      answer: 10,
      choices: [9, 10, 11]
    })
  };
}
