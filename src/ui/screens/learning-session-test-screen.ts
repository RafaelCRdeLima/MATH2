import type { ExerciseAnswer } from "../../domain/models/exercise";
import type { AssetManager } from "../../assets/asset-manager";
import type { LearningSessionViewModel } from "../../presentation/view-models/session/learning-session-view-model";

export interface LearningSessionTestScreenActions {
  onSelectAnswer: (answer: ExerciseAnswer) => void;
  onNext: () => void;
  onTryAgain: () => void;
}

// Modelo de tela para testar o fluxo. Toda regra de sessão vem pronta no ViewModel.
export function createLearningSessionTestScreenModel(
  viewModel: LearningSessionViewModel,
  assetManager: AssetManager,
  actions: LearningSessionTestScreenActions
) {
  const theme = viewModel.theme;

  return {
    status: viewModel.status,
    background: assetManager.getBackgroundAsset(theme.sceneAssets.defaultBackground),
    mascot: {
      asset: assetManager.getMascotAsset(viewModel.mascotId, viewModel.mascotAnimation),
      animationHint: viewModel.pendingAnimation
    },
    currentIsland: {
      title: viewModel.islandTitle,
      trailTitle: viewModel.trailTitle
    },
    progressBar: {
      value: viewModel.islandProgressRatio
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
    exercise: {
      statement: viewModel.exerciseStatement,
      answerOptions: viewModel.answerOptions.map((answer) => ({
        answer,
        onPress: () => actions.onSelectAnswer(answer)
      }))
    },
    feedback: viewModel.feedback,
    nextButton: {
      isEnabled: viewModel.canGoNext,
      asset: assetManager.getIconAsset("next"),
      onPress: actions.onNext
    },
    tryAgainButton: {
      isEnabled: viewModel.canTryAgain,
      onPress: actions.onTryAgain
    },
    completionMessage: viewModel.completionMessage,
    encouragementMessage: viewModel.encouragementMessage
  };
}
