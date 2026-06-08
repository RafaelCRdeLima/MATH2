import React from "react";
import { StyleSheet, View, type DimensionValue } from "react-native";
import type { VisualTheme } from "../../theme/theme-config";

interface ProgressBarProps {
  value: number;
  theme: VisualTheme;
}

export function ProgressBar({ value, theme }: ProgressBarProps) {
  const width = `${Math.max(0, Math.min(1, value)) * 100}%` as DimensionValue;

  return (
    <View style={[styles.track, { backgroundColor: theme.colors.surface }]}>
      <View style={[styles.fill, { backgroundColor: theme.colors.success, width }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    borderRadius: 999,
    height: 18,
    overflow: "hidden",
    width: "100%"
  },
  fill: {
    borderRadius: 999,
    height: "100%"
  }
});
