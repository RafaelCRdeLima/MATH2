import type { MasteryLevel } from "../mastery-level";
import type { MascotId } from "../visual/mascot";

export interface StudentProfile {
  studentId: string;
  displayName: string;
  selectedMascot: MascotId;
  unlockedTrails: string[];
  unlockedSkills: string[];
  skillMastery: Record<string, MasteryLevel>;
  totalStars: number;
  completedIslands: string[];
  lastPlayedTrailId?: string;
  lastPlayedSkillId?: string;
  createdAt: string;
  updatedAt: string;
}
