import type { ExerciseType } from "./exercise";
import type { MasteryLevel } from "./mastery-level";

export interface Skill {
  id: string;
  name: string;
  description: string;
  prerequisites: string[];
  masteryLevel: MasteryLevel;
  exerciseTypes: ExerciseType[];
}

export interface LearningPath {
  id: string;
  name: string;
  description: string;
  suggestedAgeRange: {
    min: number;
    max?: number;
  };
  skills: Skill[];
}
