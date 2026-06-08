import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { AssetManager } from "../../assets/asset-manager";
import type { TrailMapViewModel } from "../../presentation/view-models/app-flow/trail-map-view-model";
import type { VisualTheme } from "../../theme/theme-config";
import { IslandMap } from "../components/IslandMap";
import { createNativeTheme } from "../styles/native-theme";

interface TrailMapScreenProps {
  viewModel: TrailMapViewModel;
  assetManager: AssetManager;
  theme: VisualTheme;
  onSelectTrail: (trailId: string) => void;
  onSelectIsland: (skillId: string) => void;
}

export function TrailMapScreen({
  viewModel,
  assetManager,
  theme,
  onSelectTrail,
  onSelectIsland
}: TrailMapScreenProps) {
  const stylesFromTheme = createNativeTheme(theme);

  return (
    <ScrollView contentContainerStyle={stylesFromTheme.screen}>
      <Text style={stylesFromTheme.title}>Counting Islands</Text>
      <Text style={stylesFromTheme.subtitle}>Choose a trail and tap an unlocked island.</Text>
      <View style={styles.trailTabs}>
        {viewModel.trails.map((trail) => (
          <Pressable
            disabled={!trail.isUnlocked}
            key={trail.id}
            onPress={() => onSelectTrail(trail.id)}
            style={[
              styles.trailTab,
              {
                backgroundColor: trail.isSelected
                  ? theme.colors.primary
                  : trail.isUnlocked
                    ? theme.colors.surface
                    : theme.colors.locked
              }
            ]}
          >
            <Text
              style={[
                styles.trailTabText,
                { color: trail.isSelected ? "#FFFFFF" : theme.colors.text }
              ]}
            >
              {trail.title}
            </Text>
          </Pressable>
        ))}
      </View>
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
  },
  trailTab: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12
  },
  trailTabs: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 14
  },
  trailTabText: {
    fontSize: 18,
    fontWeight: "900"
  }
});
