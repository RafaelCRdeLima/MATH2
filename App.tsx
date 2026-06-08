import React, { useEffect, useMemo, useRef, useState } from "react";
import { SafeAreaView, StatusBar, Text, View } from "react-native";
import { AppFlowController, type AppFlowState } from "./src/application/app-flow/app-flow-controller";
import { sampleLearningPaths } from "./src/domain/fixtures/learning-paths";
import type { ExerciseAnswer } from "./src/domain/models/exercise";
import type { MascotId } from "./src/domain/models/visual/mascot";
import { ProfileProgressService } from "./src/application/profile/profile-progress-service";
import { InMemoryStorageProvider } from "./src/persistence/in-memory-storage-provider";
import { visualTheme } from "./src/theme/theme-config";
import { createMobileViewModels } from "./src/mobile/adapters/create-mobile-view-models";
import { createExpoAssetManager } from "./src/mobile/adapters/expo-asset-resolver";
import { ProfileSelectionScreen } from "./src/mobile/screens/ProfileSelectionScreen";
import { MascotSelectionScreen } from "./src/mobile/screens/MascotSelectionScreen";
import { TrailMapScreen } from "./src/mobile/screens/TrailMapScreen";
import { LearningSessionScreen } from "./src/mobile/screens/LearningSessionScreen";

export default function App() {
  const assetManager = useMemo(() => createExpoAssetManager(), []);
  const profileCounter = useRef(1);
  const controller = useMemo(
    () =>
      new AppFlowController({
        paths: sampleLearningPaths,
        profileProgressService: new ProfileProgressService(new InMemoryStorageProvider()),
        generateStudentId: () => {
          const childNumber = profileCounter.current;
          profileCounter.current += 1;

          return `mobile-student-${childNumber}`;
        }
      }),
    []
  );
  const [appState, setAppState] = useState<AppFlowState>(controller.getAppState());

  useEffect(() => {
    controller.initializeApp().then(setAppState).catch(() => {
      setAppState({
        status: "NO_PROFILE",
        profiles: [],
        islandMap: [],
        message: "We could not load profiles."
      });
    });
  }, [controller]);

  const viewModels = createMobileViewModels(appState, assetManager, visualTheme);

  async function createProfile(displayName: string) {
    setAppState(await controller.createProfile(displayName));
  }

  async function selectProfile(studentId: string) {
    setAppState(await controller.selectProfile(studentId));
  }

  async function selectMascot(mascotId: MascotId) {
    setAppState(await controller.selectMascot(mascotId));
  }

  function startIsland(skillId: string) {
    setAppState(controller.startIsland(skillId));
  }

  function openTrailMap(trailId: string) {
    setAppState(controller.openTrailMap(trailId));
  }

  function submitAnswer(answer: ExerciseAnswer) {
    setAppState(controller.submitLearningAnswer(answer));
  }

  async function returnToMap() {
    setAppState(await controller.returnToTrailMap());
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: visualTheme.colors.background }}>
      <StatusBar barStyle="dark-content" />
      {viewModels.status === "LOADING" && (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text>Loading...</Text>
        </View>
      )}
      {(viewModels.status === "NO_PROFILE" || viewModels.status === "PROFILE_SELECTION") &&
        viewModels.profileSelection !== undefined && (
          <ProfileSelectionScreen
            onCreateProfile={createProfile}
            onSelectProfile={selectProfile}
            theme={visualTheme}
            viewModel={viewModels.profileSelection}
          />
        )}
      {viewModels.status === "MASCOT_SELECTION" && viewModels.mascotSelection !== undefined && (
        <MascotSelectionScreen
          onSelectMascot={selectMascot}
          theme={visualTheme}
          viewModel={viewModels.mascotSelection}
        />
      )}
      {viewModels.status === "TRAIL_MAP" && viewModels.trailMap !== undefined && (
        <TrailMapScreen
          assetManager={assetManager}
          onSelectIsland={startIsland}
          onSelectTrail={openTrailMap}
          theme={visualTheme}
          viewModel={viewModels.trailMap}
        />
      )}
      {viewModels.status === "LEARNING_SESSION" && viewModels.learningSession !== undefined && (
        <LearningSessionScreen
          assetManager={assetManager}
          onAnswer={submitAnswer}
          onReturnToMap={returnToMap}
          theme={visualTheme}
          viewModel={viewModels.learningSession}
        />
      )}
    </SafeAreaView>
  );
}
