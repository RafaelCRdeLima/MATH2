import type { MascotId } from "../domain/models/visual/mascot";
import type {
  AssetConfig,
  AssetFile,
  BackgroundAssetId,
  IconAssetId,
  IslandAssetId,
  MascotAnimation
} from "./asset-config";
import { assetConfig } from "./asset-config";

export type AssetCategory = "mascot" | "island" | "background" | "icon";

export interface ResolvedAsset {
  key: string;
  category: AssetCategory;
  path: string;
  type: AssetFile["type"];
  fallbackText: string;
  fallbackEmoji: string;
  isAvailable: boolean;
  source?: unknown;
}

export class AssetManager {
  constructor(
    private readonly config: AssetConfig = assetConfig,
    private readonly localSources: Record<string, unknown> = {}
  ) {}

  getMascotAsset(mascotId: MascotId, animation: MascotAnimation): ResolvedAsset {
    return this.resolve(`mascots.${mascotId}.${animation}`, "mascot", this.config.mascots[mascotId][animation]);
  }

  getIslandAsset(islandId: IslandAssetId): ResolvedAsset {
    return this.resolve(`islands.${islandId}`, "island", this.config.islands[islandId]);
  }

  getBackgroundAsset(backgroundId: BackgroundAssetId): ResolvedAsset {
    return this.resolve(
      `backgrounds.${backgroundId}`,
      "background",
      this.config.backgrounds[backgroundId]
    );
  }

  getIconAsset(iconId: IconAssetId): ResolvedAsset {
    return this.resolve(`icons.${iconId}`, "icon", this.config.icons[iconId]);
  }

  listMascotAnimations(mascotId: MascotId): MascotAnimation[] {
    return Object.keys(this.config.mascots[mascotId]) as MascotAnimation[];
  }

  private resolve(key: string, category: AssetCategory, file: AssetFile): ResolvedAsset {
    const source = this.localSources[key];
    const isAvailable = file.isAvailable && (source !== undefined || file.type === "svg");

    if (!isAvailable && isDevelopment()) {
      console.warn(`Missing visual asset for ${key}. Falling back to text.`);
    }

    return {
      key,
      category,
      path: file.path,
      type: file.type,
      fallbackText: file.fallbackText,
      fallbackEmoji: file.fallbackEmoji,
      isAvailable,
      source
    };
  }
}

function isDevelopment(): boolean {
  return typeof process !== "undefined" && process.env.NODE_ENV !== "production";
}
