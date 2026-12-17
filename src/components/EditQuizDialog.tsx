import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import QuizForm from "./QuizForm";
import type { Quiz } from "../types/quiz";
import { validateQuiz, type DraftQuiz, type QuizErrors } from "../utils/draft";

interface Props {
  quiz: Quiz;
  onSave: (quiz: Quiz) => void;
  onClose: () => void;
}

// Mount this only while editing, so the form always starts pre-filled
// with the selected quiz's data.
export default function EditQuizDialog({ quiz, onSave, onClose }: Props) {
  const [draft, setDraft] = useState<DraftQuiz>({
    title: quiz.title,
    description: quiz.description,
    questions: quiz.questions,
  });
  const [errors, setErrors] = useState<QuizErrors | null>(null);

  // once errors are showing, re-check on every change so they clear as soon as the problem is fixed
  const handleChange = (next: DraftQuiz) => {
    setDraft(next);
    if (errors) setErrors(validateQuiz(next));
  };

  const handleSave = () => {
    const found = validateQuiz(draft);
    setErrors(found);
    if (found) return;
    onSave({
      ...quiz,
      title: draft.title.trim(),
      description: draft.description.trim(),
      questions: draft.questions.map((q) => ({
        ...q,
        question: q.question.trim(),
      })),
    });
  };

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      className="edit-modal"
    >
      <DialogTitle className="edit-modal__title">Edit Quiz</DialogTitle>
      <DialogContent dividers>
        <QuizForm draft={draft} errors={errors} onChange={handleChange} />
      </DialogContent>
      <DialogActions className="edit-modal__actions">
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
