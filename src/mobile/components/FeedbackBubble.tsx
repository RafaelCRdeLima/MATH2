import React from "react";
import { StyleSheet, Text, View } from "react-native";
import type { VisualTheme } from "../../theme/theme-config";

interface FeedbackBubbleProps {
  message?: string;
  theme: VisualTheme;
}

export function FeedbackBubble({ message, theme }: FeedbackBubbleProps) {
  if (message === undefined) {
    return null;
  }

  return (
    <View style={[styles.bubble, { backgroundColor: theme.colors.surface }]}>
      <Text style={[styles.text, { color: theme.colors.text }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    borderRadius: 18,
    marginVertical: 10,
    padding: 14
  },
  text: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center"
  }
});
