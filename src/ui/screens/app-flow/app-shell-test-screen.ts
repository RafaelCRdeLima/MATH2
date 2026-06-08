import type { AppShellViewModel } from "../../../presentation/view-models/app-flow/app-shell-view-model";

export function createAppShellTestScreenModel(viewModel: AppShellViewModel) {
  return {
    status: viewModel.status,
    activeScreen: getActiveScreenName(viewModel.status),
    profileSelection: viewModel.profileSelection,
    mascotSelection: viewModel.mascotSelection,
    trailMap: viewModel.trailMap,
    learningSession: viewModel.learningSession,
    message: viewModel.message
  };
}

function getActiveScreenName(status: AppShellViewModel["status"]): string {
  const names: Record<AppShellViewModel["status"], string> = {
    LOADING: "loading",
    NO_PROFILE: "profile-selection",
    PROFILE_SELECTION: "profile-selection",
    MASCOT_SELECTION: "mascot-selection",
    TRAIL_MAP: "trail-map",
    LEARNING_SESSION: "learning-session"
  };

  return names[status];
}
