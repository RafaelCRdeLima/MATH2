import type { AppFlowState } from "../../../application/app-flow/app-flow-controller";
import type { LearningSessionViewModel } from "../session/learning-session-view-model";
import type { MascotSelectionViewModel } from "./mascot-selection-view-model";
import type { ProfileSelectionViewModel } from "./profile-selection-view-model";
import type { TrailMapViewModel } from "./trail-map-view-model";

export interface AppShellViewModel {
  status: AppFlowState["status"];
  profileSelection?: ProfileSelectionViewModel;
  mascotSelection?: MascotSelectionViewModel;
  trailMap?: TrailMapViewModel;
  learningSession?: LearningSessionViewModel;
  message?: string;
}

export function createAppShellViewModel(input: {
  state: AppFlowState;
  profileSelection?: ProfileSelectionViewModel;
  mascotSelection?: MascotSelectionViewModel;
  trailMap?: TrailMapViewModel;
  learningSession?: LearningSessionViewModel;
}): AppShellViewModel {
  return {
    status: input.state.status,
    profileSelection: input.profileSelection,
    mascotSelection: input.mascotSelection,
    trailMap: input.trailMap,
    learningSession: input.learningSession,
    message: input.state.message
  };
}
