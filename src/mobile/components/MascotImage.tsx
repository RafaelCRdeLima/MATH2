import React, { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType
} from "react-native";
import type { ResolvedAsset } from "../../assets/asset-manager";

interface MascotImageProps {
  asset: ResolvedAsset;
  label: string;
  size?: number;
}

export function MascotImage({ asset, label, size = 120 }: MascotImageProps) {
  const bounce = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const shouldBounce = asset.key.includes(".happy") || asset.key.includes(".jump");

    if (!shouldBounce) {
      bounce.setValue(1);
      return;
    }

    Animated.sequence([
      Animated.spring(bounce, {
        toValue: 1.08,
        friction: 3,
        useNativeDriver: true
      }),
      Animated.spring(bounce, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true
      })
    ]).start();
  }, [asset.key, bounce]);

  return (
    <Animated.View style={[styles.frame, { height: size, transform: [{ scale: bounce }], width: size }]}>
      {asset.source !== undefined && asset.type !== "svg" ? (
        <Image
          accessibilityLabel={label}
          resizeMode="contain"
          source={asset.source as ImageSourcePropType}
          style={styles.image}
        />
      ) : (
        <View style={styles.fallbackBadge}>
          <Text style={styles.fallbackEmoji}>{asset.fallbackEmoji}</Text>
          <Text style={styles.fallback}>{asset.fallbackText || label}</Text>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: "center",
    justifyContent: "center"
  },
  image: {
    height: "100%",
    width: "100%"
  },
  fallback: {
    color: "#172033",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center"
  },
  fallbackBadge: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    height: "100%",
    justifyContent: "center",
    padding: 8,
    width: "100%"
  },
  fallbackEmoji: {
    fontSize: 42,
    fontWeight: "900"
  }
});
