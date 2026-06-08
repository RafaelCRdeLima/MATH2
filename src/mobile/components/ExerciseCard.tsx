import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { VisualTheme } from "../../theme/theme-config";

interface ExerciseCardProps {
  statement?: string;
  theme: VisualTheme;
}

export function ExerciseCard({ statement, theme }: ExerciseCardProps) {
  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
      <Text style={[styles.statement, { color: theme.colors.text }]}>
        {statement ?? "Ready for the next island?"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    marginVertical: 16,
    padding: 22
  },
  statement: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center"
  }
});
