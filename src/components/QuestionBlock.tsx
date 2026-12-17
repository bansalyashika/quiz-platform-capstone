import { useState, type ReactNode } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Grid,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import type { QuizQuestion } from "../types/quiz";
import { uid, type QuestionErrors } from "../utils/draft";

interface Props {
  index: number;
  data: QuizQuestion;
  errors?: QuestionErrors;
  canRemove: boolean;
  onChange: (q: QuizQuestion) => void;
  onRemove: () => void;
}

function OptionCard({ top, footer }: { top: ReactNode; footer: ReactNode }) {
  return (
    <Paper variant="outlined" sx={{ overflow: "hidden" }}>
      <Box sx={{ p: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
        {top}
      </Box>
      <Box
        sx={{
          bgcolor: "#eef3fb",
          px: 1.5,
          minHeight: 36,
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        {footer}
      </Box>
    </Paper>
  );
}

export default function QuestionBlock({
  index,
  data,
  errors = {},
  canRemove,
  onChange,
  onRemove,
}: Props) {
  const [adding, setAdding] = useState(false);
  const [text, setText] = useState("");

  const commitOption = () => {
    const value = text.trim();
    if (!value) return;
    onChange({
      ...data,
      options: [...data.options, { id: uid(), text: value }],
    });
    setText("");
    setAdding(false);
  };

  const cancelOption = () => {
    setText("");
    setAdding(false);
  };

  const deleteOption = (id: string) =>
    onChange({
      ...data,
      options: data.options.filter((o) => o.id !== id),
      correctOptionId: data.correctOptionId === id ? "" : data.correctOptionId,
    });

  const markCorrect = (id: string) =>
    onChange({
      ...data,
      correctOptionId: data.correctOptionId === id ? "" : id,
    });

  return (
    <Box sx={{ mt: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Typography variant="caption" sx={{ fontWeight: 700 }}>
          Question {index + 1}
        </Typography>
        {canRemove && (
          <IconButton
            size="small"
            color="error"
            onClick={onRemove}
            aria-label="remove question"
          >
            <DeleteOutlinedIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      <TextField
        fullWidth
        name="question"
        placeholder="Type your question"
        value={data.question}
        onChange={(e) => onChange({ ...data, question: e.target.value })}
        error={!!errors.question}
        helperText={errors.question}
        sx={{ mt: 1 }}
      />

      <Button
        startIcon={<AddIcon />}
        onClick={() => setAdding(true)}
        disabled={adding}
        sx={{ mt: 1 }}
      >
        Add Option
      </Button>

      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        {data.options.map((opt) => {
          const isCorrect = data.correctOptionId === opt.id;
          return (
            <Grid key={opt.id} size={{ xs: 12, sm: 6 }}>
              <OptionCard
                top={
                  <>
                    <TextField
                      value={opt.text}
                      disabled
                      size="small"
                      fullWidth
                    />
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => deleteOption(opt.id)}
                      aria-label="delete option"
                    >
                      <DeleteOutlinedIcon fontSize="small" />
                    </IconButton>
                  </>
                }
                footer={
                  <FormControlLabel
                    labelPlacement="start"
                    sx={{ m: 0 }}
                    control={
                      <Checkbox
                        size="small"
                        color="success"
                        checked={isCorrect}
                        onChange={() => markCorrect(opt.id)}
                      />
                    }
                    label={
                      <Typography
                        variant="caption"
                        color={isCorrect ? "success.main" : "text.secondary"}
                      >
                        correct answer
                      </Typography>
                    }
                  />
                }
              />
            </Grid>
          );
        })}

        {adding && (
          <Grid size={{ xs: 12, sm: 6 }}>
            <OptionCard
              top={
                <TextField
                  autoFocus
                  fullWidth
                  size="small"
                  placeholder="New Answer"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitOption();
                    if (e.key === "Escape") cancelOption();
                  }}
                />
              }
              footer={
                <>
                  <Button size="small" onClick={cancelOption}>
                    Cancel
                  </Button>
                  <Button
                    size="small"
                    onClick={commitOption}
                    disabled={!text.trim()}
                  >
                    Add
                  </Button>
                </>
              }
            />
          </Grid>
        )}
      </Grid>

      {errors.options && (
        <FormHelperText error sx={{ mt: 1 }}>
          {errors.options}
        </FormHelperText>
      )}
      {errors.correct && (
        <FormHelperText error sx={{ mt: 1 }}>
          {errors.correct}
        </FormHelperText>
      )}
    </Box>
  );
}
