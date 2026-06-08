import type { MascotId } from "../domain/models/visual/mascot";

export type AssetFileType = "png" | "svg" | "gif" | "spritesheet";

export type MascotAnimation = "idle" | "jump" | "happy" | "sad";

export type IslandAssetId = "counting" | "addition" | "subtraction";

export type BackgroundAssetId = "ocean" | "forest";

export type IconAssetId =
  | "heartFull"
  | "heartEmpty"
  | "starFull"
  | "islandLocked"
  | "islandUnlocked"
  | "next";

export interface AssetFile {
  path: string;
  type: AssetFileType;
}

export type MascotAssetSet = Record<MascotAnimation, AssetFile>;

export interface AssetConfig {
  mascots: Record<MascotId, MascotAssetSet>;
  islands: Record<IslandAssetId, AssetFile>;
  backgrounds: Record<BackgroundAssetId, AssetFile>;
  icons: Record<IconAssetId, AssetFile>;
}

export const assetConfig: AssetConfig = {
  mascots: {
    capybara: {
      idle: { path: "assets/mascots/capybara/idle.gif", type: "gif" },
      jump: { path: "assets/mascots/capybara/jump.gif", type: "gif" },
      happy: { path: "assets/mascots/capybara/happy.gif", type: "gif" },
      sad: { path: "assets/mascots/capybara/sad.gif", type: "gif" }
    },
    cat: {
      idle: { path: "assets/mascots/cat/idle.gif", type: "gif" },
      jump: { path: "assets/mascots/cat/jump.gif", type: "gif" },
      happy: { path: "assets/mascots/cat/happy.gif", type: "gif" },
      sad: { path: "assets/mascots/cat/sad.gif", type: "gif" }
    },
    dog: {
      idle: { path: "assets/mascots/dog/idle.gif", type: "gif" },
      jump: { path: "assets/mascots/dog/jump.gif", type: "gif" },
      happy: { path: "assets/mascots/dog/happy.gif", type: "gif" },
      sad: { path: "assets/mascots/dog/sad.gif", type: "gif" }
    },
    dinosaur: {
      idle: { path: "assets/mascots/dinosaur/idle.gif", type: "gif" },
      jump: { path: "assets/mascots/dinosaur/jump.gif", type: "gif" },
      happy: { path: "assets/mascots/dinosaur/happy.gif", type: "gif" },
      sad: { path: "assets/mascots/dinosaur/sad.gif", type: "gif" }
    },
    robot: {
      idle: { path: "assets/mascots/robot/idle.gif", type: "gif" },
      jump: { path: "assets/mascots/robot/jump.gif", type: "gif" },
      happy: { path: "assets/mascots/robot/happy.gif", type: "gif" },
      sad: { path: "assets/mascots/robot/sad.gif", type: "gif" }
    }
  },
  islands: {
    counting: { path: "assets/islands/counting_island.png", type: "png" },
    addition: { path: "assets/islands/addition_island.png", type: "png" },
    subtraction: { path: "assets/islands/subtraction_island.png", type: "png" }
  },
  backgrounds: {
    ocean: { path: "assets/backgrounds/ocean.png", type: "png" },
    forest: { path: "assets/backgrounds/forest.png", type: "png" }
  },
  icons: {
    heartFull: { path: "assets/icons/heart_full.png", type: "png" },
    heartEmpty: { path: "assets/icons/heart_empty.png", type: "png" },
    starFull: { path: "assets/icons/star_full.png", type: "png" },
    islandLocked: { path: "assets/icons/island_locked.svg", type: "svg" },
    islandUnlocked: { path: "assets/icons/island_unlocked.svg", type: "svg" },
    next: { path: "assets/icons/next.svg", type: "svg" }
  }
};
