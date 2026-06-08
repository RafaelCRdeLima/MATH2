import type { DifficultyLevel, ExerciseAnswer } from "../../../domain/models/exercise";
import type {
  CompareGroupsData,
  CountObjectsData,
  CountingExercise,
  CountingExerciseType,
  SequenceData
} from "./counting-exercise-types";

type RandomSource = () => number;

const objects = [
  { singular: "apple", plural: "apples", symbol: "apple" },
  { singular: "dog", plural: "dogs", symbol: "dog" },
  { singular: "cat", plural: "cats", symbol: "cat" },
  { singular: "star", plural: "stars", symbol: "star" }
];

const successFeedback = [
  "Excellent!",
  "You are getting very good at this!",
  "Let's go to the next challenge!"
];

const errorFeedback = [
  "Almost!",
  "Let's count together one more time.",
  "Look at the objects carefully."
];

export function generateCountingExercise(
  skillId: string,
  difficultyLevel: DifficultyLevel,
  random: RandomSource = Math.random
): CountingExercise {
  switch (difficultyLevel) {
    case 1:
      return generateCountObjects(skillId, difficultyLevel, 5, random);
    case 2:
      return generateCountObjectsTo10(skillId, difficultyLevel, random);
    case 3:
      return generateCompareGroups(skillId, difficultyLevel, random);
    case 4:
      return generateNumberSequence(skillId, difficultyLevel, random);
    case 5:
      return generateCountdownSequence(skillId, difficultyLevel, random);
  }
}

function generateCountObjects(
  skillId: string,
  difficulty: DifficultyLevel,
  maxCount: number,
  random: RandomSource
): CountingExercise {
  const object = pick(objects, random);
  const count = randomInt(1, maxCount, random);
  const data: CountObjectsData = { item: object.symbol, count };

  return createExercise({
    skillId,
    type: "count_objects",
    difficulty,
    statement: `How many ${object.plural} are there?`,
    internalData: data,
    correctAnswer: count,
    answerOptions: numberOptions(count, maxCount, random),
    random
  });
}

function generateCountObjectsTo10(
  skillId: string,
  difficulty: DifficultyLevel,
  random: RandomSource
): CountingExercise {
  const exercise = generateCountObjects(skillId, difficulty, 10, random);

  return {
    ...exercise,
    type: "count_objects_to_10"
  };
}

function generateCompareGroups(
  skillId: string,
  difficulty: DifficultyLevel,
  random: RandomSource
): CountingExercise {
  const leftCount = randomInt(1, 8, random);
  let rightCount = randomInt(1, 8, random);

  if (rightCount === leftCount) {
    rightCount = rightCount === 8 ? 7 : rightCount + 1;
  }

  const data: CompareGroupsData = {
    leftItem: "cat",
    rightItem: "dog",
    leftCount,
    rightCount
  };
  const correctAnswer = leftCount > rightCount ? "left" : "right";

  return createExercise({
    skillId,
    type: "compare_groups",
    difficulty,
    statement: "Which group has more animals?",
    internalData: data,
    correctAnswer,
    answerOptions: ["left", "right"],
    random
  });
}

function generateNumberSequence(
  skillId: string,
  difficulty: DifficultyLevel,
  random: RandomSource
): CountingExercise {
  const start = randomInt(1, 5, random);
  const missingIndex = randomInt(1, 3, random);
  const numbers = [start, start + 1, start + 2, start + 3, start + 4];
  const missingNumber = numbers[missingIndex];
  const sequence = numbers.map((value, index) => (index === missingIndex ? "_" : value));
  const data: SequenceData = { sequence, missingNumber };

  return createExercise({
    skillId,
    type: "number_sequence",
    difficulty,
    statement: `What number is missing? ${sequence.join(" ")}`,
    internalData: data,
    correctAnswer: missingNumber,
    answerOptions: numberOptions(missingNumber, start + 4, random),
    random
  });
}

function generateCountdownSequence(
  skillId: string,
  difficulty: DifficultyLevel,
  random: RandomSource
): CountingExercise {
  const start = randomInt(5, 10, random);
  const missingIndex = randomInt(1, 3, random);
  const numbers = [start, start - 1, start - 2, start - 3, start - 4];
  const missingNumber = numbers[missingIndex];
  const sequence = numbers.map((value, index) => (index === missingIndex ? "_" : value));
  const data: SequenceData = { sequence, missingNumber };

  return createExercise({
    skillId,
    type: "countdown_sequence",
    difficulty,
    statement: `What number is missing? ${sequence.join(" ")}`,
    internalData: data,
    correctAnswer: missingNumber,
    answerOptions: numberOptions(missingNumber, start, random),
    random
  });
}

function createExercise(input: {
  skillId: string;
  type: CountingExerciseType;
  difficulty: DifficultyLevel;
  statement: string;
  internalData: CountingExercise["internalData"];
  correctAnswer: ExerciseAnswer;
  answerOptions: ExerciseAnswer[];
  random: RandomSource;
}): CountingExercise {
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
  const options = new Set<number>([correctAnswer]);
  const upperBound = Math.max(3, maxValue);
  let attempts = 0;

  while (options.size < 3 && attempts < 20) {
    options.add(randomInt(1, upperBound, random));
    attempts += 1;
  }

  let fallback = 1;

  while (options.size < 3) {
    options.add(fallback);
    fallback = fallback >= upperBound ? 1 : fallback + 1;
  }

  return shuffle([...options], random);
}

function randomInt(min: number, max: number, random: RandomSource): number {
  return Math.floor(random() * (max - min + 1)) + min;
}

function pick<T>(items: T[], random: RandomSource = Math.random): T {
  return items[Math.floor(random() * items.length)];
}

function shuffle<T>(items: T[], random: RandomSource): T[] {
  return [...items].sort(() => random() - 0.5);
}
