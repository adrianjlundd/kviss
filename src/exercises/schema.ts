export type Edge = [string, string, number?];
export type Board = {
  layers?: string[][];
  edges?: Edge[];
  directed?: boolean;
  columns?: string[];
  rows?: string[][];
  note?: string;
};
export type Step = {
  question: string;
  answer: string;
  distractors: string[];
  why: string;
  work: string;
  board?: Board;
  cells?: string[];
};
export type Exercise = {
  id: string;
  topic: string;
  title: string;
  en: string;
  source: string;
  intro: string;
  board: Board;
  steps: Step[];
};
export function step(
  question: string,
  answer: string,
  distractors: string[],
  why: string,
  work: string,
  board?: Board,
): Step {
  return {
    question,
    answer,
    distractors: [...new Set(distractors)].filter((x) => x !== answer),
    why,
    work,
    board,
  };
}
export function table(
  columns: string[],
  rows: string[][],
  note?: string,
): Board {
  return { columns, rows, note };
}
