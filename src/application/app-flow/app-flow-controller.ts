import type { LearningPath } from "../../domain/models/learning-path";
import type { StudentProfile } from "../../domain/models/profile/student-profile";
import type { MascotId } from "../../domain/models/visual/mascot";
import type { ExerciseAnswer } from "../../domain/models/exercise";
import { createIslandMap, type IslandArchipelago } from "../map/island-map";
import { MascotManager } from "../mascots/mascot-manager";
import { ProfileProgressService } from "../profile/profile-progress-service";
import {
  LearningSessionEngine,
  type LearningSessionState
} from "../learning-session/learning-session-engine";

export type AppFlowStatus =
  | "LOADING"
  | "NO_PROFILE"
  | "PROFILE_SELECTION"
  | "MASCOT_SELECTION"
  | "TRAIL_MAP"
  | "LEARNING_SESSION";

export interface AppFlowState {
  status: AppFlowStatus;
  profiles: StudentProfile[];
  currentProfile?: StudentProfile;
  selectedTrailId?: string;
  islandMap: IslandArchipelago[];
  learningSessionState?: LearningSessionState;
  message?: string;
}

export interface AppFlowControllerOptions {
  paths: LearningPath[];
  profileProgressService: ProfileProgressService;
  random?: () => number;
  generateStudentId?: () => string;
}

export class AppFlowController {
  private readonly paths: LearningPath[];
  private readonly profileProgressService: ProfileProgressService;
  private readonly random?: () => number;
  private readonly generateStudentId: () => string;
  private learningSessionEngine?: LearningSessionEngine;
  private state: AppFlowState = {
    status: "LOADING",
    profiles: [],
    islandMap: []
  };

  constructor(options: AppFlowControllerOptions) {
    this.paths = options.paths;
    this.profileProgressService = options.profileProgressService;
    this.random = options.random;
    this.generateStudentId =
      options.generateStudentId ?? (() => `student-${Date.now()}`);
  }

  async initializeApp(): Promise<AppFlowState> {
    this.state = {
      ...this.state,
      status: "LOADING",
      message: undefined
    };

    const profiles = await this.profileProgressService.listProfiles();

    this.state = {
      status: profiles.length === 0 ? "NO_PROFILE" : "PROFILE_SELECTION",
      profiles,
      islandMap: []
    };

    return this.getAppState();
  }

  async createProfile(displayName: string): Promise<AppFlowState> {
    const profile = await this.profileProgressService.createProfile({
      studentId: this.generateStudentId(),
      displayName
    });
    const profiles = await this.profileProgressService.listProfiles();

    this.state = {
      status: "MASCOT_SELECTION",
      profiles,
      currentProfile: profile,
      selectedTrailId: undefined,
      islandMap: this.createIslandMapForProfile(profile),
      message: "Choose a mascot to start your adventure."
    };

    return this.getAppState();
  }

  async selectProfile(studentId: string): Promise<AppFlowState> {
    const profile = await this.profileProgressService.loadProfile(studentId);

    if (profile === undefined) {
      this.state = {
        ...this.state,
        status: this.state.profiles.length === 0 ? "NO_PROFILE" : "PROFILE_SELECTION",
        message: "Profile not found."
      };

      return this.getAppState();
    }

    this.state = {
      status: "TRAIL_MAP",
      profiles: await this.profileProgressService.listProfiles(),
      currentProfile: profile,
      selectedTrailId: profile.lastPlayedTrailId ?? "counting",
      islandMap: this.createIslandMapForProfile(profile),
      message: undefined
    };

    return this.getAppState();
  }

  async selectMascot(mascotId: MascotId): Promise<AppFlowState> {
    if (this.state.currentProfile === undefined) {
      return this.getAppState();
    }

    const mascotManager = new MascotManager(mascotId);
    const mascotExists = mascotManager
      .listMascots()
      .some((mascot) => mascot.id === mascotId);

    if (!mascotExists) {
      return {
        ...this.getAppState(),
        message: "Mascot not available."
      };
    }

    const profile = await this.profileProgressService.updateSelectedMascot(
      this.state.currentProfile,
      mascotId
    );

    this.state = {
      ...this.state,
      status: "TRAIL_MAP",
      currentProfile: profile,
      profiles: await this.profileProgressService.listProfiles(),
      selectedTrailId: profile.lastPlayedTrailId ?? "counting",
      islandMap: this.createIslandMapForProfile(profile),
      message: undefined
    };

    return this.getAppState();
  }

  openTrailMap(trailId: string): AppFlowState {
    if (this.state.currentProfile === undefined) {
      return this.getAppState();
    }

    const nextIslandMap = this.createIslandMapForProfile(this.state.currentProfile);
    const archipelago = nextIslandMap.find((item) => item.pathId === trailId);

    if (archipelago === undefined || !archipelago.isUnlocked) {
      this.state = {
        ...this.state,
        status: "TRAIL_MAP",
        islandMap: nextIslandMap,
        message: "This trail is still locked."
      };

      return this.getAppState();
    }

    this.state = {
      ...this.state,
      status: "TRAIL_MAP",
      selectedTrailId: trailId,
      islandMap: nextIslandMap,
      learningSessionState: undefined,
      message: undefined
    };

    return this.getAppState();
  }

  startIsland(skillId: string): AppFlowState {
    if (this.state.currentProfile === undefined) {
      return this.getAppState();
    }

    const trailId = this.state.selectedTrailId ?? "counting";
    const archipelago = this.createIslandMapForProfile(this.state.currentProfile).find(
      (item) => item.pathId === trailId
    );
    const island = archipelago?.islands.find((item) => item.skillId === skillId);

    if (island === undefined || !island.isUnlocked) {
      this.state = {
        ...this.state,
        status: "TRAIL_MAP",
        message: "This island is still locked."
      };

      return this.getAppState();
    }

    this.learningSessionEngine = new LearningSessionEngine({
      paths: this.paths,
      studentProgress: this.profileProgressService.createStudentProgressFromProfile(
        this.state.currentProfile
      ),
      random: this.random
    });

    const learningSessionState = this.learningSessionEngine.startSession(trailId, skillId);

    this.state = {
      ...this.state,
      status: "LEARNING_SESSION",
      selectedTrailId: trailId,
      learningSessionState,
      message: undefined
    };

    return this.getAppState();
  }

  submitLearningAnswer(answer: ExerciseAnswer): AppFlowState {
    if (this.learningSessionEngine === undefined || this.state.status !== "LEARNING_SESSION") {
      return this.getAppState();
    }

    this.state = {
      ...this.state,
      learningSessionState: this.learningSessionEngine.submitAnswer(answer)
    };

    return this.getAppState();
  }

  async returnToTrailMap(): Promise<AppFlowState> {
    if (this.state.currentProfile === undefined) {
      return this.getAppState();
    }

    let profile = this.state.currentProfile;
    const sessionState = this.learningSessionEngine?.getSessionState();

    if (sessionState?.status === "COMPLETED") {
      profile = await this.profileProgressService.saveProgressAfterSession(profile, sessionState);
    }

    this.learningSessionEngine = undefined;
    this.state = {
      ...this.state,
      status: "TRAIL_MAP",
      currentProfile: profile,
      profiles: await this.profileProgressService.listProfiles(),
      selectedTrailId: profile.lastPlayedTrailId ?? this.state.selectedTrailId ?? "counting",
      islandMap: this.createIslandMapForProfile(profile),
      learningSessionState: undefined,
      message: undefined
    };

    return this.getAppState();
  }

  getAppState(): AppFlowState {
    return {
      ...this.state,
      profiles: this.state.profiles.map((profile) => cloneProfile(profile)),
      currentProfile:
        this.state.currentProfile === undefined
          ? undefined
          : cloneProfile(this.state.currentProfile),
      islandMap: this.state.islandMap.map((archipelago) => ({
        ...archipelago,
        islands: archipelago.islands.map((island) => ({ ...island }))
      })),
      learningSessionState:
        this.state.learningSessionState === undefined
          ? undefined
          : {
              ...this.state.learningSessionState,
              hearts: { ...this.state.learningSessionState.hearts },
              stars: { ...this.state.learningSessionState.stars },
              studentProgress: {
                ...this.state.learningSessionState.studentProgress,
                skillProgress: {
                  ...this.state.learningSessionState.studentProgress.skillProgress
                }
              }
            }
    };
  }

  getLearningSessionEngine(): LearningSessionEngine | undefined {
    return this.learningSessionEngine;
  }

  private createIslandMapForProfile(profile: StudentProfile): IslandArchipelago[] {
    return createIslandMap(
      this.paths,
      this.profileProgressService.createStudentProgressFromProfile(profile)
    );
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
