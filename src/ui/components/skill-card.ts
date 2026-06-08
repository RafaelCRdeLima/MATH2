import type { SkillCardViewModel } from "../../presentation/view-models/learning-map-view-model";
import type { AppTheme } from "../theme/tokens";

export interface SkillCardProps {
  skill: SkillCardViewModel;
  theme: AppTheme;
  onSelectSkill: (skillId: string) => void;
}

// Componente conceitual: em React Native/Flutter/etc. este contrato vira a tela real.
export function createSkillCardModel(props: SkillCardProps) {
  return {
    title: props.skill.title,
    subtitle: props.skill.masteryLabel,
    description: props.skill.description,
    disabled: !props.skill.isUnlocked,
    accentColor: props.skill.isRecommended
      ? props.theme.colors.success
      : props.theme.colors.primary
  };
}
