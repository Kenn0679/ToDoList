import { ActionType } from './actions';

export const initialState = { age: 20 };

const reducer = (state: typeof initialState, action: ActionType) => {
  if (action.types === 'increase_age') {
    return { age: state.age + 1 };
  } else if (action.types === 'decrease_age') {
    return { age: state.age - 1 };
  } else if (action.types === 'increase_xage') {
    return { age: state.age + action.payload };
  }
  return state;
};

export default reducer;
