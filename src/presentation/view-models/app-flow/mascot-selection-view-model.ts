import type { AssetManager, ResolvedAsset } from "../../../assets/asset-manager";
import { MascotManager } from "../../../application/mascots/mascot-manager";
import type { AppFlowState } from "../../../application/app-flow/app-flow-controller";
import type { MascotId } from "../../../domain/models/visual/mascot";

export interface MascotOptionViewModel {
  id: MascotId;
  name: string;
  idleAsset: ResolvedAsset;
  happyAsset: ResolvedAsset;
  isSelected: boolean;
}

export interface MascotSelectionViewModel {
  profileDisplayName?: string;
  mascots: MascotOptionViewModel[];
  message?: string;
}

export function createMascotSelectionViewModel(
  state: AppFlowState,
  assetManager: AssetManager
): MascotSelectionViewModel {
  const mascotManager = new MascotManager(state.currentProfile?.selectedMascot);

  return {
    profileDisplayName: state.currentProfile?.displayName,
    mascots: mascotManager.listMascots().map((mascot) => ({
      id: mascot.id,
      name: mascot.name,
      idleAsset: assetManager.getMascotAsset(mascot.id, "idle"),
      happyAsset: assetManager.getMascotAsset(mascot.id, "happy"),
      isSelected: state.currentProfile?.selectedMascot === mascot.id
    })),
    message: state.message
  };
}
