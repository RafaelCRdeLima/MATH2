import type { LearningPath } from "../../domain/models/learning-path";

export interface LearningContentRepository {
  getLearningPaths(): LearningPath[];
}
