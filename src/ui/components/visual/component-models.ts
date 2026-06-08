import type { ExerciseAnswer } from "../../../domain/models/exercise";
import type { ResolvedAsset } from "../../../assets/asset-manager";
import type { VisualTheme } from "../../../theme/theme-config";

export interface MascotViewProps {
  asset: ResolvedAsset;
  mood: "happy" | "thinking" | "encouraging";
}

export interface ProgressBarProps {
  value: number;
  theme: VisualTheme;
}

export interface StarsScoreProps {
  totalStars: number;
  currentExerciseStars: number;
  starAsset: ResolvedAsset;
  theme: VisualTheme;
}

export interface HeartsLivesProps {
  maxHearts: number;
  remainingHearts: number;
  fullHeartAsset: ResolvedAsset;
  emptyHeartAsset: ResolvedAsset;
  theme: VisualTheme;
}

export interface ExerciseCardProps {
  statement: string;
  theme: VisualTheme;
}

export interface AnswerButtonProps {
  answer: ExerciseAnswer;
  isDisabled: boolean;
  theme: VisualTheme;
  onPress: (answer: ExerciseAnswer) => void;
}

export interface FeedbackBubbleProps {
  feedback: string;
  tone: "success" | "encouragement";
  theme: VisualTheme;
}

export interface NextIslandButtonProps {
  isEnabled: boolean;
  theme: VisualTheme;
  onPress: () => void;
}

export interface SkillBadgeProps {
  label: string;
  isUnlocked: boolean;
  theme: VisualTheme;
}

export interface TrailCardProps {
  title: string;
  description: string;
  theme: VisualTheme;
}

export function createMascotView(props: MascotViewProps) {
  return props;
}

export function createProgressBar(props: ProgressBarProps) {
  return props;
}

export function createStarsScore(props: StarsScoreProps) {
  return props;
}

export function createHeartsLives(props: HeartsLivesProps) {
  return props;
}

export function createExerciseCard(props: ExerciseCardProps) {
  return props;
}

export function createAnswerButton(props: AnswerButtonProps) {
  return props;
}

export function createFeedbackBubble(props: FeedbackBubbleProps) {
  return props;
}

export function createNextIslandButton(props: NextIslandButtonProps) {
  return props;
}

export function createSkillBadge(props: SkillBadgeProps) {
  return props;
}

export function createTrailCard(props: TrailCardProps) {
  return props;
}
