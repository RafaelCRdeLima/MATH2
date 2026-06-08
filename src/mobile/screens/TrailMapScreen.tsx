import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { AssetManager } from "../../assets/asset-manager";
import type { TrailMapViewModel } from "../../presentation/view-models/app-flow/trail-map-view-model";
import type { VisualTheme } from "../../theme/theme-config";
import { IslandMap } from "../components/IslandMap";
import { createNativeTheme } from "../styles/native-theme";

interface TrailMapScreenProps {
  viewModel: TrailMapViewModel;
  assetManager: AssetManager;
  theme: VisualTheme;
  onSelectIsland: (skillId: string) => void;
}

export function TrailMapScreen({
  viewModel,
  assetManager,
  theme,
  onSelectIsland
}: TrailMapScreenProps) {
  const stylesFromTheme = createNativeTheme(theme);

  return (
    <ScrollView contentContainerStyle={stylesFromTheme.screen}>
      <Text style={stylesFromTheme.title}>Counting Islands</Text>
      <Text style={stylesFromTheme.subtitle}>Tap an unlocked island to play.</Text>
      {viewModel.message !== undefined && <Text style={styles.message}>{viewModel.message}</Text>}
      <View style={stylesFromTheme.panel}>
        <Text style={styles.player}>{viewModel.profileDisplayName}</Text>
        <IslandMap
          assetManager={assetManager}
          onSelectIsland={onSelectIsland}
          theme={theme}
          viewModel={viewModel}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  message: {
    color: "#E05252",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 12
  },
  player: {
    color: "#172033",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 10
  }
});
