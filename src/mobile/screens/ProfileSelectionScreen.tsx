import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import type { ProfileSelectionViewModel } from "../../presentation/view-models/app-flow/profile-selection-view-model";
import type { VisualTheme } from "../../theme/theme-config";
import { PrimaryButton } from "../components/PrimaryButton";
import { createNativeTheme } from "../styles/native-theme";

interface ProfileSelectionScreenProps {
  viewModel: ProfileSelectionViewModel;
  theme: VisualTheme;
  onCreateProfile: (displayName: string) => void;
  onSelectProfile: (studentId: string) => void;
}

export function ProfileSelectionScreen({
  viewModel,
  theme,
  onCreateProfile,
  onSelectProfile
}: ProfileSelectionScreenProps) {
  const stylesFromTheme = createNativeTheme(theme);
  const [displayName, setDisplayName] = useState("");

  return (
    <ScrollView contentContainerStyle={stylesFromTheme.screen}>
      <Text style={stylesFromTheme.title}>Math Islands</Text>
      <Text style={stylesFromTheme.subtitle}>Choose your profile or start a new adventure.</Text>

      {viewModel.profiles.map((profile) => (
        <View key={profile.studentId} style={stylesFromTheme.panel}>
          <Text style={styles.profileName}>{profile.displayName}</Text>
          <Text style={styles.profileMeta}>Stars: {profile.totalStars}</Text>
          <PrimaryButton
            label="Play"
            onPress={() => onSelectProfile(profile.studentId)}
            theme={theme}
          />
        </View>
      ))}

      <View style={stylesFromTheme.panel}>
        <Text style={styles.sectionTitle}>New profile</Text>
        <TextInput
          onChangeText={setDisplayName}
          placeholder="Name"
          style={styles.input}
          value={displayName}
        />
        <PrimaryButton
          disabled={displayName.trim().length === 0}
          label="Create"
          onPress={() => onCreateProfile(displayName.trim())}
          theme={theme}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#FFFFFF",
    borderColor: "#D8E2F0",
    borderRadius: 14,
    borderWidth: 2,
    fontSize: 20,
    marginBottom: 14,
    minHeight: 54,
    paddingHorizontal: 14
  },
  profileMeta: {
    color: "#5C667A",
    fontSize: 16,
    marginBottom: 12
  },
  profileName: {
    color: "#172033",
    fontSize: 22,
    fontWeight: "900"
  },
  sectionTitle: {
    color: "#172033",
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 12
  }
});
