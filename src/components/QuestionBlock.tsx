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

function OptionCard({
  letter,
  top,
  footer,
  correct = false,
}: {
  letter?: string;
  top: ReactNode;
  footer: ReactNode;
  correct?: boolean;
}) {
  return (
    <div
      className={`qblock__option${correct ? " qblock__option--correct" : ""}`}
    >
      <div className="qblock__option-top">
        {letter && <span className="qblock__letter">{letter}</span>}
        {top}
      </div>
      <div className="qblock__option-footer">{footer}</div>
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
      <div className="qblock__head">
        <span className="qblock__badge">Question {index + 1}</span>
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

      <label htmlFor={`question-${data.id}`} className="qblock__label">
        Question text
      </label>
      <TextField
        fullWidth
        id={`question-${data.id}`}
        name="question"
        placeholder="Type your question"
        value={data.question}
        onChange={(e) => onChange({ ...data, question: e.target.value })}
        error={!!errors.question}
        helperText={errors.question ?? "10 to 200 characters"}
      />

      <div className="qblock__options-head">
        <div>
          <span className="qblock__label qblock__label--inline">Options</span>
          <span className="qblock__count">
            {data.options.length} added, at least 2 needed
          </span>
        </div>
        <Button
          variant="outlined"
          size="small"
          startIcon={<AddIcon />}
          onClick={() => setAdding(true)}
          disabled={adding}
        >
          Add Option
        </Button>
      </div>

      {data.options.length === 0 && !adding && (
        <div className="qblock__empty">
          No options yet. Click “Add Option” to create one.
        </div>
      )}

      <Grid container spacing={2} className="qblock__options">
        {data.options.map((opt, i) => {
          const isCorrect = data.correctOptionId === opt.id;
          return (
            <Grid key={opt.id} size={{ xs: 12, sm: 6 }}>
              <OptionCard
                letter={String.fromCharCode(65 + i)}
                correct={isCorrect}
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
