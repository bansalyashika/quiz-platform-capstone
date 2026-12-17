import { combineReducers } from "redux";
import userReducer from "./userReducer";
import quizReducer from "./quizReducer";
import resultReducer from "./resultReducer";

const rootReducer = combineReducers({
  user: userReducer,
  quiz: quizReducer,
  result: resultReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
