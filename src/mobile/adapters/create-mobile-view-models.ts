import type { AssetManager } from "../../assets/asset-manager";
import type { AppFlowState } from "../../application/app-flow/app-flow-controller";
import { createAppShellViewModel } from "../../presentation/view-models/app-flow/app-shell-view-model";
import { createMascotSelectionViewModel } from "../../presentation/view-models/app-flow/mascot-selection-view-model";
import { createProfileSelectionViewModel } from "../../presentation/view-models/app-flow/profile-selection-view-model";
import { createTrailMapViewModel } from "../../presentation/view-models/app-flow/trail-map-view-model";
import { createLearningSessionViewModel } from "../../presentation/view-models/session/learning-session-view-model";
import type { VisualTheme } from "../../theme/theme-config";

export function createMobileViewModels(
  state: AppFlowState,
  assetManager: AssetManager,
  theme: VisualTheme
) {
  const profileSelection = createProfileSelectionViewModel(state);
  const mascotSelection = createMascotSelectionViewModel(state, assetManager);
  const trailMap = createTrailMapViewModel(state);
  const learningSession =
    state.learningSessionState === undefined || state.currentProfile === undefined
      ? undefined
      : createLearningSessionViewModel({
          state: state.learningSessionState,
          mascotId: state.currentProfile.selectedMascot,
          theme
        });

  return createAppShellViewModel({
    state,
    profileSelection,
    mascotSelection,
    trailMap,
    learningSession
  });
}
