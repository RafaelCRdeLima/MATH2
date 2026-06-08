import React from "react";
import { Image, StyleSheet, Text, View, type ImageSourcePropType } from "react-native";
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
        <AssetIcon
          asset={index < remainingHearts ? fullHeartAsset : emptyHeartAsset}
          key={index}
        />
      ))}
    </View>
  );
}

function AssetIcon({ asset }: { asset: ResolvedAsset }) {
  if (asset.source !== undefined && asset.type !== "svg") {
    return <Image source={asset.source as ImageSourcePropType} style={styles.icon} />;
  }

  return <Text style={styles.fallback}>{asset.fallbackEmoji}</Text>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 6
  },
  icon: {
    height: 28,
    width: 28
  },
  fallback: {
    color: "#172033",
    fontSize: 28,
    fontWeight: "900",
    lineHeight: 30
  }
});
