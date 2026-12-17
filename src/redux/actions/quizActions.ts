import type { UnknownAction } from "redux";
import type { ThunkAction } from "redux-thunk";
import { SET_QUIZZES } from "../actionTypes";
import type { RootState } from "../reducers";
import type { Quiz } from "../../types/quiz";
import { persistQuizzes } from "../../utils/storage";

export type AppThunk = ThunkAction<void, RootState, undefined, UnknownAction>;

// saves to localStorage and updates the store
const commit =
  (quizzes: Quiz[]): AppThunk =>
  (dispatch) => {
    persistQuizzes(quizzes);
    dispatch({ type: SET_QUIZZES, payload: quizzes });
  };

export const addQuiz =
  (quiz: Quiz): AppThunk =>
  (dispatch, getState) => {
    dispatch(commit([...getState().quiz.quizzes, quiz]));
  };

export const deleteQuiz =
  (id: string): AppThunk =>
  (dispatch, getState) => {
    dispatch(commit(getState().quiz.quizzes.filter((q) => q.id !== id)));
  };

export const updateQuiz =
  (updated: Quiz): AppThunk =>
  (dispatch, getState) => {
    dispatch(
      commit(
        getState().quiz.quizzes.map((q) => (q.id === updated.id ? updated : q)),
      ),
    );
  };

export const toggleQuizStatus =
  (id: string): AppThunk =>
  (dispatch, getState) => {
    dispatch(
      commit(
        getState().quiz.quizzes.map((q) =>
          q.id === id
            ? { ...q, status: q.status === "Active" ? "Inactive" : "Active" }
            : q,
        ),
      ),
    );
  };
