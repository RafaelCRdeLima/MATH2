import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import type { ExerciseAnswer } from "../../domain/models/exercise";
import type { VisualTheme } from "../../theme/theme-config";

interface AnswerOptionButtonProps {
  answer: ExerciseAnswer;
  theme: VisualTheme;
  onPress: (answer: ExerciseAnswer) => void;
}

export function AnswerOptionButton({ answer, theme, onPress }: AnswerOptionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(answer)}
      style={[styles.button, { backgroundColor: theme.colors.secondary }]}
    >
      <Text style={[styles.text, { color: theme.colors.text }]}>{String(answer)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: 18,
    minHeight: 62,
    justifyContent: "center",
    marginBottom: 12,
    padding: 14
  },
  text: {
    fontSize: 24,
    fontWeight: "900"
  }
});
