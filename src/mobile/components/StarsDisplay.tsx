import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import type { ResolvedAsset } from "../../assets/asset-manager";

interface StarsDisplayProps {
  totalStars: number;
  starAsset: ResolvedAsset;
}

export function StarsDisplay({ totalStars, starAsset }: StarsDisplayProps) {
  return (
    <View style={styles.row}>
      <Image source={{ uri: starAsset.path }} style={styles.icon} />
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
  text: {
    color: "#172033",
    fontSize: 20,
    fontWeight: "800"
  }
});
