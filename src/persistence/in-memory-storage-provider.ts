import type { StudentProfile } from "../domain/models/profile/student-profile";
import type { StorageProvider } from "./storage-provider";

export class InMemoryStorageProvider implements StorageProvider {
  private readonly profiles = new Map<string, StudentProfile>();

  async listProfiles(): Promise<StudentProfile[]> {
    return [...this.profiles.values()].map(cloneProfile);
  }

  async loadProfile(studentId: string): Promise<StudentProfile | undefined> {
    const profile = this.profiles.get(studentId);

    return profile === undefined ? undefined : cloneProfile(profile);
  }

  async saveProfile(profile: StudentProfile): Promise<void> {
    this.profiles.set(profile.studentId, cloneProfile(profile));
  }

  async clearProfile(studentId: string): Promise<void> {
    this.profiles.delete(studentId);
  }

  async profileExists(studentId: string): Promise<boolean> {
    return this.profiles.has(studentId);
  }
}

function cloneProfile(profile: StudentProfile): StudentProfile {
  return {
    ...profile,
    unlockedTrails: [...profile.unlockedTrails],
    unlockedSkills: [...profile.unlockedSkills],
    skillMastery: { ...profile.skillMastery },
    completedIslands: [...profile.completedIslands]
  };
}
