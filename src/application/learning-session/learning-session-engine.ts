import type {
  DifficultyLevel,
  ExerciseAnswer,
  ExercisePrompt
} from "../../domain/models/exercise";
import type { LearningPath, Skill } from "../../domain/models/learning-path";
import type { MasteryLevel } from "../../domain/models/mastery-level";
import type { StudentProgress } from "../../domain/models/student-progress";
import { findLearningPath, findSkill, getEffectiveMasteryLevel } from "../../pedagogy/learning-path-service";
import { updateSkillMastery } from "../../progress/student-progress-service";
import { validateAnswer } from "../exercises/answer-validation";
import { generateCountingExercise } from "../exercises/counting/counting-exercise-generator";
import type { CountingExercise } from "../exercises/counting/counting-exercise-types";
import { createIslandMap, type IslandArchipelago } from "../map/island-map";
import { ProgressTracker } from "../progress/progress-tracker";
import { HeartsSystem, type HeartsState } from "../rewards/hearts-system";
import { StarSystem, type StarsState } from "../rewards/star-system";

export type LearningSessionStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "FAILED_BUT_ENCOURAGED";

export interface LearningSessionGoal {
  requiredAnswers: number;
  requiredCorrectAnswers: number;
  minimumRemainingHearts: number;
}

export interface LearningSessionState {
  status: LearningSessionStatus;
  trailId?: string;
  skillId?: string;
  trailName?: string;
  islandTitle?: string;
  currentExercise?: ExercisePrompt;
  correctAnswers: number;
  wrongAnswers: number;
  answeredExercises: number;
  hearts: HeartsState;
  stars: StarsState;
  islandProgressRatio: number;
  feedback?: string;
  completionMessage?: string;
  encouragementMessage?: string;
  canTryAgain: boolean;
  canGoNext: boolean;
  mascotExpression: "idle" | "happy" | "sad" | "jump";
  pendingAnimation?: "none" | "jump_to_next_island" | "celebrate" | "gentle_error";
  studentProgress: StudentProgress;
  islandMap: IslandArchipelago[];
}

export interface LearningSessionEngineOptions {
  paths: LearningPath[];
  studentProgress: StudentProgress;
  goal?: LearningSessionGoal;
  random?: () => number;
}

const defaultGoal: LearningSessionGoal = {
  requiredAnswers: 5,
  requiredCorrectAnswers: 4,
  minimumRemainingHearts: 1
};

export class LearningSessionEngine {
  private readonly paths: LearningPath[];
  private readonly goal: LearningSessionGoal;
  private readonly random: () => number;
  private readonly heartsSystem = new HeartsSystem();
  private readonly starSystem = new StarSystem();
  private readonly progressTracker = new ProgressTracker();
  private studentProgress: StudentProgress;
  private state: LearningSessionState;

  constructor(options: LearningSessionEngineOptions) {
    this.paths = options.paths;
    this.studentProgress = options.studentProgress;
    this.goal = options.goal ?? defaultGoal;
    this.random = options.random ?? Math.random;
    this.state = this.createNotStartedState();
  }

  startSession(trailId: string, skillId: string): LearningSessionState {
    const trail = this.requireTrail(trailId);
    const skill = this.requireSkill(skillId);
    const exercise = this.generateExercise(skill);

    this.state = {
      status: "IN_PROGRESS",
      trailId,
      skillId,
      trailName: trail.name,
      islandTitle: skill.name,
      currentExercise: exercise,
      correctAnswers: 0,
      wrongAnswers: 0,
      answeredExercises: 0,
      hearts: this.heartsSystem.createInitialState(),
      stars: this.starSystem.createInitialState(),
      islandProgressRatio: 0,
      canTryAgain: false,
      canGoNext: false,
      mascotExpression: "idle",
      pendingAnimation: "none",
      studentProgress: this.studentProgress,
      islandMap: createIslandMap(this.paths, this.studentProgress)
    };

    return this.getSessionState();
  }

  getCurrentExercise(): ExercisePrompt | undefined {
    return this.state.currentExercise;
  }

  submitAnswer(userAnswer: ExerciseAnswer): LearningSessionState {
    if (this.state.status !== "IN_PROGRESS" || this.state.currentExercise === undefined) {
      return this.getSessionState();
    }

    const validation = validateAnswer(this.state.currentExercise, userAnswer);
    const answeredExercises = this.state.answeredExercises + 1;
    const correctAnswers = this.state.correctAnswers + (validation.isCorrect ? 1 : 0);
    const wrongAnswers = this.state.wrongAnswers + (validation.isCorrect ? 0 : 1);
    const hearts = validation.isCorrect
      ? this.state.hearts
      : this.heartsSystem.loseHeart(this.state.hearts);
    const stars = validation.isCorrect
      ? this.starSystem.awardForExercise(this.state.stars, 0)
      : this.state.stars;
    const islandProgressRatio = Math.min(1, answeredExercises / this.goal.requiredAnswers);

    if (hearts.isDepleted) {
      this.studentProgress = this.updateProgressAfterAttempt(validation.suggestedMasteryLevel);
      this.state = {
        ...this.state,
        status: "FAILED_BUT_ENCOURAGED",
        correctAnswers,
        wrongAnswers,
        answeredExercises,
        hearts,
        stars,
        islandProgressRatio,
        feedback: "Let's try this island again. You already learned a little more.",
        encouragementMessage: "Take a breath and try again. We can count together.",
        canTryAgain: true,
        canGoNext: false,
        mascotExpression: "sad",
        pendingAnimation: "gentle_error",
        studentProgress: this.studentProgress,
        islandMap: createIslandMap(this.paths, this.studentProgress)
      };

      return this.getSessionState();
    }

    if (this.hasMetCompletionGoal(answeredExercises, correctAnswers, hearts.remainingHearts)) {
      return this.completeIsland({
        correctAnswers,
        wrongAnswers,
        answeredExercises,
        hearts,
        stars,
        feedback: validation.feedback
      });
    }

    const skill = this.requireSkill(this.state.skillId);

    this.studentProgress = this.updateProgressAfterAttempt(validation.suggestedMasteryLevel);
    this.state = {
      ...this.state,
      currentExercise: this.generateExercise(skill),
      correctAnswers,
      wrongAnswers,
      answeredExercises,
      hearts,
      stars,
      islandProgressRatio,
      feedback: validation.feedback,
      canTryAgain: false,
      canGoNext: false,
      mascotExpression: validation.isCorrect ? "happy" : "sad",
      pendingAnimation: validation.isCorrect ? "none" : "gentle_error",
      studentProgress: this.studentProgress,
      islandMap: createIslandMap(this.paths, this.studentProgress)
    };

    return this.getSessionState();
  }

  getSessionState(): LearningSessionState {
    return {
      ...this.state,
      hearts: { ...this.state.hearts },
      stars: { ...this.state.stars },
      studentProgress: {
        ...this.state.studentProgress,
        skillProgress: { ...this.state.studentProgress.skillProgress }
      },
      islandMap: this.state.islandMap.map((archipelago) => ({
        ...archipelago,
        islands: archipelago.islands.map((island) => ({ ...island }))
      }))
    };
  }

  canMoveToNextIsland(): boolean {
    if (this.state.status !== "COMPLETED" || this.state.trailId === undefined || this.state.skillId === undefined) {
      return false;
    }

    const trail = this.requireTrail(this.state.trailId);
    const currentIndex = trail.skills.findIndex((skill) => skill.id === this.state.skillId);
    const nextSkill = trail.skills[currentIndex + 1];

    if (nextSkill === undefined) {
      return false;
    }

    return this.progressTracker.isSkillUnlocked(trail, nextSkill.id, this.studentProgress);
  }

  completeIsland(overrides?: {
    correctAnswers: number;
    wrongAnswers: number;
    answeredExercises: number;
    hearts: HeartsState;
    stars: StarsState;
    feedback?: string;
  }): LearningSessionState {
    if (this.state.trailId === undefined || this.state.skillId === undefined) {
      return this.getSessionState();
    }

    this.studentProgress = updateSkillMastery(this.studentProgress, this.state.skillId, "MASTERED");
    const nextStateBase = {
      correctAnswers: overrides?.correctAnswers ?? this.state.correctAnswers,
      wrongAnswers: overrides?.wrongAnswers ?? this.state.wrongAnswers,
      answeredExercises: overrides?.answeredExercises ?? this.state.answeredExercises,
      hearts: overrides?.hearts ?? this.state.hearts,
      stars: overrides?.stars ?? this.state.stars
    };

    this.state = {
      ...this.state,
      ...nextStateBase,
      status: "COMPLETED",
      currentExercise: undefined,
      islandProgressRatio: 1,
      feedback: overrides?.feedback,
      completionMessage: "Island completed! Time to jump to the next one.",
      canTryAgain: false,
      canGoNext: true,
      mascotExpression: "jump",
      pendingAnimation: "celebrate",
      studentProgress: this.studentProgress,
      islandMap: createIslandMap(this.paths, this.studentProgress)
    };

    return this.getSessionState();
  }

  resetSession(): LearningSessionState {
    if (this.state.trailId !== undefined && this.state.skillId !== undefined) {
      return this.startSession(this.state.trailId, this.state.skillId);
    }

    this.state = this.createNotStartedState();

    return this.getSessionState();
  }

  private createNotStartedState(): LearningSessionState {
    return {
      status: "NOT_STARTED",
      correctAnswers: 0,
      wrongAnswers: 0,
      answeredExercises: 0,
      hearts: this.heartsSystem.createInitialState(),
      stars: this.starSystem.createInitialState(),
      islandProgressRatio: 0,
      canTryAgain: false,
      canGoNext: false,
      mascotExpression: "idle",
      pendingAnimation: "none",
      studentProgress: this.studentProgress,
      islandMap: createIslandMap(this.paths, this.studentProgress)
    };
  }

  private hasMetCompletionGoal(
    answeredExercises: number,
    correctAnswers: number,
    remainingHearts: number
  ): boolean {
    return (
      answeredExercises >= this.goal.requiredAnswers &&
      correctAnswers >= this.goal.requiredCorrectAnswers &&
      remainingHearts >= this.goal.minimumRemainingHearts
    );
  }

  private updateProgressAfterAttempt(suggestedMasteryLevel: MasteryLevel): StudentProgress {
    const skillId = this.state.skillId;

    if (skillId === undefined) {
      return this.studentProgress;
    }

    const currentLevel = this.getCurrentMasteryLevel(skillId);
    const nextLevel = this.progressTracker.suggestMasteryAfterValidation(
      currentLevel,
      suggestedMasteryLevel !== "STARTED",
      this.state.correctAnswers
    );

    return updateSkillMastery(this.studentProgress, skillId, nextLevel);
  }

  private getCurrentMasteryLevel(skillId: string): MasteryLevel {
    const skill = findSkill(this.paths, skillId);

    return skill === undefined
      ? "UNKNOWN"
      : getEffectiveMasteryLevel(skill, this.studentProgress);
  }

  private generateExercise(skill: Skill): CountingExercise {
    return generateCountingExercise(skill.id, this.getDifficultyForSkill(skill), this.random);
  }

  private getDifficultyForSkill(skill: Skill): DifficultyLevel {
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

  private requireTrail(trailId: string): LearningPath {
    const trail = findLearningPath(this.paths, trailId);

    if (trail === undefined) {
      throw new Error(`Learning trail not found: ${trailId}`);
    }

    return trail;
  }

  private requireSkill(skillId?: string): Skill {
    if (skillId === undefined) {
      throw new Error("No active skill.");
    }

    const skill = findSkill(this.paths, skillId);

    if (skill === undefined) {
      throw new Error(`Skill not found: ${skillId}`);
    }

    return skill;
  }
}
