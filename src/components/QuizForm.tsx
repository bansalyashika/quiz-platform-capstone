import { Button, TextField } from "@mui/material";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";
import QuestionBlock from "./QuestionBlock";
import type { QuizQuestion } from "../types/quiz";
import { newQuestion, type DraftQuiz, type QuizErrors } from "../utils/draft";

interface Props {
  draft: DraftQuiz;
  errors: QuizErrors | null;
  onChange: (draft: DraftQuiz) => void;
  showQuestions?: boolean;
}

export default function QuizForm({
  draft,
  errors,
  onChange,
  showQuestions = true,
}: Props) {
  const updateQuestion = (q: QuizQuestion) =>
    onChange({
      ...draft,
      questions: draft.questions.map((x) => (x.id === q.id ? q : x)),
    });

  const removeQuestion = (id: string) =>
    onChange({
      ...draft,
      questions: draft.questions.filter((x) => x.id !== id),
    });

  const addQuestion = () =>
    onChange({ ...draft, questions: [...draft.questions, newQuestion()] });

  return (
    <>
      <div className="quizform__head">
        <TextField
          fullWidth
          name="title"
          placeholder="Type your Quiz Title"
          value={draft.title}
          onChange={(e) => onChange({ ...draft, title: e.target.value })}
          error={!!errors?.title}
          helperText={errors?.title}
        />
        <TextField
          fullWidth
          multiline
          minRows={4}
          name="description"
          placeholder="Add Description"
          value={draft.description}
          onChange={(e) => onChange({ ...draft, description: e.target.value })}
          className="quizform__description"
        />
      </div>

      {showQuestions && (
        <>
          {draft.questions.map((q, i) => (
            <QuestionBlock
              key={q.id}
              index={i}
              data={q}
              errors={errors?.questions[q.id]}
              canRemove={draft.questions.length > 1}
              onChange={updateQuestion}
              onRemove={() => removeQuestion(q.id)}
            />
          ))}

          <div className="quizform__add text-center">
            <Button
              variant="outlined"
              startIcon={<AddCircleOutlinedIcon />}
              onClick={addQuestion}
            >
              Add Question
            </Button>
          </div>
        </>
      )}
    </>
  );
}
