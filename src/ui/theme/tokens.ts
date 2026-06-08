import type { VisualTheme } from "../../theme/theme-config";
import { visualTheme } from "../../theme/theme-config";

export type AppTheme = VisualTheme & {
  radii: {
    sm: number;
    md: number;
  };
};

export const defaultTheme: AppTheme = {
  ...visualTheme,
  radii: {
    sm: 4,
    md: 8
  }
};
