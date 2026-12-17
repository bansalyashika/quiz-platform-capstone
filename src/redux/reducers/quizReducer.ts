import type { UnknownAction } from "redux";
import type { Quiz } from "../../types/quiz";
import { SET_QUIZZES } from "../actionTypes";
import { loadQuizzes } from "../../utils/storage";

export interface QuizState {
  quizzes: Quiz[];
}

const initialState: QuizState = { quizzes: loadQuizzes() };

export default function quizReducer(
  state: QuizState = initialState,
  action: UnknownAction,
): QuizState {
  switch (action.type) {
    case SET_QUIZZES:
      return { ...state, quizzes: action.payload as Quiz[] };
    default:
      return state;
  }
}
