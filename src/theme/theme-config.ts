import type { MascotId } from "../domain/models/visual/mascot";
import type { BackgroundAssetId, IconAssetId } from "../assets/asset-config";

export interface ColorPalette {
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  primary: string;
  secondary: string;
  success: string;
  error: string;
  warning: string;
  locked: string;
}

export interface Typography {
  headingFont: string;
  bodyFont: string;
  headingSize: number;
  bodySize: number;
}

export interface Spacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export interface Icons {
  filledHeart: IconAssetId;
  emptyHeart: IconAssetId;
  star: IconAssetId;
  lockedIsland: IconAssetId;
  unlockedIsland: IconAssetId;
  completedIsland: IconAssetId;
}

export interface MascotAssets {
  selectedMascot: MascotId;
  defaultAnimation: "idle" | "jump" | "happy" | "sad" | "thinking";
}

export interface SceneAssets {
  defaultBackground: BackgroundAssetId;
}

export interface VisualTheme {
  name: string;
  mascot: MascotId;
  primaryColor: string;
  secondaryColor: string;
  successColor: string;
  errorColor: string;
  islandMapEnabled: boolean;
  starsEnabled: boolean;
  heartsEnabled: boolean;
  colors: ColorPalette;
  typography: Typography;
  spacing: Spacing;
  icons: Icons;
  mascotAssets: MascotAssets;
  sceneAssets: SceneAssets;
}

export type ThemeConfig = VisualTheme;

export const visualTheme: VisualTheme = {
  name: "playful-islands",
  mascot: "capybara",
  primaryColor: "#2F6FED",
  secondaryColor: "#FFB84D",
  successColor: "#20A66B",
  errorColor: "#E05252",
  islandMapEnabled: true,
  starsEnabled: true,
  heartsEnabled: true,
  colors: {
    background: "#F4FAFF",
    surface: "#FFFFFF",
    text: "#172033",
    mutedText: "#5C667A",
    primary: "#2F6FED",
    secondary: "#FFB84D",
    success: "#20A66B",
    error: "#E05252",
    warning: "#F59E0B",
    locked: "#8A94A6"
  },
  typography: {
    headingFont: "System Rounded",
    bodyFont: "System",
    headingSize: 24,
    bodySize: 16
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32
  },
  icons: {
    filledHeart: "heartFull",
    emptyHeart: "heartEmpty",
    star: "starFull",
    lockedIsland: "islandLocked",
    unlockedIsland: "islandUnlocked",
    completedIsland: "islandCompleted"
  },
  mascotAssets: {
    selectedMascot: "capybara",
    defaultAnimation: "idle"
  },
  sceneAssets: {
    defaultBackground: "ocean"
  }
};
