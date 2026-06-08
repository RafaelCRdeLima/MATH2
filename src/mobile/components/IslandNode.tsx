import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import type { ResolvedAsset } from "../../assets/asset-manager";
import type { VisualTheme } from "../../theme/theme-config";

interface IslandNodeProps {
  title: string;
  order: number;
  isUnlocked: boolean;
  isCompleted: boolean;
  asset: ResolvedAsset;
  theme: VisualTheme;
  onPress: () => void;
}

export function IslandNode({
  title,
  order,
  isUnlocked,
  isCompleted,
  theme,
  onPress
}: IslandNodeProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={!isUnlocked}
      onPress={onPress}
      style={[
        styles.node,
        {
          backgroundColor: isCompleted
            ? theme.colors.success
            : isUnlocked
              ? theme.colors.secondary
              : theme.colors.locked
        }
      ]}
    >
      <Text style={styles.order}>{isCompleted ? "✓" : order}</Text>
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  node: {
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 999,
    height: 132,
    justifyContent: "center",
    marginVertical: 14,
    padding: 14,
    width: 132
  },
  order: {
    color: "#172033",
    fontSize: 28,
    fontWeight: "900"
  },
  title: {
    color: "#172033",
    fontSize: 14,
    fontWeight: "800",
    textAlign: "center"
  }
});
