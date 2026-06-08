import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { generateCountingExercise } from "../src/application/exercises/counting/counting-exercise-generator";
import { generateAdditionExercise } from "../src/application/exercises/addition/addition-exercise-generator";
import { generateSubtractionExercise } from "../src/application/exercises/subtraction/subtraction-exercise-generator";
import { validateAnswer } from "../src/application/exercises/answer-validation";
import { HeartsSystem } from "../src/application/rewards/hearts-system";
import { StarSystem } from "../src/application/rewards/star-system";
import { ProgressTracker } from "../src/application/progress/progress-tracker";
import { createIslandMap } from "../src/application/map/island-map";
import { sampleLearningPaths } from "../src/domain/fixtures/learning-paths";
import { createEmptyStudentProgress, updateSkillMastery } from "../src/progress/student-progress-service";
import { canUnlockSkill, findSkill } from "../src/pedagogy/learning-path-service";
import { AssetManager } from "../src/assets/asset-manager";
import { visualTheme } from "../src/theme/theme-config";
import { createExerciseSessionViewModel } from "../src/presentation/view-models/exercise/exercise-session-view-model";
import { createExerciseTestScreenModel } from "../src/ui/screens/exercise-test-screen";
import { LearningSessionEngine } from "../src/application/learning-session/learning-session-engine";
import { createLearningSessionViewModel } from "../src/presentation/view-models/session/learning-session-view-model";
import { createLearningSessionTestScreenModel } from "../src/ui/screens/learning-session-test-screen";
import { InMemoryStorageProvider } from "../src/persistence/in-memory-storage-provider";
import { FileStorageProvider } from "../src/persistence/file-storage-provider";
import { ProfileProgressService } from "../src/application/profile/profile-progress-service";
import { AppFlowController } from "../src/application/app-flow/app-flow-controller";
import { createProfileSelectionViewModel } from "../src/presentation/view-models/app-flow/profile-selection-view-model";
import { createMascotSelectionViewModel } from "../src/presentation/view-models/app-flow/mascot-selection-view-model";
import { createTrailMapViewModel } from "../src/presentation/view-models/app-flow/trail-map-view-model";
import { createAppShellViewModel } from "../src/presentation/view-models/app-flow/app-shell-view-model";
import { createProfileSelectionScreenModel } from "../src/ui/screens/app-flow/profile-selection-screen";
import { createMascotSelectionScreenModel } from "../src/ui/screens/app-flow/mascot-selection-screen";
import { createTrailMapScreenModel } from "../src/ui/screens/app-flow/trail-map-screen";
import { createAppShellTestScreenModel } from "../src/ui/screens/app-flow/app-shell-test-screen";
import { createMobileViewModels } from "../src/mobile/adapters/create-mobile-view-models";
import { createExpoAssetManager } from "../src/mobile/adapters/expo-asset-resolver";
import type { AssetConfig } from "../src/assets/asset-config";

const fixedRandom = () => 0.42;

function testCountingExerciseGeneration() {
  const exercise = generateCountingExercise("counting-objects-to-10", 1, fixedRandom);

  assert.equal(exercise.type, "count_objects");
  assert.equal(exercise.skillId, "counting-objects-to-10");
  assert.equal(exercise.difficulty, 1);
  assert.equal(typeof exercise.statement, "string");
  assert.ok(exercise.answerOptions.includes(exercise.correctAnswer));
}

function testDifficultyMapping() {
  assert.equal(generateCountingExercise("skill", 2, fixedRandom).type, "count_objects_to_10");
  assert.equal(generateCountingExercise("skill", 3, fixedRandom).type, "compare_groups");
  assert.equal(generateCountingExercise("skill", 4, fixedRandom).type, "number_sequence");
  assert.equal(generateCountingExercise("skill", 5, fixedRandom).type, "countdown_sequence");
}

function testAdditionExerciseGeneration() {
  const exercise = generateAdditionExercise("addition-join-groups", 1, fixedRandom);

  assert.equal(exercise.type, "addition_join_groups");
  assert.equal(exercise.skillId, "addition-join-groups");
  assert.equal(exercise.difficulty, 1);
  assert.equal(typeof exercise.statement, "string");
  assert.ok(exercise.answerOptions.includes(exercise.correctAnswer));
}

function testAdditionDifficultyMapping() {
  assert.equal(generateAdditionExercise("skill", 1, fixedRandom).type, "addition_join_groups");
  assert.equal(generateAdditionExercise("skill", 2, fixedRandom).type, "addition_sum_to_5");
  assert.equal(generateAdditionExercise("skill", 3, fixedRandom).type, "addition_sum_to_10");
  assert.equal(generateAdditionExercise("skill", 4, fixedRandom).type, "addition_missing_addend");
  assert.equal(generateAdditionExercise("skill", 5, fixedRandom).type, "addition_word_problem");
}

function testAdditionValidationAndOptions() {
  const exercise = generateAdditionExercise("addition-sums-to-5", 2, fixedRandom);
  const correct = validateAnswer(exercise, exercise.correctAnswer);
  const incorrect = validateAnswer(exercise, "__wrong__");

  assert.equal(correct.isCorrect, true);
  assert.equal(correct.feedback.length > 0, true);
  assert.equal(incorrect.isCorrect, false);
  assert.equal(exercise.answerOptions.length, 3);
  assert.equal(new Set(exercise.answerOptions).size, 3);
}

function testSubtractionExerciseGeneration() {
  const exercise = generateSubtractionExercise("subtraction-remove-objects", 1, fixedRandom);

  assert.equal(exercise.type, "subtraction_remove_objects");
  assert.equal(exercise.skillId, "subtraction-remove-objects");
  assert.equal(exercise.difficulty, 1);
  assert.equal(typeof exercise.statement, "string");
  assert.ok(exercise.answerOptions.includes(exercise.correctAnswer));
}

function testSubtractionDifficultyMapping() {
  assert.equal(generateSubtractionExercise("skill", 1, fixedRandom).type, "subtraction_remove_objects");
  assert.equal(generateSubtractionExercise("skill", 2, fixedRandom).type, "subtraction_to_5");
  assert.equal(generateSubtractionExercise("skill", 3, fixedRandom).type, "subtraction_to_10");
  assert.equal(generateSubtractionExercise("skill", 4, fixedRandom).type, "subtraction_missing_part");
  assert.equal(generateSubtractionExercise("skill", 5, fixedRandom).type, "subtraction_word_problem");
}

function testSubtractionValidationAndOptions() {
  const exercise = generateSubtractionExercise("subtraction-to-5", 2, fixedRandom);
  const correct = validateAnswer(exercise, exercise.correctAnswer);
  const incorrect = validateAnswer(exercise, "__wrong__");

  assert.equal(correct.isCorrect, true);
  assert.equal(correct.feedback.length > 0, true);
  assert.equal(incorrect.isCorrect, false);
  assert.equal(exercise.answerOptions.length, 3);
  assert.equal(new Set(exercise.answerOptions).size, 3);
}

function testValidation() {
  const exercise = generateCountingExercise("skill", 1, fixedRandom);
  const correct = validateAnswer(exercise, exercise.correctAnswer);
  const incorrect = validateAnswer(exercise, "__wrong__");

  assert.equal(correct.isCorrect, true);
  assert.equal(correct.suggestedMasteryLevel, "PRACTICING");
  assert.equal(incorrect.isCorrect, false);
  assert.equal(incorrect.suggestedMasteryLevel, "STARTED");
}

function testHearts() {
  const system = new HeartsSystem();
  const initial = system.createInitialState();
  const afterOneMistake = system.loseHeart(initial);
  const depleted = system.loseHeart(system.loseHeart(afterOneMistake));

  assert.equal(afterOneMistake.remainingHearts, 2);
  assert.equal(depleted.remainingHearts, 0);
  assert.equal(depleted.isDepleted, true);
}

function testStars() {
  const system = new StarSystem();
  const initial = system.createInitialState();
  const perfect = system.awardForExercise(initial, 0);
  const withMistakes = system.awardForExercise(perfect, 2);

  assert.equal(perfect.currentExerciseStars, 3);
  assert.equal(withMistakes.currentExerciseStars, 1);
  assert.equal(withMistakes.totalStars, 4);
}

function testIslandUnlock() {
  let progress = createEmptyStudentProgress("student-1");
  const secondCountingSkill = findSkill(sampleLearningPaths, "counting-sequence-to-20");

  assert.ok(secondCountingSkill);
  assert.equal(canUnlockSkill(secondCountingSkill, progress), false);

  progress = updateSkillMastery(progress, "counting-objects-to-10", "CONFIDENT");
  assert.equal(canUnlockSkill(secondCountingSkill, progress), true);

  const map = createIslandMap(sampleLearningPaths, progress);
  const countingIsland = map[0].islands.find((island) => island.skillId === "counting-sequence-to-20");

  assert.equal(countingIsland?.isUnlocked, true);
}

function testAdditionTrailLockedUntilCountingMastered() {
  const progress = createEmptyStudentProgress("student-addition-lock");
  const map = createIslandMap(sampleLearningPaths, progress);
  const addition = map.find((archipelago) => archipelago.pathId === "addition");

  assert.equal(addition?.isUnlocked, false);
  assert.equal(addition?.islands[0].isUnlocked, false);
}

function testAdditionTrailUnlocksAfterCountingMastered() {
  let progress = createEmptyStudentProgress("student-addition-unlock");
  progress = updateSkillMastery(progress, "counting-objects-to-10", "MASTERED");
  const map = createIslandMap(sampleLearningPaths, progress);
  const addition = map.find((archipelago) => archipelago.pathId === "addition");

  assert.equal(addition?.isUnlocked, true);
  assert.equal(addition?.islands[0].isUnlocked, true);
}

function testSubtractionTrailLockedUntilCountingAndAdditionMastered() {
  let progress = createEmptyStudentProgress("student-subtraction-lock");
  progress = updateSkillMastery(progress, "counting-objects-to-10", "MASTERED");
  const map = createIslandMap(sampleLearningPaths, progress);
  const subtraction = map.find((archipelago) => archipelago.pathId === "subtraction");

  assert.equal(subtraction?.isUnlocked, false);
  assert.equal(subtraction?.islands[0].isUnlocked, false);
}

function testSubtractionTrailUnlocksAfterCountingAndAdditionMastered() {
  let progress = createEmptyStudentProgress("student-subtraction-unlock");
  progress = updateSkillMastery(progress, "counting-objects-to-10", "MASTERED");
  progress = updateSkillMastery(progress, "addition-sums-to-5", "MASTERED");
  const map = createIslandMap(sampleLearningPaths, progress);
  const subtraction = map.find((archipelago) => archipelago.pathId === "subtraction");

  assert.equal(subtraction?.isUnlocked, true);
  assert.equal(subtraction?.islands[0].isUnlocked, true);
}

function testProgressionAndMastery() {
  const tracker = new ProgressTracker();
  const confident = tracker.suggestMasteryAfterValidation("PRACTICING", true, 3);
  const mastered = tracker.suggestMasteryAfterValidation("CONFIDENT", true, 5);
  const afterMistake = tracker.suggestMasteryAfterValidation("UNKNOWN", false, 0);

  assert.equal(confident, "CONFIDENT");
  assert.equal(mastered, "MASTERED");
  assert.equal(afterMistake, "STARTED");
}

function testAssetManager() {
  const manager = new AssetManager();
  const mascotAsset = manager.getMascotAsset("capybara", "happy");
  const heartAsset = manager.getIconAsset("heartFull");

  assert.equal(mascotAsset.key, "mascots.capybara.happy");
  assert.equal(mascotAsset.type, "svg");
  assert.equal(mascotAsset.isAvailable, true);
  assert.equal(heartAsset.category, "icon");
}

function testMissingAssetFallback() {
  const missingConfig: AssetConfig = {
    mascots: {
      capybara: {
        idle: {
          path: "assets/missing/capybara.png",
          type: "png",
          fallbackText: "Missing capybara",
          fallbackEmoji: "C",
          isAvailable: false
        },
        happy: {
          path: "assets/missing/capybara_happy.png",
          type: "png",
          fallbackText: "Happy missing capybara",
          fallbackEmoji: "C",
          isAvailable: false
        },
        sad: {
          path: "assets/missing/capybara_sad.png",
          type: "png",
          fallbackText: "Sad missing capybara",
          fallbackEmoji: "C",
          isAvailable: false
        },
        jump: {
          path: "assets/missing/capybara_jump.png",
          type: "png",
          fallbackText: "Jump missing capybara",
          fallbackEmoji: "C",
          isAvailable: false
        },
        thinking: {
          path: "assets/missing/capybara_thinking.png",
          type: "png",
          fallbackText: "Thinking missing capybara",
          fallbackEmoji: "C",
          isAvailable: false
        }
      },
      cat: createMissingMascot("cat"),
      dog: createMissingMascot("dog"),
      dinosaur: createMissingMascot("dinosaur"),
      robot: createMissingMascot("robot")
    },
    islands: {
      counting: {
        path: "assets/missing/island.png",
        type: "png",
        fallbackText: "Missing island",
        fallbackEmoji: "?",
        isAvailable: false
      },
      addition: {
        path: "assets/missing/addition.png",
        type: "png",
        fallbackText: "Missing addition island",
        fallbackEmoji: "+",
        isAvailable: false
      },
      subtraction: {
        path: "assets/missing/subtraction.png",
        type: "png",
        fallbackText: "Missing subtraction island",
        fallbackEmoji: "-",
        isAvailable: false
      },
      completed: {
        path: "assets/missing/completed.png",
        type: "png",
        fallbackText: "Missing completed island",
        fallbackEmoji: "✓",
        isAvailable: false
      }
    },
    backgrounds: {
      ocean: {
        path: "assets/missing/ocean.png",
        type: "png",
        fallbackText: "Missing ocean",
        fallbackEmoji: "~",
        isAvailable: false
      },
      forest: {
        path: "assets/missing/forest.png",
        type: "png",
        fallbackText: "Missing forest",
        fallbackEmoji: "F",
        isAvailable: false
      }
    },
    icons: {
      heartFull: {
        path: "assets/missing/heart.png",
        type: "png",
        fallbackText: "Missing heart",
        fallbackEmoji: "♥",
        isAvailable: false
      },
      heartEmpty: {
        path: "assets/missing/heart_empty.png",
        type: "png",
        fallbackText: "Missing empty heart",
        fallbackEmoji: "♡",
        isAvailable: false
      },
      starFull: {
        path: "assets/missing/star.png",
        type: "png",
        fallbackText: "Missing star",
        fallbackEmoji: "★",
        isAvailable: false
      },
      islandLocked: {
        path: "assets/missing/locked.png",
        type: "png",
        fallbackText: "Missing locked island",
        fallbackEmoji: "L",
        isAvailable: false
      },
      islandUnlocked: {
        path: "assets/missing/unlocked.png",
        type: "png",
        fallbackText: "Missing unlocked island",
        fallbackEmoji: "U",
        isAvailable: false
      },
      islandCompleted: {
        path: "assets/missing/completed_icon.png",
        type: "png",
        fallbackText: "Missing completed island",
        fallbackEmoji: "✓",
        isAvailable: false
      },
      next: {
        path: "assets/missing/next.png",
        type: "png",
        fallbackText: "Missing next",
        fallbackEmoji: ">",
        isAvailable: false
      }
    }
  };
  const warn = console.warn;
  console.warn = () => undefined;
  const manager = new AssetManager(missingConfig);
  const missingHeart = manager.getIconAsset("heartFull");
  console.warn = warn;

  assert.equal(missingHeart.isAvailable, false);
  assert.equal(missingHeart.fallbackEmoji, "♥");
  assert.equal(missingHeart.source, undefined);
}

function testSemanticExpoAssetResolution() {
  const manager = createExpoAssetManager({
    "icons.heartFull": 42
  });
  const heartAsset = manager.getIconAsset("heartFull");
  const mascotAsset = manager.getMascotAsset("capybara", "thinking");

  assert.equal(heartAsset.key, "icons.heartFull");
  assert.equal(heartAsset.source, 42);
  assert.equal(mascotAsset.key, "mascots.capybara.thinking");
}

function testMobileUiDoesNotUseFixedAssetPaths() {
  const filesToCheck = [
    "src/mobile/components/MascotImage.tsx",
    "src/mobile/components/IslandNode.tsx",
    "src/mobile/components/HeartsDisplay.tsx",
    "src/mobile/components/StarsDisplay.tsx",
    "src/mobile/screens/LearningSessionScreen.tsx",
    "src/mobile/screens/TrailMapScreen.tsx"
  ];

  for (const file of filesToCheck) {
    const source = readFileSync(join(process.cwd(), file), "utf8");

    assert.equal(/["'`]assets\//.test(source), false, `${file} should use semantic assets`);
  }
}

function testUiUsesAssetManager() {
  const manager = new AssetManager();
  const exercise = generateCountingExercise("skill", 1, fixedRandom);
  const viewModel = createExerciseSessionViewModel({
    exercise,
    hearts: new HeartsSystem().createInitialState(),
    stars: new StarSystem().createInitialState(),
    mascot: { id: "capybara", name: "Capybara" },
    progressRatio: 0.25,
    theme: visualTheme,
    canGoNext: false
  });
  const screen = createExerciseTestScreenModel(viewModel, manager);

  assert.equal(screen.mascot.asset.category, "mascot");
  assert.equal(screen.hearts.fullHeartAsset.key, "icons.heartFull");
  assert.equal(screen.stars.starAsset.key, "icons.starFull");
  assert.equal(screen.background.key, "backgrounds.ocean");
}

function createMissingMascot(label: string) {
  return {
    idle: {
      path: `assets/missing/${label}_idle.png`,
      type: "png" as const,
      fallbackText: label,
      fallbackEmoji: label[0].toUpperCase(),
      isAvailable: false
    },
    happy: {
      path: `assets/missing/${label}_happy.png`,
      type: "png" as const,
      fallbackText: `${label} happy`,
      fallbackEmoji: label[0].toUpperCase(),
      isAvailable: false
    },
    sad: {
      path: `assets/missing/${label}_sad.png`,
      type: "png" as const,
      fallbackText: `${label} sad`,
      fallbackEmoji: label[0].toUpperCase(),
      isAvailable: false
    },
    jump: {
      path: `assets/missing/${label}_jump.png`,
      type: "png" as const,
      fallbackText: `${label} jump`,
      fallbackEmoji: label[0].toUpperCase(),
      isAvailable: false
    },
    thinking: {
      path: `assets/missing/${label}_thinking.png`,
      type: "png" as const,
      fallbackText: `${label} thinking`,
      fallbackEmoji: label[0].toUpperCase(),
      isAvailable: false
    }
  };
}

function testLearningSessionStart() {
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: createEmptyStudentProgress("student-1"),
    random: fixedRandom
  });
  const state = engine.startSession("counting", "counting-objects-to-10");

  assert.equal(state.status, "IN_PROGRESS");
  assert.equal(state.trailId, "counting");
  assert.equal(state.skillId, "counting-objects-to-10");
  assert.ok(engine.getCurrentExercise());
  assert.equal(state.hearts.remainingHearts, 3);
}

function testLearningSessionCorrectAnswerAwardsStars() {
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: createEmptyStudentProgress("student-1"),
    random: fixedRandom
  });
  engine.startSession("counting", "counting-objects-to-10");
  const exercise = engine.getCurrentExercise();

  assert.ok(exercise);

  const state = engine.submitAnswer(exercise.correctAnswer);

  assert.equal(state.correctAnswers, 1);
  assert.equal(state.wrongAnswers, 0);
  assert.equal(state.stars.totalStars, 3);
  assert.equal(state.hearts.remainingHearts, 3);
}

function testLearningSessionWrongAnswerLosesHeart() {
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: createEmptyStudentProgress("student-1"),
    random: fixedRandom
  });
  engine.startSession("counting", "counting-objects-to-10");
  const state = engine.submitAnswer("__wrong__");

  assert.equal(state.correctAnswers, 0);
  assert.equal(state.wrongAnswers, 1);
  assert.equal(state.hearts.remainingHearts, 2);
  assert.equal(state.status, "IN_PROGRESS");
}

function testLearningSessionCompletesIsland() {
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: createEmptyStudentProgress("student-1"),
    random: fixedRandom
  });
  engine.startSession("counting", "counting-objects-to-10");

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const exercise = engine.getCurrentExercise();
    assert.ok(exercise);
    engine.submitAnswer(exercise.correctAnswer);
  }

  const state = engine.getSessionState();

  assert.equal(state.status, "COMPLETED");
  assert.equal(state.correctAnswers, 5);
  assert.equal(state.canGoNext, true);
  assert.equal(state.studentProgress.skillProgress["counting-objects-to-10"].masteryLevel, "MASTERED");
}

function testLearningSessionFailedButEncouraged() {
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: createEmptyStudentProgress("student-1"),
    random: fixedRandom
  });
  engine.startSession("counting", "counting-objects-to-10");

  engine.submitAnswer("__wrong__");
  engine.submitAnswer("__wrong__");
  const state = engine.submitAnswer("__wrong__");

  assert.equal(state.status, "FAILED_BUT_ENCOURAGED");
  assert.equal(state.hearts.remainingHearts, 0);
  assert.equal(state.canTryAgain, true);
  assert.ok(state.encouragementMessage);
}

function testLearningSessionUnlocksNextIsland() {
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: createEmptyStudentProgress("student-1"),
    random: fixedRandom
  });
  engine.startSession("counting", "counting-objects-to-10");

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const exercise = engine.getCurrentExercise();
    assert.ok(exercise);
    engine.submitAnswer(exercise.correctAnswer);
  }

  assert.equal(engine.canMoveToNextIsland(), true);

  const state = engine.getSessionState();
  const countingMap = state.islandMap.find((archipelago) => archipelago.pathId === "counting");
  const nextIsland = countingMap?.islands.find((island) => island.skillId === "counting-sequence-to-20");

  assert.equal(nextIsland?.isUnlocked, true);
}

function testLearningSessionUiConsumesState() {
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: createEmptyStudentProgress("student-1"),
    random: fixedRandom
  });
  const sessionState = engine.startSession("counting", "counting-objects-to-10");
  const viewModel = createLearningSessionViewModel({
    state: sessionState,
    mascotId: "capybara",
    theme: visualTheme
  });
  const screen = createLearningSessionTestScreenModel(viewModel, new AssetManager(), {
    onSelectAnswer: () => undefined,
    onNext: () => undefined,
    onTryAgain: () => undefined
  });

  assert.equal(screen.status, "IN_PROGRESS");
  assert.equal(screen.mascot.asset.category, "mascot");
  assert.equal(screen.currentIsland.title, "Count objects to 10");
  assert.equal(screen.exercise.answerOptions.length, 3);
}

async function testCreateProfile() {
  const service = new ProfileProgressService(new InMemoryStorageProvider());
  const profile = await service.createProfile({
    studentId: "student-profile-1",
    displayName: "Heitor",
    selectedMascot: "robot"
  });

  assert.equal(profile.studentId, "student-profile-1");
  assert.equal(profile.displayName, "Heitor");
  assert.equal(profile.selectedMascot, "robot");
  assert.deepEqual(profile.unlockedTrails, ["counting"]);
  assert.deepEqual(profile.unlockedSkills, ["counting-objects-to-10"]);
}

async function testSaveLoadExistsAndClearProfile() {
  const storage = new InMemoryStorageProvider();
  const service = new ProfileProgressService(storage);
  const profile = await service.createProfile({
    studentId: "student-profile-2",
    displayName: "Ana"
  });

  assert.equal(await service.profileExists(profile.studentId), true);

  const loadedProfile = await service.loadProfile(profile.studentId);

  assert.equal(loadedProfile?.displayName, "Ana");

  await service.clearProfile(profile.studentId);

  assert.equal(await service.profileExists(profile.studentId), false);
  assert.equal(await service.loadProfile(profile.studentId), undefined);
}

async function testSaveProgressAfterCompletedSession() {
  const service = new ProfileProgressService(new InMemoryStorageProvider());
  const profile = await service.createProfile({
    studentId: "student-profile-3",
    displayName: "Lia"
  });
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: service.createStudentProgressFromProfile(profile),
    random: fixedRandom
  });

  engine.startSession("counting", "counting-objects-to-10");

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const exercise = engine.getCurrentExercise();
    assert.ok(exercise);
    engine.submitAnswer(exercise.correctAnswer);
  }

  const savedProfile = await service.saveProgressAfterSession(profile, engine.getSessionState());

  assert.equal(savedProfile.totalStars, 15);
  assert.equal(savedProfile.skillMastery["counting-objects-to-10"], "MASTERED");
  assert.ok(savedProfile.completedIslands.includes("counting-island-1"));
  assert.ok(savedProfile.unlockedSkills.includes("counting-sequence-to-20"));
  assert.equal(savedProfile.lastPlayedTrailId, "counting");
  assert.equal(savedProfile.lastPlayedSkillId, "counting-objects-to-10");
}

async function testFileStorageKeepsProgressAfterReload() {
  const storage = new FileStorageProvider("/tmp/heitor-math-kids-profile-tests");
  const service = new ProfileProgressService(storage);
  await service.clearProfile("student-profile-file");

  const profile = await service.createProfile({
    studentId: "student-profile-file",
    displayName: "Bia"
  });
  const updatedProfile = {
    ...profile,
    totalStars: 9,
    skillMastery: {
      "counting-objects-to-10": "MASTERED" as const
    },
    completedIslands: ["counting-island-1"]
  };

  await service.saveProfile(updatedProfile);

  const reloadedService = new ProfileProgressService(storage);
  const reloadedProfile = await reloadedService.loadProfile("student-profile-file");

  assert.equal(reloadedProfile?.totalStars, 9);
  assert.equal(reloadedProfile?.skillMastery["counting-objects-to-10"], "MASTERED");
  assert.deepEqual(reloadedProfile?.completedIslands, ["counting-island-1"]);

  await reloadedService.clearProfile("student-profile-file");
}

async function testMascotChangeDoesNotAffectProgress() {
  const service = new ProfileProgressService(new InMemoryStorageProvider());
  const profile = await service.createProfile({
    studentId: "student-profile-4",
    displayName: "Noa"
  });
  const progressedProfile = {
    ...profile,
    totalStars: 12,
    skillMastery: {
      "counting-objects-to-10": "MASTERED" as const
    },
    completedIslands: ["counting-island-1"]
  };
  const updatedProfile = await service.updateSelectedMascot(progressedProfile, "dinosaur");

  assert.equal(updatedProfile.selectedMascot, "dinosaur");
  assert.equal(updatedProfile.totalStars, 12);
  assert.equal(updatedProfile.skillMastery["counting-objects-to-10"], "MASTERED");
  assert.deepEqual(updatedProfile.completedIslands, ["counting-island-1"]);
}

async function testAppFlowStartsWithoutProfile() {
  const controller = createTestAppFlowController();
  const state = await controller.initializeApp();

  assert.equal(state.status, "NO_PROFILE");
  assert.equal(state.profiles.length, 0);

  const viewModel = createProfileSelectionViewModel(state);
  const screen = createProfileSelectionScreenModel(viewModel, {
    onCreateProfile: () => undefined,
    onSelectProfile: () => undefined
  });

  assert.equal(screen.createProfile.isEnabled, true);
}

async function testAppFlowCreateProfile() {
  const controller = createTestAppFlowController();
  await controller.initializeApp();

  const state = await controller.createProfile("Heitor");

  assert.equal(state.status, "MASCOT_SELECTION");
  assert.equal(state.currentProfile?.displayName, "Heitor");
  assert.equal(state.currentProfile?.studentId, "student-flow-1");
}

async function testAppFlowSelectProfile() {
  const storage = new InMemoryStorageProvider();
  const service = new ProfileProgressService(storage);
  const controller = new AppFlowController({
    paths: sampleLearningPaths,
    profileProgressService: service,
    random: fixedRandom,
    generateStudentId: () => "student-flow-2"
  });

  await service.createProfile({
    studentId: "existing-student",
    displayName: "Ana"
  });

  const initialState = await controller.initializeApp();
  assert.equal(initialState.status, "PROFILE_SELECTION");

  const selectedState = await controller.selectProfile("existing-student");

  assert.equal(selectedState.status, "TRAIL_MAP");
  assert.equal(selectedState.currentProfile?.studentId, "existing-student");
}

async function testAppFlowSelectMascotAndPersist() {
  const storage = new InMemoryStorageProvider();
  const service = new ProfileProgressService(storage);
  const controller = new AppFlowController({
    paths: sampleLearningPaths,
    profileProgressService: service,
    random: fixedRandom,
    generateStudentId: () => "student-flow-3"
  });

  await controller.initializeApp();
  await controller.createProfile("Lia");
  const state = await controller.selectMascot("robot");

  assert.equal(state.status, "TRAIL_MAP");
  assert.equal(state.currentProfile?.selectedMascot, "robot");

  const persistedProfile = await service.loadProfile("student-flow-3");
  assert.equal(persistedProfile?.selectedMascot, "robot");
}

async function testAppFlowMascotViewModelUsesAssets() {
  const controller = createTestAppFlowController();
  await controller.initializeApp();
  const state = await controller.createProfile("Bia");
  const viewModel = createMascotSelectionViewModel(state, new AssetManager());
  const screen = createMascotSelectionScreenModel(viewModel, {
    onSelectMascot: () => undefined
  });

  assert.ok(screen.mascots.length >= 5);
  assert.equal(screen.mascots[0].idleAsset.category, "mascot");
}

async function testAppFlowOpenTrailMap() {
  const controller = createTestAppFlowController();
  await controller.initializeApp();
  await controller.createProfile("Noa");
  await controller.selectMascot("capybara");
  const state = controller.openTrailMap("counting");

  assert.equal(state.status, "TRAIL_MAP");
  assert.equal(state.selectedTrailId, "counting");

  const viewModel = createTrailMapViewModel(state);
  const screen = createTrailMapScreenModel(viewModel, new AssetManager(), {
    onSelectIsland: () => undefined
  });

  assert.equal(screen.islands[0].isUnlocked, true);
  assert.equal(screen.islands[1].isUnlocked, false);
  assert.equal(viewModel.trails.some((trail) => trail.id === "addition"), true);
}

async function testAppFlowBlocksAdditionTrailBeforePrerequisites() {
  const controller = createTestAppFlowController();
  await controller.initializeApp();
  await controller.createProfile("Add Lock");
  await controller.selectMascot("capybara");
  const state = controller.openTrailMap("addition");

  assert.equal(state.selectedTrailId, "counting");
  assert.equal(state.message, "This trail is still locked.");
}

async function testAdditionSessionCompletes() {
  const service = new ProfileProgressService(new InMemoryStorageProvider());
  const profile = await service.createProfile({
    studentId: "student-addition-session",
    displayName: "Add Kid"
  });
  const unlockedProfile = {
    ...profile,
    skillMastery: {
      "counting-objects-to-10": "MASTERED" as const
    },
    unlockedSkills: [...profile.unlockedSkills, "addition-join-groups"]
  };
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: service.createStudentProgressFromProfile(unlockedProfile),
    random: fixedRandom
  });

  engine.startSession("addition", "addition-join-groups");

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const exercise = engine.getCurrentExercise();
    assert.ok(exercise);
    assert.equal(String(exercise.type).startsWith("addition_"), true);
    engine.submitAnswer(exercise.correctAnswer);
  }

  const state = engine.getSessionState();

  assert.equal(state.status, "COMPLETED");
  assert.equal(state.studentProgress.skillProgress["addition-join-groups"].masteryLevel, "MASTERED");
}

async function testSubtractionSessionCompletes() {
  const service = new ProfileProgressService(new InMemoryStorageProvider());
  const profile = await service.createProfile({
    studentId: "student-subtraction-session",
    displayName: "Sub Kid"
  });
  const unlockedProfile = {
    ...profile,
    skillMastery: {
      "counting-objects-to-10": "MASTERED" as const,
      "addition-sums-to-5": "MASTERED" as const
    },
    unlockedSkills: [...profile.unlockedSkills, "subtraction-remove-objects"]
  };
  const engine = new LearningSessionEngine({
    paths: sampleLearningPaths,
    studentProgress: service.createStudentProgressFromProfile(unlockedProfile),
    random: fixedRandom
  });

  engine.startSession("subtraction", "subtraction-remove-objects");

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const exercise = engine.getCurrentExercise();
    assert.ok(exercise);
    assert.equal(String(exercise.type).startsWith("subtraction_"), true);
    engine.submitAnswer(exercise.correctAnswer);
  }

  const state = engine.getSessionState();

  assert.equal(state.status, "COMPLETED");
  assert.equal(state.studentProgress.skillProgress["subtraction-remove-objects"].masteryLevel, "MASTERED");
}

async function testTrailMapListsCountingAdditionAndSubtraction() {
  const controller = createTestAppFlowController();
  await controller.initializeApp();
  await controller.createProfile("Three Trails");
  await controller.selectMascot("capybara");
  const state = controller.openTrailMap("counting");
  const viewModel = createTrailMapViewModel(state);

  assert.deepEqual(
    viewModel.trails.map((trail) => trail.id),
    ["counting", "addition", "subtraction"]
  );
}

async function testAppFlowStartsUnlockedIsland() {
  const controller = createTestAppFlowController();
  await controller.initializeApp();
  await controller.createProfile("Tom");
  await controller.selectMascot("dog");
  controller.openTrailMap("counting");
  const state = controller.startIsland("counting-objects-to-10");

  assert.equal(state.status, "LEARNING_SESSION");
  assert.equal(state.learningSessionState?.skillId, "counting-objects-to-10");
}

async function testAppFlowBlocksLockedIsland() {
  const controller = createTestAppFlowController();
  await controller.initializeApp();
  await controller.createProfile("Mia");
  await controller.selectMascot("cat");
  controller.openTrailMap("counting");
  const state = controller.startIsland("counting-sequence-to-20");

  assert.equal(state.status, "TRAIL_MAP");
  assert.equal(state.message, "This island is still locked.");
}

async function testAppFlowReturnToMapAfterSession() {
  const controller = createTestAppFlowController();
  await controller.initializeApp();
  await controller.createProfile("Ivo");
  await controller.selectMascot("robot");
  controller.openTrailMap("counting");
  controller.startIsland("counting-objects-to-10");

  const sessionEngine = controller.getLearningSessionEngine();
  assert.ok(sessionEngine);

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const exercise = sessionEngine.getCurrentExercise();
    assert.ok(exercise);
    sessionEngine.submitAnswer(exercise.correctAnswer);
  }

  const state = await controller.returnToTrailMap();

  assert.equal(state.status, "TRAIL_MAP");
  assert.equal(state.currentProfile?.skillMastery["counting-objects-to-10"], "MASTERED");
  assert.equal(state.islandMap[0].islands[1].isUnlocked, true);
}

function testAppShellViewModel() {
  const appShell = createAppShellViewModel({
    state: {
      status: "NO_PROFILE",
      profiles: [],
      islandMap: []
    },
    profileSelection: {
      profiles: [],
      canCreateProfile: true
    }
  });
  const screen = createAppShellTestScreenModel(appShell);

  assert.equal(screen.activeScreen, "profile-selection");
}

async function testMobileViewModelAdapter() {
  const controller = createTestAppFlowController();
  await controller.initializeApp();
  await controller.createProfile("Mobile Kid");
  const state = await controller.selectMascot("capybara");
  const viewModels = createMobileViewModels(state, new AssetManager(), visualTheme);

  assert.equal(viewModels.status, "TRAIL_MAP");
  assert.equal(viewModels.trailMap?.profileDisplayName, "Mobile Kid");
  assert.equal(viewModels.mascotSelection?.mascots[0].idleAsset.category, "mascot");
}

function createTestAppFlowController(): AppFlowController {
  return new AppFlowController({
    paths: sampleLearningPaths,
    profileProgressService: new ProfileProgressService(new InMemoryStorageProvider()),
    random: fixedRandom,
    generateStudentId: () => "student-flow-1"
  });
}

async function runTests() {
  testCountingExerciseGeneration();
  testDifficultyMapping();
  testAdditionExerciseGeneration();
  testAdditionDifficultyMapping();
  testAdditionValidationAndOptions();
  testSubtractionExerciseGeneration();
  testSubtractionDifficultyMapping();
  testSubtractionValidationAndOptions();
  testValidation();
  testHearts();
  testStars();
  testIslandUnlock();
  testAdditionTrailLockedUntilCountingMastered();
  testAdditionTrailUnlocksAfterCountingMastered();
  testSubtractionTrailLockedUntilCountingAndAdditionMastered();
  testSubtractionTrailUnlocksAfterCountingAndAdditionMastered();
  testProgressionAndMastery();
  testAssetManager();
  testMissingAssetFallback();
  testSemanticExpoAssetResolution();
  testMobileUiDoesNotUseFixedAssetPaths();
  testUiUsesAssetManager();
  testLearningSessionStart();
  testLearningSessionCorrectAnswerAwardsStars();
  testLearningSessionWrongAnswerLosesHeart();
  testLearningSessionCompletesIsland();
  testLearningSessionFailedButEncouraged();
  testLearningSessionUnlocksNextIsland();
  testLearningSessionUiConsumesState();
  await testCreateProfile();
  await testSaveLoadExistsAndClearProfile();
  await testSaveProgressAfterCompletedSession();
  await testFileStorageKeepsProgressAfterReload();
  await testMascotChangeDoesNotAffectProgress();
  await testAppFlowStartsWithoutProfile();
  await testAppFlowCreateProfile();
  await testAppFlowSelectProfile();
  await testAppFlowSelectMascotAndPersist();
  await testAppFlowMascotViewModelUsesAssets();
  await testAppFlowOpenTrailMap();
  await testAppFlowBlocksAdditionTrailBeforePrerequisites();
  await testAppFlowStartsUnlockedIsland();
  await testAppFlowBlocksLockedIsland();
  await testAppFlowReturnToMapAfterSession();
  await testAdditionSessionCompletes();
  await testSubtractionSessionCompletes();
  await testTrailMapListsCountingAdditionAndSubtraction();
  testAppShellViewModel();
  await testMobileViewModelAdapter();
}

runTests()
  .then(() => {
    console.log("All tests passed.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
