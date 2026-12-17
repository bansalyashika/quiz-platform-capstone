import type { UnknownAction } from "redux";
import { SET_USER } from "../actionTypes";

export interface UserState {
  fullName: string;
}

const initialState: UserState = { fullName: "" };

export default function userReducer(
  state: UserState = initialState,
  action: UnknownAction,
): UserState {
  switch (action.type) {
    case SET_USER:
      return { ...state, fullName: action.payload as string };
    default:
      return state;
  }
}
