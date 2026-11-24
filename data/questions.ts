import { pastExams } from "./past-exams.ts";
import { questions03 } from "./questions-03.ts";
import { questions04 } from "./questions-04.ts";
import { questions05 } from "./questions-05.ts";
import { questions06 } from "./questions-06.ts";
import { questions07 } from "./questions-07.ts";
import { questions08 } from "./questions-08.ts";
import type { Question } from "./types.ts";

/** Practice questions written from the handouts. */
export const bankQuestions: Question[] = [
  ...questions03,
  ...questions04,
  ...questions05,
  ...questions06,
  ...questions07,
  ...questions08,
];

/** Everything: practice questions plus the items from the actual past exams. */
export const questions: Question[] = [...pastExams, ...bankQuestions];
