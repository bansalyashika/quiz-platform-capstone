import type { Quiz } from "../types/quiz";

const KEY = "question";

export function loadQuizzes(): Quiz[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    // ignore anything saved in an older shape
    return (parsed as Quiz[]).filter((q) => Array.isArray(q?.questions));
  } catch {
    return [];
  }
}

export function persistQuizzes(quizzes: Quiz[]): void {
  localStorage.setItem(KEY, JSON.stringify(quizzes));
}
