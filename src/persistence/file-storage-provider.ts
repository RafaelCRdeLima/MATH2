import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { StudentProfile } from "../domain/models/profile/student-profile";
import type { StorageProvider } from "./storage-provider";

export class FileStorageProvider implements StorageProvider {
  constructor(private readonly directory: string = ".local-profiles") {}

  async listProfiles(): Promise<StudentProfile[]> {
    try {
      const files = await readdir(this.directory);
      const profiles = await Promise.all(
        files
          .filter((file) => file.endsWith(".json"))
          .map(async (file) => {
            const rawProfile = await readFile(join(this.directory, file), "utf8");

            return JSON.parse(rawProfile) as StudentProfile;
          })
      );

      return profiles;
    } catch (error) {
      if (isMissingFileError(error)) {
        return [];
      }

      throw error;
    }
  }

  async loadProfile(studentId: string): Promise<StudentProfile | undefined> {
    try {
      const rawProfile = await readFile(this.getProfilePath(studentId), "utf8");

      return JSON.parse(rawProfile) as StudentProfile;
    } catch (error) {
      if (isMissingFileError(error)) {
        return undefined;
      }

      throw error;
    }
  }

  async saveProfile(profile: StudentProfile): Promise<void> {
    await mkdir(this.directory, { recursive: true });
    await writeFile(
      this.getProfilePath(profile.studentId),
      `${JSON.stringify(profile, null, 2)}\n`,
      "utf8"
    );
  }

  async clearProfile(studentId: string): Promise<void> {
    await rm(this.getProfilePath(studentId), { force: true });
  }

  async profileExists(studentId: string): Promise<boolean> {
    return (await this.loadProfile(studentId)) !== undefined;
  }

  private getProfilePath(studentId: string): string {
    return join(this.directory, `${sanitizeFileName(studentId)}.json`);
  }
}

function sanitizeFileName(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, "_");
}

function isMissingFileError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "ENOENT"
  );
}
