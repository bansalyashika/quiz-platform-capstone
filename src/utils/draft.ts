import type { Quiz, QuizQuestion } from "../types/quiz";

export const uid = (): string => crypto.randomUUID();

export type DraftQuiz = Pick<Quiz, "title" | "description" | "questions">;

export const newQuestion = (): QuizQuestion => ({
  id: uid(),
  question: "",
  options: [],
  correctOptionId: "",
});

export const newDraftQuiz = (): DraftQuiz => ({
  title: "",
  description: "",
  questions: [newQuestion()],
});

export interface QuestionErrors {
  question?: string;
  options?: string;
  correct?: string;
}

export interface QuizErrors {
  title?: string;
  questions: Record<string, QuestionErrors>;
}

export function validateQuiz(draft: DraftQuiz): QuizErrors | null {
  const errors: QuizErrors = { questions: {} };

  const title = draft.title.trim();
  if (title.length < 10 || title.length > 30) {
    errors.title = "Title must be between 10 and 30 characters";
  }

  draft.questions.forEach((q) => {
    const qe: QuestionErrors = {};
    const text = q.question.trim();
    if (text.length < 10 || text.length > 200) {
      qe.question = "Question must be between 10 and 200 characters";
    }
    if (q.options.length < 2) {
      qe.options = "Atleast two option required to save question";
    } else if (!q.correctOptionId) {
      qe.correct = "Select the correct answer";
    }
    if (Object.keys(qe).length) errors.questions[q.id] = qe;
  });

  return errors.title || Object.keys(errors.questions).length ? errors : null;
}

export function draftToQuiz(draft: DraftQuiz): Quiz {
  return {
    id: uid(),
    title: draft.title.trim(),
    description: draft.description.trim(),
    questions: draft.questions.map((q) => ({
      ...q,
      question: q.question.trim(),
    })),
    status: "Active",
    createdAt: new Date().toISOString(),
  };
}
