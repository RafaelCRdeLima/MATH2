import type { ProfileSelectionViewModel } from "../../../presentation/view-models/app-flow/profile-selection-view-model";

export interface ProfileSelectionScreenActions {
  onCreateProfile: (displayName: string) => void;
  onSelectProfile: (studentId: string) => void;
}

export function createProfileSelectionScreenModel(
  viewModel: ProfileSelectionViewModel,
  actions: ProfileSelectionScreenActions
) {
  return {
    profiles: viewModel.profiles.map((profile) => ({
      ...profile,
      onPress: () => actions.onSelectProfile(profile.studentId)
    })),
    createProfile: {
      isEnabled: viewModel.canCreateProfile,
      onSubmit: actions.onCreateProfile
    },
    message: viewModel.message
  };
}
