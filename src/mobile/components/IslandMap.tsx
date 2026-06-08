import React from "react";
import { View } from "react-native";
import type { AssetManager } from "../../assets/asset-manager";
import type { TrailMapViewModel } from "../../presentation/view-models/app-flow/trail-map-view-model";
import type { VisualTheme } from "../../theme/theme-config";
import { IslandNode } from "./IslandNode";

interface IslandMapProps {
  viewModel: TrailMapViewModel;
  assetManager: AssetManager;
  theme: VisualTheme;
  onSelectIsland: (skillId: string) => void;
}

export function IslandMap({ viewModel, assetManager, theme, onSelectIsland }: IslandMapProps) {
  return (
    <View>
      {viewModel.islands.map((island) => (
        <IslandNode
          key={island.id}
          asset={assetManager.getIconAsset(
            island.isCompleted
              ? "islandCompleted"
              : island.isUnlocked
                ? "islandUnlocked"
                : "islandLocked"
          )}
          isCompleted={island.isCompleted}
          isUnlocked={island.isUnlocked}
          onPress={() => onSelectIsland(island.skillId)}
          order={island.order}
          theme={theme}
          title={island.title}
        />
      ))}
    </View>
  );
}
