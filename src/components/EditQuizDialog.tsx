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
    <Dialog open onClose={onClose} fullWidth maxWidth="md" scroll="paper">
      <DialogTitle sx={{ fontWeight: 700 }}>Edit Quiz</DialogTitle>
      <DialogContent dividers>
        <QuizForm draft={draft} errors={errors} onChange={setDraft} />
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
