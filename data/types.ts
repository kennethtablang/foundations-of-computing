/** A handout number within a subject, such as "03". */
export type Topic = string;
export type Level = "easy" | "medium" | "hard";
export type Kind = "factual" | "situational";
export type ExamName = "prelim" | "midterm" | "prefinal";

export interface Question {
  id: string;
  topic: Topic;
  level: Level;
  kind: Kind;
  /** Question text. Anything after the first newline is shown as a code block. */
  q: string;
  /** The correct answer. */
  a: string;
  /** Three wrong choices, written to be about the same length as the answer. */
  w: [string, string, string];
  /** Short explanation shown after answering. */
  why: string;
  /** Set on items copied from an actual exam paper. */
  src?: { exam: ExamName; no: number; choices: [string, string, string, string] };
}

export const EXAM_TITLES: Record<ExamName, string> = {
  prelim: "Prelim",
  midterm: "Midterm",
  prefinal: "Pre-final",
};

export const EXAMS = Object.keys(EXAM_TITLES) as ExamName[];
