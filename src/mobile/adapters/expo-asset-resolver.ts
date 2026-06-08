import { AssetManager } from "../../assets/asset-manager";

export type ExpoLocalAssetSources = Record<string, unknown>;

// Registre PNG/GIF locais aqui usando chaves semanticas:
// "icons.heartFull": require("../../../assets/icons/heart_full.png")
// "mascots.capybara.happy": require("../../../assets/mascots/capybara/happy.gif")
//
// Os placeholders atuais sao SVG e usam fallback visual sem quebrar o app.
export const expoLocalAssetSources: ExpoLocalAssetSources = {};

export function createExpoAssetManager(
  localSources: ExpoLocalAssetSources = expoLocalAssetSources
): AssetManager {
  return new AssetManager(undefined, localSources);
}
