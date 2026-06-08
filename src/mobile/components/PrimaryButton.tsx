import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import type { VisualTheme } from "../../theme/theme-config";

interface PrimaryButtonProps {
  label: string;
  theme: VisualTheme;
  onPress: () => void;
  disabled?: boolean;
}

export function PrimaryButton({ label, theme, onPress, disabled = false }: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: disabled ? theme.colors.locked : theme.colors.primary
        }
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: 16,
    minHeight: 56,
    justifyContent: "center",
    paddingHorizontal: 18,
    paddingVertical: 12
  },
  label: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800"
  }
});
