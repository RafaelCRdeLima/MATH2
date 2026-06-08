import type { ExercisePrompt, ExerciseType } from "../domain/models/exercise";
import type { Skill } from "../domain/models/learning-path";
import type { ExerciseRegistry } from "./exercise-registry";

export function createExerciseForSkill(
  skill: Skill,
  registry: ExerciseRegistry,
  preferredType?: ExerciseType
): ExercisePrompt | undefined {
  const type = preferredType ?? skill.exerciseTypes[0];
  const generator = registry[type];

  return generator?.(skill);
}
