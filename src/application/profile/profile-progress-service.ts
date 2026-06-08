import type { LearningSessionState } from "../learning-session/learning-session-engine";
import type { StorageProvider } from "../../persistence/storage-provider";
import type { StudentProfile } from "../../domain/models/profile/student-profile";
import type { StudentProgress } from "../../domain/models/student-progress";
import type { MascotId } from "../../domain/models/visual/mascot";

export interface CreateProfileInput {
  studentId: string;
  displayName: string;
  selectedMascot?: MascotId;
}

export class ProfileProgressService {
  constructor(private readonly storageProvider: StorageProvider) {}

  async createProfile(input: CreateProfileInput, now = new Date()): Promise<StudentProfile> {
    const timestamp = now.toISOString();
    const profile: StudentProfile = {
      studentId: input.studentId,
      displayName: input.displayName,
      selectedMascot: input.selectedMascot ?? "capybara",
      unlockedTrails: ["counting"],
      unlockedSkills: ["counting-objects-to-10"],
      skillMastery: {},
      totalStars: 0,
      completedIslands: [],
      createdAt: timestamp,
      updatedAt: timestamp
    };

    await this.storageProvider.saveProfile(profile);

    return profile;
  }

  async listProfiles(): Promise<StudentProfile[]> {
    return this.storageProvider.listProfiles();
  }

  async loadProfile(studentId: string): Promise<StudentProfile | undefined> {
    return this.storageProvider.loadProfile(studentId);
  }

  async saveProfile(profile: StudentProfile): Promise<void> {
    await this.storageProvider.saveProfile({
      ...profile,
      updatedAt: new Date().toISOString()
    });
  }

  async profileExists(studentId: string): Promise<boolean> {
    return this.storageProvider.profileExists(studentId);
  }

  async clearProfile(studentId: string): Promise<void> {
    await this.storageProvider.clearProfile(studentId);
  }

  async saveProgressAfterSession(
    profile: StudentProfile,
    sessionState: LearningSessionState,
    now = new Date()
  ): Promise<StudentProfile> {
    const updatedProfile = this.applySessionProgress(profile, sessionState, now);

    await this.storageProvider.saveProfile(updatedProfile);

    return updatedProfile;
  }

  async updateSelectedMascot(
    profile: StudentProfile,
    selectedMascot: MascotId,
    now = new Date()
  ): Promise<StudentProfile> {
    const updatedProfile: StudentProfile = {
      ...profile,
      selectedMascot,
      updatedAt: now.toISOString()
    };

    await this.storageProvider.saveProfile(updatedProfile);

    return updatedProfile;
  }

  createStudentProgressFromProfile(profile: StudentProfile): StudentProgress {
    return {
      studentId: profile.studentId,
      skillProgress: Object.fromEntries(
        Object.entries(profile.skillMastery).map(([skillId, masteryLevel]) => [
          skillId,
          {
            skillId,
            masteryLevel,
            attempts: 0,
            correctAnswers: 0,
            updatedAt: profile.updatedAt
          }
        ])
      )
    };
  }

  private applySessionProgress(
    profile: StudentProfile,
    sessionState: LearningSessionState,
    now: Date
  ): StudentProfile {
    const unlockedTrails = new Set(profile.unlockedTrails);
    const unlockedSkills = new Set(profile.unlockedSkills);
    const completedIslands = new Set(profile.completedIslands);
    const skillMastery = {
      ...profile.skillMastery
    };

    if (sessionState.trailId !== undefined) {
      unlockedTrails.add(sessionState.trailId);
    }

    for (const archipelago of sessionState.islandMap) {
      if (archipelago.islands.some((island) => island.isUnlocked)) {
        unlockedTrails.add(archipelago.pathId);
      }

      for (const island of archipelago.islands) {
        if (island.isUnlocked) {
          unlockedSkills.add(island.skillId);
        }

        if (island.isCompleted) {
          completedIslands.add(island.id);
          skillMastery[island.skillId] = "MASTERED";
        }
      }
    }

    for (const [skillId, progress] of Object.entries(sessionState.studentProgress.skillProgress)) {
      skillMastery[skillId] = progress.masteryLevel;
    }

    if (sessionState.status === "COMPLETED" && sessionState.skillId !== undefined) {
      completedIslands.add(`${sessionState.trailId}-island-${findIslandOrder(sessionState)}`);
      skillMastery[sessionState.skillId] = "MASTERED";
      unlockedSkills.add(sessionState.skillId);
    }

    return {
      ...profile,
      unlockedTrails: [...unlockedTrails],
      unlockedSkills: [...unlockedSkills],
      skillMastery,
      totalStars: profile.totalStars + sessionState.stars.totalStars,
      completedIslands: [...completedIslands],
      lastPlayedTrailId: sessionState.trailId ?? profile.lastPlayedTrailId,
      lastPlayedSkillId: sessionState.skillId ?? profile.lastPlayedSkillId,
      updatedAt: now.toISOString()
    };
  }
}

function findIslandOrder(sessionState: LearningSessionState): number {
  const archipelago = sessionState.islandMap.find(
    (item) => item.pathId === sessionState.trailId
  );
  const island = archipelago?.islands.find((item) => item.skillId === sessionState.skillId);

  return island?.order ?? 1;
}
