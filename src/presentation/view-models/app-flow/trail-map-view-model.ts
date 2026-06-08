import type { AppFlowState } from "../../../application/app-flow/app-flow-controller";

export interface TrailIslandViewModel {
  id: string;
  skillId: string;
  title: string;
  order: number;
  isUnlocked: boolean;
  isCompleted: boolean;
}

export interface TrailOptionViewModel {
  id: string;
  title: string;
  isSelected: boolean;
  isUnlocked: boolean;
  isCompleted: boolean;
}

export interface TrailMapViewModel {
  trailId?: string;
  profileDisplayName?: string;
  selectedMascot?: string;
  trails: TrailOptionViewModel[];
  islands: TrailIslandViewModel[];
  message?: string;
}

export function createTrailMapViewModel(state: AppFlowState): TrailMapViewModel {
  const selectedTrailId = state.selectedTrailId ?? state.islandMap[0]?.pathId;
  const archipelago = state.islandMap.find((item) => item.pathId === selectedTrailId);

  return {
    trailId: selectedTrailId,
    profileDisplayName: state.currentProfile?.displayName,
    selectedMascot: state.currentProfile?.selectedMascot,
    trails: state.islandMap
      .filter(
        (archipelago) =>
          archipelago.pathId === "counting" ||
          archipelago.pathId === "addition" ||
          archipelago.pathId === "subtraction"
      )
      .map((archipelago) => ({
        id: archipelago.pathId,
        title: archipelago.title,
        isSelected: archipelago.pathId === selectedTrailId,
        isUnlocked: archipelago.isUnlocked,
        isCompleted: archipelago.isCompleted
      })),
    islands:
      archipelago?.islands.map((island) => ({
        id: island.id,
        skillId: island.skillId,
        title: island.title,
        order: island.order,
        isUnlocked: island.isUnlocked,
        isCompleted: island.isCompleted
      })) ?? [],
    message: state.message
  };
}
