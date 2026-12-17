import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateQuiz from "./pages/CreateQuiz";
import MyQuiz from "./pages/MyQuiz";
import Auth from "./pages/Auth";
import PlayQuiz from "./pages/PlayQuiz";
import Result from "./pages/Result";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create-quiz" element={<CreateQuiz />} />
        <Route path="/my-quiz" element={<MyQuiz />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/play-quiz/:quizId" element={<PlayQuiz />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </>
  );
}
