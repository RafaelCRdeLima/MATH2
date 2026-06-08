import type { ExerciseSessionViewModel } from "../../presentation/view-models/exercise/exercise-session-view-model";
import type { AssetManager } from "../../assets/asset-manager";

// Tela de teste conceitual. Renderers reais devem transformar este modelo em widgets.
export function createExerciseTestScreenModel(
  viewModel: ExerciseSessionViewModel,
  assetManager: AssetManager
) {
  const theme = viewModel.theme;

  return {
    mascot: {
      asset: assetManager.getMascotAsset(viewModel.mascotId, theme.mascotAssets.defaultAnimation),
      mood: viewModel.mascotMood
    },
    background: assetManager.getBackgroundAsset(theme.sceneAssets.defaultBackground),
    progressBar: {
      value: viewModel.progressRatio
    },
    hearts: {
      maxHearts: viewModel.maxHearts,
      remainingHearts: viewModel.remainingHearts,
      fullHeartAsset: assetManager.getIconAsset(theme.icons.filledHeart),
      emptyHeartAsset: assetManager.getIconAsset(theme.icons.emptyHeart)
    },
    stars: {
      totalStars: viewModel.totalStars,
      currentExerciseStars: viewModel.currentExerciseStars,
      starAsset: assetManager.getIconAsset(theme.icons.star)
    },
    exerciseCard: {
      statement: viewModel.statement
    },
    answers: viewModel.answerOptions.map((answer) => ({
      answer,
      isDisabled: viewModel.canGoNext
    })),
    feedback: viewModel.feedback,
    nextButton: {
      isEnabled: viewModel.canGoNext
    }
  };
}
