import React from "react";
import { Image, StyleSheet, Text, View, type ImageSourcePropType } from "react-native";
import type { ResolvedAsset } from "../../assets/asset-manager";

interface StarsDisplayProps {
  totalStars: number;
  starAsset: ResolvedAsset;
}

export function StarsDisplay({ totalStars, starAsset }: StarsDisplayProps) {
  return (
    <View style={styles.row}>
      {starAsset.source !== undefined && starAsset.type !== "svg" ? (
        <Image source={starAsset.source as ImageSourcePropType} style={styles.icon} />
      ) : (
        <Text style={styles.fallback}>{starAsset.fallbackEmoji}</Text>
      )}
      <Text style={styles.text}>{totalStars}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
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
  },
  text: {
    color: "#172033",
    fontSize: 20,
    fontWeight: "800"
  }
});
