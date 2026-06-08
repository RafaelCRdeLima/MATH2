import type { IslandArchipelago } from "../../../application/map/island-map";
import type { ResolvedAsset } from "../../../assets/asset-manager";
import type { VisualTheme } from "../../../theme/theme-config";

export interface IslandMapViewProps {
  archipelagos: IslandArchipelago[];
  theme: VisualTheme;
  onSelectIsland: (skillId: string) => void;
}

export interface TrailIslandNodeProps {
  id: string;
  title: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  lockedAsset: ResolvedAsset;
  unlockedAsset: ResolvedAsset;
  theme: VisualTheme;
  onPress: () => void;
}

export function createIslandMapView(props: IslandMapViewProps) {
  return {
    archipelagos: props.archipelagos,
    backgroundColor: props.theme.colors.background
  };
}

export function createTrailIslandNode(props: TrailIslandNodeProps) {
  return {
    id: props.id,
    title: props.title,
    asset: props.isUnlocked ? props.unlockedAsset : props.lockedAsset,
    isDisabled: !props.isUnlocked,
    isCompleted: props.isCompleted
  };
}
