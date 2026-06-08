import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { AssetManager } from "../../assets/asset-manager";
import type { ExerciseAnswer } from "../../domain/models/exercise";
import type { LearningSessionViewModel } from "../../presentation/view-models/session/learning-session-view-model";
import type { VisualTheme } from "../../theme/theme-config";
import { AnswerOptionButton } from "../components/AnswerOptionButton";
import { ExerciseCard } from "../components/ExerciseCard";
import { FeedbackBubble } from "../components/FeedbackBubble";
import { HeartsDisplay } from "../components/HeartsDisplay";
import { MascotImage } from "../components/MascotImage";
import { PrimaryButton } from "../components/PrimaryButton";
import { ProgressBar } from "../components/ProgressBar";
import { StarsDisplay } from "../components/StarsDisplay";
import { createNativeTheme } from "../styles/native-theme";

interface LearningSessionScreenProps {
  viewModel: LearningSessionViewModel;
  assetManager: AssetManager;
  theme: VisualTheme;
  onAnswer: (answer: ExerciseAnswer) => void;
  onReturnToMap: () => void;
}

export function LearningSessionScreen({
  viewModel,
  assetManager,
  theme,
  onAnswer,
  onReturnToMap
}: LearningSessionScreenProps) {
  const stylesFromTheme = createNativeTheme(theme);

  return (
    <ScrollView contentContainerStyle={stylesFromTheme.screen}>
      <View style={styles.topBar}>
        <HeartsDisplay
          emptyHeartAsset={assetManager.getIconAsset(theme.icons.emptyHeart)}
          fullHeartAsset={assetManager.getIconAsset(theme.icons.filledHeart)}
          maxHearts={viewModel.maxHearts}
          remainingHearts={viewModel.remainingHearts}
        />
        <StarsDisplay
          starAsset={assetManager.getIconAsset(theme.icons.star)}
          totalStars={viewModel.totalStars}
        />
      </View>
      <ProgressBar theme={theme} value={viewModel.islandProgressRatio} />
      <View style={styles.mascotWrap}>
        <MascotImage
          asset={assetManager.getMascotAsset(viewModel.mascotId, viewModel.mascotAnimation)}
          label={viewModel.mascotId}
          size={120}
        />
      </View>
      <Text style={styles.islandTitle}>{viewModel.islandTitle}</Text>
      <ExerciseCard statement={viewModel.exerciseStatement} theme={theme} />
      {viewModel.answerOptions.map((answer) => (
        <AnswerOptionButton
          answer={answer}
          key={String(answer)}
          onPress={onAnswer}
          theme={theme}
        />
      ))}
      <FeedbackBubble message={viewModel.feedback} theme={theme} />
      {viewModel.completionMessage !== undefined && (
        <Text style={styles.completion}>{viewModel.completionMessage}</Text>
      )}
      {viewModel.encouragementMessage !== undefined && (
        <Text style={styles.completion}>{viewModel.encouragementMessage}</Text>
      )}
      <PrimaryButton
        label={viewModel.status === "COMPLETED" ? "Back to map" : "Next"}
        onPress={onReturnToMap}
        theme={theme}
        disabled={viewModel.status === "IN_PROGRESS"}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  completion: {
    color: "#172033",
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 14,
    textAlign: "center"
  },
  islandTitle: {
    color: "#172033",
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center"
  },
  mascotWrap: {
    alignItems: "center",
    marginVertical: 16
  },
  topBar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16
  }
});
