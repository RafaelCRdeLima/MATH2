export interface HeartsState {
  maxHearts: number;
  remainingHearts: number;
  isDepleted: boolean;
}

export class HeartsSystem {
  createInitialState(maxHearts = 3): HeartsState {
    return {
      maxHearts,
      remainingHearts: maxHearts,
      isDepleted: false
    };
  }

  loseHeart(state: HeartsState): HeartsState {
    const remainingHearts = Math.max(0, state.remainingHearts - 1);

    return {
      ...state,
      remainingHearts,
      isDepleted: remainingHearts === 0
    };
  }

  reset(state: HeartsState): HeartsState {
    return this.createInitialState(state.maxHearts);
  }
}
