import type { DifficultyLevel, ExercisePrompt } from "../../domain/models/exercise";
import type { Skill } from "../../domain/models/learning-path";
import { generateAdditionExercise } from "./addition/addition-exercise-generator";
import { generateCountingExercise } from "./counting/counting-exercise-generator";
import { generateSubtractionExercise } from "./subtraction/subtraction-exercise-generator";

type RandomSource = () => number;

export function generateExerciseForSkill(
  skill: Skill,
  random: RandomSource = Math.random
): ExercisePrompt {
  if (skill.exerciseTypes.some((type) => type.startsWith("addition_"))) {
    return generateAdditionExercise(skill.id, getAdditionDifficultyForSkill(skill), random);
  }

  if (skill.exerciseTypes.some((type) => type.startsWith("subtraction_"))) {
    return generateSubtractionExercise(skill.id, getSubtractionDifficultyForSkill(skill), random);
  }

  return generateCountingExercise(skill.id, getCountingDifficultyForSkill(skill), random);
}

function getAdditionDifficultyForSkill(skill: Skill): DifficultyLevel {
  if (skill.exerciseTypes.includes("addition_word_problem")) {
    return 5;
  }

  if (skill.exerciseTypes.includes("addition_missing_addend")) {
    return 4;
  }

  if (skill.exerciseTypes.includes("addition_sum_to_10")) {
    return 3;
  }

  if (skill.exerciseTypes.includes("addition_sum_to_5")) {
    return 2;
  }

  return 1;
}

function getCountingDifficultyForSkill(skill: Skill): DifficultyLevel {
  if (skill.exerciseTypes.includes("countdown_sequence")) {
    return 5;
  }

  if (skill.exerciseTypes.includes("number_sequence")) {
    return 4;
  }

  if (skill.exerciseTypes.includes("compare_groups")) {
    return 3;
  }

  if (skill.exerciseTypes.includes("count_objects_to_10")) {
    return 2;
  }

  return 1;
}

function getSubtractionDifficultyForSkill(skill: Skill): DifficultyLevel {
  if (skill.exerciseTypes.includes("subtraction_word_problem")) {
    return 5;
  }

  if (skill.exerciseTypes.includes("subtraction_missing_part")) {
    return 4;
  }

  if (skill.exerciseTypes.includes("subtraction_to_10")) {
    return 3;
  }

  if (skill.exerciseTypes.includes("subtraction_to_5")) {
    return 2;
  }

  return 1;
}
