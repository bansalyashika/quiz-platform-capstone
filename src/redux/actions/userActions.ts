import { SET_USER, SET_RESULT } from "../actionTypes";
import type { ResultState } from "../reducers/resultReducer";

export const setFullName = (fullName: string) => ({
  type: SET_USER,
  payload: fullName,
});

export const setResult = (result: ResultState) => ({
  type: SET_RESULT,
  payload: result,
});
