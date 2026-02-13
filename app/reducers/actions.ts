export type ActionType = IncreaseAgeAction | DecreaseAgeAction | IncreaseXAgeAction;

export const increateAgeAction = (): ActionType => ({ types: 'increase_age' });
export const decreaseAgeAction = (): ActionType => ({ types: 'decrease_age' });
export const increaseXAgeAction = (payload: number): ActionType =>
  ({ types: 'increase_xage', payload }) as { types: 'increase_xage'; payload: number };

type IncreaseAgeAction = { types: 'increase_age' };
type DecreaseAgeAction = { types: 'decrease_age' };
type IncreaseXAgeAction = { types: 'increase_xage'; payload: number };
