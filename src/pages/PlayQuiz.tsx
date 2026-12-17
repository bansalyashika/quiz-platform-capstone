import { useState } from "react";
import {
  Alert,
  Button,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { setResult } from "../redux/actions/userActions";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

export default function PlayQuiz() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const fullName = useAppSelector((state) => state.user.fullName);
  const quiz = useAppSelector((state) =>
    state.quiz.quizzes.find((q) => q.id === quizId),
  );

  const [current, setCurrent] = useState(0);
  // questionId -> chosen optionId
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // must enter a name first
  if (!fullName) return <Navigate to="/auth" replace />;

  if (!quiz || quiz.status !== "Active" || quiz.questions.length === 0) {
    return (
      <div className="container play">
        <Alert severity="warning">This quiz is not available to play.</Alert>
      </div>
    );
  }

  const total = quiz.questions.length;
  const question = quiz.questions[current];
  const selected = answers[question.id] ?? "";
  const isLast = current === total - 1;

  const handleNext = () => setCurrent((c) => c + 1);

  const handleSubmit = () => {
    const score = quiz.questions.filter(
      (q) => answers[q.id] === q.correctOptionId,
    ).length;
    dispatch(setResult({ quizTitle: quiz.title, score, total }));
    navigate("/result");
  };

  return (
    <div className="container play">
      <div className="play__card qp-card">
        <div className="play__header text-center">{quiz.title}</div>

        <div className="play__body">
          <p className="play__question">
            {current + 1}. {question.question}
          </p>

          <RadioGroup
            value={selected}
            onChange={(e) =>
              setAnswers((a) => ({ ...a, [question.id]: e.target.value }))
            }
          >
            {question.options.map((opt) => (
              <FormControlLabel
                key={opt.id}
                value={opt.id}
                control={<Radio size="small" />}
                label={opt.text}
                className={`play__option ${selected === opt.id ? "play__option--selected" : ""}`}
              />
            ))}
          </RadioGroup>

          <div className="play__footer d-flex justify-content-between align-items-center">
            <span className="play__count">
              Question {current + 1}
              <span className="play__count-total"> / {total}</span>
            </span>

            {isLast ? (
              <Button
                variant="contained"
                disabled={!selected}
                onClick={handleSubmit}
              >
                Submit
              </Button>
            ) : (
              <Button
                variant="contained"
                disabled={!selected}
                onClick={handleNext}
              >
                Next question
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
