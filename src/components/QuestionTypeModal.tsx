import {
  Box,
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
    <Dialog open={open} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontSize: 16, fontWeight: 700, pr: 6 }}>
        Select Question Type
        <IconButton
          aria-label="close"
          size="small"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, pt: 1 }}>
          {types.map((t) => (
            <Button
              key={t.value}
              size="small"
              variant={t.value === "mcq-single" ? "contained" : "outlined"}
              onClick={() => onSelect(t.value)}
            >
              {t.label}
            </Button>
          ))}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
