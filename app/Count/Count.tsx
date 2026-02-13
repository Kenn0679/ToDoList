import React, { useReducer, useState } from 'react';
import { decreaseAgeAction, increaseXAgeAction, increateAgeAction } from '~/reducers/actions';
import reducer, { initialState } from '~/reducers/reducer';

export default function Count() {
  // const [age, setAge] = useState<{ age: number }>({ age: 20 });
  // reducer là một hàm nhận vào state hiện tại và action, trả về state mới
  // useReducer trả về một mảng gồm state hiện tại và hàm dispatch để gửi action
  const [state, dispatch] = useReducer(reducer, initialState);

  const increaseAge = () => {
    dispatch(increateAgeAction());
  };

  const decreaseAge = () => {
    dispatch(decreaseAgeAction());
  };

  const increaseXAge = (value: number) => {
    dispatch(increaseXAgeAction(value));
  };

  return (
    <>
      <button onClick={decreaseAge} style={{ color: 'red' }}>
        Decrease age
      </button>
      <p>{state.age}</p>
      <button onClick={increaseAge} style={{ color: 'green' }}>
        Increase age
      </button>
    </>
  );
}
