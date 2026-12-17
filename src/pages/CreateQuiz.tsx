import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import QuestionTypeModal from "../components/QuestionTypeModal";
import QuizForm from "../components/QuizForm";
import { addQuiz } from "../redux/actions/quizActions";
import { useAppDispatch } from "../redux/hooks";
import type { QuestionType } from "../types/quiz";
import {
  draftToQuiz,
  newDraftQuiz,
  validateQuiz,
  type QuizErrors,
} from "../utils/draft";

export default function CreateQuiz() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [type, setType] = useState<QuestionType | null>(null);
  const [draft, setDraft] = useState(newDraftQuiz);
  const [errors, setErrors] = useState<QuizErrors | null>(null);
  const [successOpen, setSuccessOpen] = useState(false);

  const handleSave = () => {
    const found = validateQuiz(draft);
    setErrors(found);
    if (found) return;
    dispatch(addQuiz(draftToQuiz(draft)));
    setSuccessOpen(true);
  };

  const handleClose = () => {
    setSuccessOpen(false);
    setDraft(newDraftQuiz());
    setErrors(null);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
      <QuestionTypeModal
        open={type === null}
        onSelect={setType}
        onClose={() => navigate("/")}
      />

      <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
        Create New Quiz
      </Typography>

      <Paper variant="outlined" sx={{ overflow: "hidden", bgcolor: "#fff" }}>
        <Box sx={{ p: { xs: 2, sm: 4 } }}>
          <QuizForm
            draft={draft}
            errors={errors}
            onChange={setDraft}
            showQuestions={type === "mcq-single"}
          />

          {type !== null && type !== "mcq-single" && (
            <Stack spacing={2} sx={{ mt: 3, alignItems: "flex-start" }}>
              <Alert severity="info">
                This question type is not implemented yet. Please choose MCQ
                (single correct).
              </Alert>
              <Button variant="outlined" onClick={() => setType(null)}>
                Change question type
              </Button>
            </Stack>
          )}
        </Box>

        <Box
          sx={{
            bgcolor: "background.default",
            borderTop: 1,
            borderColor: "divider",
            p: 2,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={type !== "mcq-single"}
          >
            Save
          </Button>
        </Box>
      </Paper>

      <Dialog open={successOpen} onClose={handleClose}>
        <DialogTitle>Success</DialogTitle>
        <DialogContent>
          <Typography>Question created successfully</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => navigate("/my-quiz")}>
            View all questions
          </Button>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
