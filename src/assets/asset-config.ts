import type { MascotId } from "../domain/models/visual/mascot";

export type AssetFileType = "png" | "svg" | "gif" | "spritesheet";

export type MascotAnimation = "idle" | "jump" | "happy" | "sad" | "thinking";

export type IslandAssetId = "counting" | "addition" | "subtraction" | "completed";

export type BackgroundAssetId = "ocean" | "forest";

export type IconAssetId =
  | "heartFull"
  | "heartEmpty"
  | "starFull"
  | "islandLocked"
  | "islandUnlocked"
  | "islandCompleted"
  | "next";

export interface AssetFile {
  path: string;
  type: AssetFileType;
  fallbackText: string;
  fallbackEmoji: string;
  isAvailable: boolean;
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
      idle: mascotFile("assets/mascots/capybara/idle.svg", "svg", "Capybara", "C"),
      jump: mascotFile("assets/mascots/capybara/jump.svg", "svg", "Capybara jump", "C"),
      happy: mascotFile("assets/mascots/capybara/happy.svg", "svg", "Happy capybara", "C"),
      sad: mascotFile("assets/mascots/capybara/sad.svg", "svg", "Sad capybara", "C"),
      thinking: mascotFile("assets/mascots/capybara/thinking.svg", "svg", "Thinking capybara", "C")
    },
    cat: {
      idle: mascotFile("assets/mascots/cat/idle.svg", "svg", "Cat", "C"),
      jump: mascotFile("assets/mascots/cat/jump.svg", "svg", "Cat jump", "C"),
      happy: mascotFile("assets/mascots/cat/happy.svg", "svg", "Happy cat", "C"),
      sad: mascotFile("assets/mascots/cat/sad.svg", "svg", "Sad cat", "C"),
      thinking: mascotFile("assets/mascots/cat/thinking.svg", "svg", "Thinking cat", "C")
    },
    dog: {
      idle: mascotFile("assets/mascots/dog/idle.svg", "svg", "Dog", "D"),
      jump: mascotFile("assets/mascots/dog/jump.svg", "svg", "Dog jump", "D"),
      happy: mascotFile("assets/mascots/dog/happy.svg", "svg", "Happy dog", "D"),
      sad: mascotFile("assets/mascots/dog/sad.svg", "svg", "Sad dog", "D"),
      thinking: mascotFile("assets/mascots/dog/thinking.svg", "svg", "Thinking dog", "D")
    },
    dinosaur: {
      idle: mascotFile("assets/mascots/dinosaur/idle.svg", "svg", "Dinosaur", "D"),
      jump: mascotFile("assets/mascots/dinosaur/jump.svg", "svg", "Dinosaur jump", "D"),
      happy: mascotFile("assets/mascots/dinosaur/happy.svg", "svg", "Happy dinosaur", "D"),
      sad: mascotFile("assets/mascots/dinosaur/sad.svg", "svg", "Sad dinosaur", "D"),
      thinking: mascotFile("assets/mascots/dinosaur/thinking.svg", "svg", "Thinking dinosaur", "D")
    },
    robot: {
      idle: mascotFile("assets/mascots/robot/idle.svg", "svg", "Robot", "R"),
      jump: mascotFile("assets/mascots/robot/jump.svg", "svg", "Robot jump", "R"),
      happy: mascotFile("assets/mascots/robot/happy.svg", "svg", "Happy robot", "R"),
      sad: mascotFile("assets/mascots/robot/sad.svg", "svg", "Sad robot", "R"),
      thinking: mascotFile("assets/mascots/robot/thinking.svg", "svg", "Thinking robot", "R")
    }
  },
  islands: {
    counting: assetFile("assets/islands/counting_island.svg", "svg", "Counting island", "1"),
    addition: assetFile("assets/islands/addition_island.svg", "svg", "Addition island", "+"),
    subtraction: assetFile("assets/islands/subtraction_island.svg", "svg", "Subtraction island", "-"),
    completed: assetFile("assets/islands/completed_island.svg", "svg", "Completed island", "✓")
  },
  backgrounds: {
    ocean: assetFile("assets/backgrounds/ocean.svg", "svg", "Ocean", "~"),
    forest: assetFile("assets/backgrounds/forest.svg", "svg", "Forest", "F")
  },
  icons: {
    heartFull: assetFile("assets/icons/heart_full.svg", "svg", "Heart", "♥"),
    heartEmpty: assetFile("assets/icons/heart_empty.svg", "svg", "Empty heart", "♡"),
    starFull: assetFile("assets/icons/star_full.svg", "svg", "Star", "★"),
    islandLocked: assetFile("assets/icons/island_locked.svg", "svg", "Locked island", "🔒"),
    islandUnlocked: assetFile("assets/icons/island_unlocked.svg", "svg", "Unlocked island", "○"),
    islandCompleted: assetFile("assets/icons/island_completed.svg", "svg", "Completed island", "✓"),
    next: assetFile("assets/icons/next.svg", "svg", "Next", "→")
  }
};

function mascotFile(
  path: string,
  type: AssetFileType,
  fallbackText: string,
  fallbackEmoji: string
): AssetFile {
  return assetFile(path, type, fallbackText, fallbackEmoji);
}

function assetFile(
  path: string,
  type: AssetFileType,
  fallbackText: string,
  fallbackEmoji: string
): AssetFile {
  return {
    path,
    type,
    fallbackText,
    fallbackEmoji,
    isAvailable: true
  };
}
