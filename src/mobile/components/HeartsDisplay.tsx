import React from "react";
import { Image, StyleSheet, View } from "react-native";
import type { ResolvedAsset } from "../../assets/asset-manager";

interface HeartsDisplayProps {
  maxHearts: number;
  remainingHearts: number;
  fullHeartAsset: ResolvedAsset;
  emptyHeartAsset: ResolvedAsset;
}

export function HeartsDisplay({
  maxHearts,
  remainingHearts,
  fullHeartAsset,
  emptyHeartAsset
}: HeartsDisplayProps) {
  return (
    <View style={styles.row}>
      {Array.from({ length: maxHearts }, (_, index) => (
        <Image
          key={index}
          source={{ uri: index < remainingHearts ? fullHeartAsset.path : emptyHeartAsset.path }}
          style={styles.icon}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 6
  },
  icon: {
    height: 28,
    width: 28
  }
});
