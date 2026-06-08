import type { AppFlowState } from "../../../application/app-flow/app-flow-controller";

export interface ProfileSummaryViewModel {
  studentId: string;
  displayName: string;
  selectedMascot: string;
  totalStars: number;
}

export interface ProfileSelectionViewModel {
  profiles: ProfileSummaryViewModel[];
  canCreateProfile: boolean;
  message?: string;
}

export function createProfileSelectionViewModel(
  state: AppFlowState
): ProfileSelectionViewModel {
  return {
    profiles: state.profiles.map((profile) => ({
      studentId: profile.studentId,
      displayName: profile.displayName,
      selectedMascot: profile.selectedMascot,
      totalStars: profile.totalStars
    })),
    canCreateProfile: true,
    message: state.message
  };
}
