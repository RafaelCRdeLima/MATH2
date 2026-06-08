import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text } from "react-native";
import type { VisualTheme } from "../../theme/theme-config";

interface FeedbackBubbleProps {
  message?: string;
  theme: VisualTheme;
}

export function FeedbackBubble({ message, theme }: FeedbackBubbleProps) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (message === undefined) {
      opacity.setValue(0);
      return;
    }

    Animated.timing(opacity, {
      duration: 220,
      toValue: 1,
      useNativeDriver: true
    }).start();
  }, [message, opacity]);

  if (message === undefined) {
    return null;
  }

  return (
    <Animated.View style={[styles.bubble, { backgroundColor: theme.colors.surface, opacity }]}>
      <Text style={[styles.text, { color: theme.colors.text }]}>{message}</Text>
    </Animated.View>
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
