import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import ShortTextIcon from "@mui/icons-material/ShortText";
import NotesIcon from "@mui/icons-material/Notes";
import type { QuestionType } from "../types/quiz";

interface Props {
  open: boolean;
  onSelect: (type: QuestionType) => void;
  onClose: () => void;
}

const types = [
  {
    value: "mcq-single",
    label: "MCQ (single correct)",
    hint: "One right answer",
    color: "blue",
    icon: RadioButtonCheckedIcon,
  },
  {
    value: "mcq-multi",
    label: "MCQ (multi correct)",
    hint: "More than one right answer",
    color: "pink",
    icon: CheckBoxOutlinedIcon,
  },
  {
    value: "short",
    label: "Short Answer",
    hint: "Answer in about 2 words",
    color: "green",
    icon: ShortTextIcon,
  },
  {
    value: "description",
    label: "Description",
    hint: "Answer in 2 to 4 sentences",
    color: "amber",
    icon: NotesIcon,
  },
] as const;

export default function QuestionTypeModal({ open, onSelect, onClose }: Props) {
  // MCQ (single correct) is the compulsory type, so it starts selected
  const [selected, setSelected] = useState<QuestionType>("mcq-single");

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
        <p className="qtype-modal__subtitle">
          Choose how people will answer this question.
        </p>
        <div className="qtype-modal__grid">
          {types.map(({ value, label, hint, color, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={selected === value}
              onClick={() => setSelected(value)}
              className={`qtype-modal__card qtype-modal__card--${color}${
                selected === value ? " qtype-modal__card--selected" : ""
              }`}
            >
              <span className="qtype-modal__tile">
                <Icon className="qtype-modal__icon" />
              </span>
              <span className="qtype-modal__label">{label}</span>
              <span className="qtype-modal__hint">{hint}</span>
              {selected === value && (
                <CheckCircleIcon className="qtype-modal__tick" />
              )}
            </button>
          ))}
        </div>
      </DialogContent>

      <DialogActions className="qtype-modal__actions">
        <Button variant="contained" onClick={() => onSelect(selected)}>
          Continue
        </Button>
      </DialogActions>
    </Dialog>
  );
}
