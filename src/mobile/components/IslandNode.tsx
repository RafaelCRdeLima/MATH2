import React, { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text } from "react-native";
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
  asset,
  theme,
  onPress
}: IslandNodeProps) {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isCompleted) {
      pulse.setValue(1);
      return;
    }

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          duration: 700,
          toValue: 1.04,
          useNativeDriver: true
        }),
        Animated.timing(pulse, {
          duration: 700,
          toValue: 1,
          useNativeDriver: true
        })
      ])
    ).start();
  }, [isCompleted, pulse]);

  return (
    <Animated.View style={{ transform: [{ scale: pulse }] }}>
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
        <Text style={styles.asset}>{isCompleted ? "✓" : asset.fallbackEmoji}</Text>
        <Text style={styles.order}>{isCompleted ? "Done" : order}</Text>
        <Text style={styles.title}>{title}</Text>
      </Pressable>
    </Animated.View>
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
  asset: {
    color: "#172033",
    fontSize: 26,
    fontWeight: "900"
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
