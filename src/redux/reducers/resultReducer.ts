import type { UnknownAction } from "redux";
import { SET_RESULT } from "../actionTypes";

export interface ResultState {
  quizTitle: string;
  score: number;
  total: number;
}

// null until a quiz has been submitted
export default function resultReducer(
  state: ResultState | null = null,
  action: UnknownAction,
): ResultState | null {
  switch (action.type) {
    case SET_RESULT:
      return action.payload as ResultState;
    default:
      return state;
  }
}
