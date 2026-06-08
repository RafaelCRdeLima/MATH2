import type { DifficultyLevel, ExerciseAnswer } from "../../../domain/models/exercise";
import type {
  AdditionExercise,
  AdditionExerciseType,
  AdditionGroupsData,
  AdditionSentenceData,
  AdditionWordProblemData,
  MissingAddendData
} from "./addition-exercise-types";

type RandomSource = () => number;

const successFeedback = [
  "Muito bem! Você juntou os grupos corretamente!",
  "Excelente soma!",
  "Você está ficando ótimo em adição!"
];

const errorFeedback = [
  "Quase! Vamos juntar os grupos de novo.",
  "Conte todos os objetos com calma.",
  "Tente pensar em quantos temos ao todo."
];

const objects = ["apples", "stars", "blocks", "flowers"];
const names = ["Lia", "Tom", "Bia", "Noa"];

export function generateAdditionExercise(
  skillId: string,
  difficultyLevel: DifficultyLevel,
  random: RandomSource = Math.random
): AdditionExercise {
  switch (difficultyLevel) {
    case 1:
      return generateJoinGroups(skillId, difficultyLevel, 5, random);
    case 2:
      return generateSumSentence(skillId, difficultyLevel, 5, random);
    case 3:
      return generateSumSentence(skillId, difficultyLevel, 10, random);
    case 4:
      return generateMissingAddend(skillId, difficultyLevel, random);
    case 5:
      return generateWordProblem(skillId, difficultyLevel, random);
  }
}

function generateJoinGroups(
  skillId: string,
  difficulty: DifficultyLevel,
  maxTotal: number,
  random: RandomSource
): AdditionExercise {
  const leftCount = randomInt(1, Math.max(2, maxTotal - 1), random);
  const rightCount = randomInt(1, Math.max(1, maxTotal - leftCount), random);
  const data: AdditionGroupsData = {
    leftItem: pick(objects, random),
    rightItem: pick(objects, random),
    leftCount,
    rightCount
  };
  const total = leftCount + rightCount;

  return createExercise({
    skillId,
    type: "addition_join_groups",
    difficulty,
    statement: `Junte os grupos: ${leftCount} + ${rightCount}. Quantos temos ao todo?`,
    internalData: data,
    correctAnswer: total,
    answerOptions: numberOptions(total, maxTotal, random),
    random
  });
}

function generateSumSentence(
  skillId: string,
  difficulty: DifficultyLevel,
  maxTotal: number,
  random: RandomSource
): AdditionExercise {
  const leftAddend = randomInt(0, maxTotal, random);
  const rightAddend = randomInt(0, maxTotal - leftAddend, random);
  const data: AdditionSentenceData = { leftAddend, rightAddend };
  const total = leftAddend + rightAddend;

  return createExercise({
    skillId,
    type: maxTotal <= 5 ? "addition_sum_to_5" : "addition_sum_to_10",
    difficulty,
    statement: `${leftAddend} + ${rightAddend} = ?`,
    internalData: data,
    correctAnswer: total,
    answerOptions: numberOptions(total, maxTotal, random),
    random
  });
}

function generateMissingAddend(
  skillId: string,
  difficulty: DifficultyLevel,
  random: RandomSource
): AdditionExercise {
  const leftAddend = randomInt(1, 5, random);
  const rightAddend = randomInt(1, 5, random);
  const total = leftAddend + rightAddend;
  const missingPosition = random() < 0.5 ? "left" : "right";
  const knownAddend = missingPosition === "left" ? rightAddend : leftAddend;
  const correctAnswer = missingPosition === "left" ? leftAddend : rightAddend;
  const data: MissingAddendData = { knownAddend, total, missingPosition };
  const statement =
    missingPosition === "left"
      ? `? + ${knownAddend} = ${total}`
      : `${knownAddend} + ? = ${total}`;

  return createExercise({
    skillId,
    type: "addition_missing_addend",
    difficulty,
    statement,
    internalData: data,
    correctAnswer,
    answerOptions: numberOptions(correctAnswer, 10, random),
    random
  });
}

function generateWordProblem(
  skillId: string,
  difficulty: DifficultyLevel,
  random: RandomSource
): AdditionExercise {
  const firstAmount = randomInt(1, 5, random);
  const secondAmount = randomInt(1, 5, random);
  const characterName = pick(names, random);
  const objectName = pick(objects, random);
  const data: AdditionWordProblemData = {
    characterName,
    objectName,
    firstAmount,
    secondAmount
  };
  const total = firstAmount + secondAmount;

  return createExercise({
    skillId,
    type: "addition_word_problem",
    difficulty,
    statement: `${characterName} has ${firstAmount} ${objectName} and gets ${secondAmount} more. How many now?`,
    internalData: data,
    correctAnswer: total,
    answerOptions: numberOptions(total, 10, random),
    random
  });
}

function createExercise(input: {
  skillId: string;
  type: AdditionExerciseType;
  difficulty: DifficultyLevel;
  statement: string;
  internalData: AdditionExercise["internalData"];
  correctAnswer: ExerciseAnswer;
  answerOptions: ExerciseAnswer[];
  random: RandomSource;
}): AdditionExercise {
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
