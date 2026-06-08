import type { VisualTheme } from "../../theme/theme-config";

export function createNativeTheme(theme: VisualTheme) {
  return {
    screen: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.lg
    },
    title: {
      color: theme.colors.text,
      fontSize: 28,
      fontWeight: "800" as const,
      marginBottom: theme.spacing.md
    },
    subtitle: {
      color: theme.colors.mutedText,
      fontSize: 18,
      marginBottom: theme.spacing.md
    },
    panel: {
      backgroundColor: theme.colors.surface,
      borderRadius: 18,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md
    }
  };
}
