import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  FormControlLabel,
  Paper,
  Radio,
  RadioGroup,
  Typography,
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
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Alert severity="warning">This quiz is not available to play.</Alert>
      </Container>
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
    <Container maxWidth="sm" sx={{ mt: 6, mb: 6 }}>
      <Paper elevation={0}>
        <Box
          sx={{
            p: 1.5,
            textAlign: "center",
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            {quiz.title}
          </Typography>
        </Box>

        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 2 }}>
            {current + 1}. {question.question}
          </Typography>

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
                sx={{
                  m: 0,
                  mb: 1,
                  px: 1,
                  borderRadius: 1,
                  bgcolor: selected === opt.id ? "#e8f0fe" : "#f5f6f8",
                }}
              />
            ))}
          </RadioGroup>

          <Box
            sx={{
              mt: 3,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              Question {current + 1}
              <Typography
                component="span"
                variant="caption"
                color="text.secondary"
              >
                {" "}
                / {total}
              </Typography>
            </Typography>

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
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
