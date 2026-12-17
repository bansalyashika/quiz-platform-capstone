import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { QuestionType } from "../types/quiz";

interface Props {
  open: boolean;
  onSelect: (type: QuestionType) => void;
  onClose: () => void;
}

const types: { value: QuestionType; label: string }[] = [
  { value: "mcq-single", label: "MCQ (single correct)" },
  { value: "mcq-multi", label: "MCQ (multi correct)" },
  { value: "short", label: "Short Answer (with 2 words)" },
  { value: "description", label: "Description (with 2 or 4 sentences)" },
];

export default function QuestionTypeModal({ open, onSelect, onClose }: Props) {
  return (
    <Dialog open={open} fullWidth maxWidth="sm" className="qtype-modal">
      <DialogTitle className="qtype-modal__title">
        Select Question Type
        <IconButton
          aria-label="close"
          size="small"
          onClick={onClose}
          className="qtype-modal__close"
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <div className="d-flex flex-wrap gap-2 pt-2">
          {types.map((t) => (
            <Button
              key={t.value}
              size="small"
              variant={t.value === "mcq-single" ? "contained" : "outlined"}
              onClick={() => onSelect(t.value)}
              className="qtype-modal__btn"
            >
              {t.label}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
