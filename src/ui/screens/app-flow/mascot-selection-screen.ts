import type { MascotSelectionViewModel } from "../../../presentation/view-models/app-flow/mascot-selection-view-model";
import type { MascotId } from "../../../domain/models/visual/mascot";

export interface MascotSelectionScreenActions {
  onSelectMascot: (mascotId: MascotId) => void;
}

export function createMascotSelectionScreenModel(
  viewModel: MascotSelectionViewModel,
  actions: MascotSelectionScreenActions
) {
  return {
    profileDisplayName: viewModel.profileDisplayName,
    mascots: viewModel.mascots.map((mascot) => ({
      id: mascot.id,
      name: mascot.name,
      idleAsset: mascot.idleAsset,
      happyAsset: mascot.happyAsset,
      isSelected: mascot.isSelected,
      onPress: () => actions.onSelectMascot(mascot.id)
    })),
    message: viewModel.message
  };
}
