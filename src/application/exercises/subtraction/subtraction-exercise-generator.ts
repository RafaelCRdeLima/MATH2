import type { DifficultyLevel, ExerciseAnswer } from "../../../domain/models/exercise";
import type {
  MissingSubtractionPartData,
  RemoveObjectsData,
  SubtractionExercise,
  SubtractionExerciseType,
  SubtractionSentenceData,
  SubtractionWordProblemData
} from "./subtraction-exercise-types";

type RandomSource = () => number;

const successFeedback = [
  "Muito bem! Você retirou a quantidade certa!",
  "Excelente subtração!",
  "Você descobriu quantos sobraram!"
];

const errorFeedback = [
  "Quase! Vamos ver quantos ficaram.",
  "Tente retirar com calma e contar o que sobrou.",
  "Observe o grupo inicial e depois o que saiu."
];

const objects = ["apples", "stars", "blocks", "flowers"];
const names = ["Lia", "Tom", "Bia", "Noa"];

export function generateSubtractionExercise(
  skillId: string,
  difficultyLevel: DifficultyLevel,
  random: RandomSource = Math.random
): SubtractionExercise {
  switch (difficultyLevel) {
    case 1:
      return generateRemoveObjects(skillId, difficultyLevel, 5, random);
    case 2:
      return generateSubtractionSentence(skillId, difficultyLevel, 5, random);
    case 3:
      return generateSubtractionSentence(skillId, difficultyLevel, 10, random);
    case 4:
      return generateMissingPart(skillId, difficultyLevel, random);
    case 5:
      return generateWordProblem(skillId, difficultyLevel, random);
  }
}

function generateRemoveObjects(
  skillId: string,
  difficulty: DifficultyLevel,
  maxStart: number,
  random: RandomSource
): SubtractionExercise {
  const startCount = randomInt(2, maxStart, random);
  const removedCount = randomInt(1, startCount, random);
  const data: RemoveObjectsData = {
    item: pick(objects, random),
    startCount,
    removedCount
  };
  const remaining = startCount - removedCount;

  return createExercise({
    skillId,
    type: "subtraction_remove_objects",
    difficulty,
    statement: `Comece com ${startCount}. Retire ${removedCount}. Quantos sobraram?`,
    internalData: data,
    correctAnswer: remaining,
    answerOptions: numberOptions(remaining, maxStart, random),
    random
  });
}

function generateSubtractionSentence(
  skillId: string,
  difficulty: DifficultyLevel,
  maxStart: number,
  random: RandomSource
): SubtractionExercise {
  const minuend = randomInt(1, maxStart, random);
  const subtrahend = randomInt(0, minuend, random);
  const data: SubtractionSentenceData = { minuend, subtrahend };
  const result = minuend - subtrahend;

  return createExercise({
    skillId,
    type: maxStart <= 5 ? "subtraction_to_5" : "subtraction_to_10",
    difficulty,
    statement: `${minuend} - ${subtrahend} = ?`,
    internalData: data,
    correctAnswer: result,
    answerOptions: numberOptions(result, maxStart, random),
    random
  });
}

function generateMissingPart(
  skillId: string,
  difficulty: DifficultyLevel,
  random: RandomSource
): SubtractionExercise {
  const minuend = randomInt(3, 10, random);
  const subtrahend = randomInt(1, minuend, random);
  const result = minuend - subtrahend;
  const data: MissingSubtractionPartData = {
    minuend,
    result,
    missingPart: "subtrahend"
  };

  return createExercise({
    skillId,
    type: "subtraction_missing_part",
    difficulty,
    statement: `${minuend} - ? = ${result}`,
    internalData: data,
    correctAnswer: subtrahend,
    answerOptions: numberOptions(subtrahend, 10, random),
    random
  });
}

function generateWordProblem(
  skillId: string,
  difficulty: DifficultyLevel,
  random: RandomSource
): SubtractionExercise {
  const startAmount = randomInt(3, 10, random);
  const removedAmount = randomInt(1, startAmount, random);
  const characterName = pick(names, random);
  const objectName = pick(objects, random);
  const data: SubtractionWordProblemData = {
    characterName,
    objectName,
    startAmount,
    removedAmount
  };
  const remaining = startAmount - removedAmount;

  return createExercise({
    skillId,
    type: "subtraction_word_problem",
    difficulty,
    statement: `${characterName} had ${startAmount} ${objectName} and used ${removedAmount}. How many are left?`,
    internalData: data,
    correctAnswer: remaining,
    answerOptions: numberOptions(remaining, 10, random),
    random
  });
}

function createExercise(input: {
  skillId: string;
  type: SubtractionExerciseType;
  difficulty: DifficultyLevel;
  statement: string;
  internalData: SubtractionExercise["internalData"];
  correctAnswer: ExerciseAnswer;
  answerOptions: ExerciseAnswer[];
  random: RandomSource;
}): SubtractionExercise {
  return {
    id: `${input.skillId}-${input.type}-${Math.floor(input.random() * 100000)}`,
    type: input.type,
    skillId: input.skillId,
    difficulty: input.difficulty,
    statement: input.statement,
    internalData: input.internalData,
    correctAnswer: input.correctAnswer,
    answerOptions: input.answerOptions,
    successFeedback: pick(successFeedback, input.random),
    errorFeedback: pick(errorFeedback, input.random)
  };
}

function numberOptions(
  correctAnswer: number,
  maxValue: number,
  random: RandomSource
): number[] {
  const upperBound = Math.max(3, maxValue);
  const options = new Set<number>([correctAnswer]);
  let attempts = 0;

  while (options.size < 3 && attempts < 20) {
    options.add(randomInt(0, upperBound, random));
    attempts += 1;
  }

  let fallback = 0;

  while (options.size < 3) {
    options.add(fallback);
    fallback = fallback >= upperBound ? 0 : fallback + 1;
  }

  return shuffle([...options], random);
}

function randomInt(min: number, max: number, random: RandomSource): number {
  return Math.floor(random() * (max - min + 1)) + min;
}

function pick<T>(items: T[], random: RandomSource): T {
  return items[Math.floor(random() * items.length)];
}

function shuffle<T>(items: T[], random: RandomSource): T[] {
  return [...items].sort(() => random() - 0.5);
}
