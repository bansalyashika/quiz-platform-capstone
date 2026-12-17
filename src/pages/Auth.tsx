import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { setFullName } from "../redux/actions/userActions";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

export default function Auth() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const quizzes = useAppSelector((state) => state.quiz.quizzes);
  const savedName = useAppSelector((state) => state.user.fullName);

  // only quizzes that are Active and have at least one question can be played
  const playable = quizzes.filter(
    (q) => q.status === "Active" && q.questions.length > 0,
  );

  const [quizId, setQuizId] = useState("");
  const [name, setName] = useState(savedName);
  const [error, setError] = useState("");

  const selected = playable.find((q) => q.id === quizId) ?? playable[0];

  const handleStart = () => {
    const trimmed = name.trim();
    if (trimmed.length < 5 || trimmed.length > 50) {
      setError("Full name must be between 5 and 50 characters");
      return;
    }
    if (!selected) return;
    dispatch(setFullName(trimmed));
    navigate(`/play-quiz/${selected.id}`);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8, mb: 6 }}>
      <Paper elevation={0} sx={{ p: { xs: 2, sm: 4 } }}>
        {!selected ? (
          <Alert severity="info">
            No active quiz available. Create a quiz, or turn one Active on the
            My Quizes page.
          </Alert>
        ) : (
          <>
            {playable.length > 1 && (
              <TextField
                select
                fullWidth
                size="small"
                label="Choose a quiz"
                value={selected.id}
                onChange={(e) => setQuizId(e.target.value)}
                sx={{ mb: 3 }}
              >
                {playable.map((q) => (
                  <MenuItem key={q.id} value={q.id}>
                    {q.title}
                  </MenuItem>
                ))}
              </TextField>
            )}

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {selected.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{ mt: 1, mb: 3, whiteSpace: "pre-wrap" }}
            >
              {selected.description || "Test your knowledge with this quiz."}
            </Typography>

            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              Enter your name
            </Typography>
            <TextField
              fullWidth
              size="small"
              name="fullName"
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && handleStart()}
              error={!!error}
              helperText={error}
              sx={{ mt: 0.5 }}
            />

            <Box sx={{ mt: 3 }}>
              <Button variant="contained" onClick={handleStart}>
                Start Quiz
              </Button>
            </Box>
          </>
        )}
      </Paper>
    </Container>
  );
}
