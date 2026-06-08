import type { LearningPathViewModel } from "../../presentation/view-models/learning-map-view-model";
import type { AppTheme } from "../theme/tokens";

export interface LearningMapScreenProps {
  paths: LearningPathViewModel[];
  theme: AppTheme;
  onSelectSkill: (skillId: string) => void;
}

// Adaptador temporário de UI. A lógica pedagógica chega pronta via ViewModel.
export function createLearningMapScreenModel(props: LearningMapScreenProps) {
  return {
    backgroundColor: props.theme.colors.background,
    sections: props.paths.map((path) => ({
      id: path.id,
      title: path.title,
      description: path.description,
      suggestedAgeLabel: path.suggestedAgeLabel,
      skillIds: path.skills.map((skill) => skill.id)
    }))
  };
}
