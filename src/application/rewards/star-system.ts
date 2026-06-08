export interface StarsState {
  totalStars: number;
  currentExerciseStars: number;
}

export class StarSystem {
  createInitialState(): StarsState {
    return {
      totalStars: 0,
      currentExerciseStars: 0
    };
  }

  awardForExercise(state: StarsState, mistakes: number): StarsState {
    const earnedStars = Math.max(1, 3 - mistakes);

    return {
      totalStars: state.totalStars + earnedStars,
      currentExerciseStars: earnedStars
    };
  }
}
