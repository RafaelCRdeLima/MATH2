import type { StudentProfile } from "../domain/models/profile/student-profile";

export interface StorageProvider {
  listProfiles(): Promise<StudentProfile[]>;
  loadProfile(studentId: string): Promise<StudentProfile | undefined>;
  saveProfile(profile: StudentProfile): Promise<void>;
  clearProfile(studentId: string): Promise<void>;
  profileExists(studentId: string): Promise<boolean>;
}
