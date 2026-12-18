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
        {showQuestions && <h2 className="quizform__heading">Quiz details</h2>}
        <label htmlFor="quiz-title" className="quizform__label">
          Quiz title
        </label>
        <TextField
          fullWidth
          id="quiz-title"
          name="title"
          placeholder="Type your Quiz Title"
          value={draft.title}
          onChange={(e) => onChange({ ...draft, title: e.target.value })}
          error={!!errors?.title}
          helperText={errors?.title ?? "10 to 30 characters"}
        />
        <label
          htmlFor="quiz-description"
          className="quizform__label quizform__label--spaced"
        >
          Description (optional)
        </label>
        <TextField
          fullWidth
          multiline
          minRows={4}
          id="quiz-description"
          name="description"
          placeholder="Add Description"
          value={draft.description}
          onChange={(e) => onChange({ ...draft, description: e.target.value })}
          className="quizform__description"
        />
      </div>

      {showQuestions && (
        <>
          <h2 className="quizform__heading quizform__heading--questions">
            Questions
          </h2>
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

          <Button
            fullWidth
            variant="outlined"
            startIcon={<AddCircleOutlinedIcon />}
            onClick={addQuestion}
            className="quizform__add"
          >
            Add Question
          </Button>
        </>
      )}
    </>
  );
}
