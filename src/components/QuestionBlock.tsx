import { useState, type ReactNode } from "react";
import {
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  IconButton,
  TextField,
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
    <div className="qblock__option card">
      <div className="qblock__option-top d-flex align-items-center gap-2 p-2">
        {top}
      </div>
      <div className="qblock__option-footer d-flex justify-content-end align-items-center px-2">
        {footer}
      </div>
    </div>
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
    <div className="qblock">
      <div className="d-flex justify-content-end align-items-center gap-2">
        <span className="qblock__label">Question {index + 1}</span>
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
      </div>

      <TextField
        fullWidth
        name="question"
        placeholder="Type your question"
        value={data.question}
        onChange={(e) => onChange({ ...data, question: e.target.value })}
        error={!!errors.question}
        helperText={errors.question}
        className="qblock__question"
      />

      <Button
        startIcon={<AddIcon />}
        onClick={() => setAdding(true)}
        disabled={adding}
        className="qblock__add-option"
      >
        Add Option
      </Button>

      <Grid container spacing={2} className="qblock__options">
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
                    className="qblock__correct"
                    control={
                      <Checkbox
                        size="small"
                        color="success"
                        checked={isCorrect}
                        onChange={() => markCorrect(opt.id)}
                      />
                    }
                    label={
                      <span
                        className={`qblock__correct-text ${isCorrect ? "qblock__correct-text--on" : ""}`}
                      >
                        correct answer
                      </span>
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

      {errors.options && <p className="qblock__error">{errors.options}</p>}
      {errors.correct && <p className="qblock__error">{errors.correct}</p>}
    </div>
  );
}
