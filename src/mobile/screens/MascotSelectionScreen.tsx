import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { MascotId } from "../../domain/models/visual/mascot";
import type { MascotSelectionViewModel } from "../../presentation/view-models/app-flow/mascot-selection-view-model";
import type { VisualTheme } from "../../theme/theme-config";
import { MascotImage } from "../components/MascotImage";
import { createNativeTheme } from "../styles/native-theme";

interface MascotSelectionScreenProps {
  viewModel: MascotSelectionViewModel;
  theme: VisualTheme;
  onSelectMascot: (mascotId: MascotId) => void;
}

export function MascotSelectionScreen({
  viewModel,
  theme,
  onSelectMascot
}: MascotSelectionScreenProps) {
  const stylesFromTheme = createNativeTheme(theme);

  return (
    <ScrollView contentContainerStyle={stylesFromTheme.screen}>
      <Text style={stylesFromTheme.title}>Pick a mascot</Text>
      <Text style={stylesFromTheme.subtitle}>{viewModel.profileDisplayName}, choose a friend.</Text>
      <View style={styles.grid}>
        {viewModel.mascots.map((mascot) => (
          <Pressable
            key={mascot.id}
            onPress={() => onSelectMascot(mascot.id)}
            style={[
              styles.card,
              {
                backgroundColor: mascot.isSelected
                  ? theme.colors.secondary
                  : theme.colors.surface
              }
            ]}
          >
            <MascotImage asset={mascot.happyAsset} label={mascot.name} size={110} />
            <Text style={styles.name}>{mascot.name}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    borderRadius: 18,
    marginBottom: 14,
    padding: 14,
    width: "48%"
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },
  name: {
    color: "#172033",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 8
  }
});
