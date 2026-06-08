import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import type { ResolvedAsset } from "../../assets/asset-manager";

interface MascotImageProps {
  asset: ResolvedAsset;
  label: string;
  size?: number;
}

export function MascotImage({ asset, label, size = 120 }: MascotImageProps) {
  return (
    <View style={[styles.frame, { height: size, width: size }]}>
      <Image
        accessibilityLabel={label}
        resizeMode="contain"
        source={{ uri: asset.path }}
        style={styles.image}
      />
      <Text style={styles.fallback}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: "center",
    justifyContent: "center"
  },
  image: {
    height: "100%",
    position: "absolute",
    width: "100%"
  },
  fallback: {
    color: "#172033",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center"
  }
});
