import type { AssetManager } from "../../../assets/asset-manager";
import type { TrailMapViewModel } from "../../../presentation/view-models/app-flow/trail-map-view-model";

export interface TrailMapScreenActions {
  onSelectTrail?: (trailId: string) => void;
  onSelectIsland: (skillId: string) => void;
}

export function createTrailMapScreenModel(
  viewModel: TrailMapViewModel,
  assetManager: AssetManager,
  actions: TrailMapScreenActions
) {
  return {
    trailId: viewModel.trailId,
    trails: viewModel.trails.map((trail) => ({
      ...trail,
      onPress: () => actions.onSelectTrail?.(trail.id)
    })),
    profileDisplayName: viewModel.profileDisplayName,
    selectedMascot: viewModel.selectedMascot,
    islands: viewModel.islands.map((island) => ({
      ...island,
      asset: assetManager.getIconAsset(
        island.isCompleted
          ? "islandCompleted"
          : island.isUnlocked
            ? "islandUnlocked"
            : "islandLocked"
      ),
      onPress: () => actions.onSelectIsland(island.skillId)
    })),
    message: viewModel.message
  };
}
