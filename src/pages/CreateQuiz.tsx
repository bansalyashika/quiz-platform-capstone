import { useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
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

  // once errors are showing, re-check on every change so they clear as soon as the problem is fixed
  const handleChange = (next: typeof draft) => {
    setDraft(next);
    if (errors) setErrors(validateQuiz(next));
  };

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
    <div className="container create">
      <QuestionTypeModal
        open={type === null}
        onSelect={setType}
        onClose={() => navigate("/")}
      />

      <h1 className="qp-page-title create__title">Create New Quiz</h1>

      <div className="create__card card">
        <div className="create__body">
          <QuizForm
            draft={draft}
            errors={errors}
            onChange={handleChange}
            showQuestions={type === "mcq-single"}
          />

          {type !== null && type !== "mcq-single" && (
            <div className="create__notice d-flex flex-column align-items-start gap-2">
              <Alert severity="info">
                This question type is not implemented yet. Please choose MCQ
                (single correct).
              </Alert>
              <Button variant="outlined" onClick={() => setType(null)}>
                Change question type
              </Button>
            </div>
          )}
        </div>

        <div className="create__footer d-flex justify-content-end">
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={type !== "mcq-single"}
          >
            Save
          </Button>
        </div>
      </div>

      <Dialog open={successOpen} onClose={handleClose}>
        <DialogTitle>Success</DialogTitle>
        <DialogContent>Question created successfully</DialogContent>
        <DialogActions>
          <Button onClick={() => navigate("/my-quiz")}>
            View all questions
          </Button>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
