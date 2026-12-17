export type QuestionType = "mcq-single" | "mcq-multi" | "short" | "description";

export interface Option {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: Option[];
  correctOptionId: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  status: "Active" | "Inactive";
  createdAt: string;
}
