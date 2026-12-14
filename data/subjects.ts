import { flashcards as focFlashcards, type Flashcard } from "./flashcards.ts";
import { javaFlashcards } from "./java/flashcards.ts";
import { javaNotes } from "./java/notes.ts";
import { javaPastExams, javaPastExamsBy } from "./java/past-exams.ts";
import { java01 } from "./java/questions-01.ts";
import { java02 } from "./java/questions-02.ts";
import { java03 } from "./java/questions-03.ts";
import { java04 } from "./java/questions-04.ts";
import { java05 } from "./java/questions-05.ts";
import { java06 } from "./java/questions-06.ts";
import { java07 } from "./java/questions-07.ts";
import { notes as focNotes, type NoteSection } from "./notes.ts";
import { pastExams as focPastExams, pastExamsBy as focPastExamsBy } from "./past-exams.ts";
import { bankQuestions as focBank } from "./questions.ts";
import { EXAMS, type ExamName, type Question, type Topic } from "./types.ts";

export type SubjectId = "foc" | "java";

/** One slice of the Final Exam Mock: take `take` random questions matching `from`. */
export interface MixPart {
  take: number;
  from: (q: Question) => boolean;
}

export interface Subject {
  id: SubjectId;
  code: string;
  name: string;
  /** Short label for the subject switcher. */
  short: string;
  /** Handout number → title, in order. */
  topics: Record<Topic, string>;
  topicIds: Topic[];
  /** Handout number → the exam that covers it. */
  examOf: Record<Topic, string>;
  /** Past papers available, and the handouts each covers. */
  papers: { exam: ExamName; covers: string }[];
  pastExamsBy: Partial<Record<ExamName, Question[]>>;
  pastExams: Question[];
  bank: Question[];
  /** Past-exam items plus practice questions. */
  questions: Question[];
  flashcards: Flashcard[];
  notes: Record<Topic, NoteSection[]>;
  finalTopics: string;
  finalBlurb: string;
  finalMix: MixPart[];
  /** Optional note shown for specific handouts (e.g., built from an exam paper). */
  topicNote: Partial<Record<Topic, string>>;
}

const bankOf = (t: Topic) => (q: Question) => !q.src && q.topic === t;
const paper = (e: ExamName) => (q: Question) => q.src?.exam === e;

const focTopics: Record<Topic, string> = {
  "01": "History of Numbers and Computing",
  "02": "Computing Today: Impact and Trends",
  "03": "The Everchanging Computers",
  "04": "The Power of the Web and the Internet",
  "05": "The Vast Network",
  "06": "When the Network and Internet Fails",
  "07": "The Future of Computing",
  "08": "The Challenges in Computing",
};

const javaTopics: Record<Topic, string> = {
  "01": "Basics of Programming",
  "02": "Introduction to Java",
  "03": "Data Types and Variables",
  "04": "Operators and Expressions",
  "05": "Input and Output",
  "06": "Control Structures",
  "07": "Strings and Arrays",
};

const javaBank = [...java01, ...java02, ...java03, ...java04, ...java05, ...java06, ...java07];

export const SUBJECTS: Record<SubjectId, Subject> = {
  foc: {
    id: "foc",
    code: "IT2221",
    name: "Foundations of Computing",
    short: "Computing",
    topics: focTopics,
    topicIds: Object.keys(focTopics),
    examOf: { "01": "Prelim", "02": "Prelim", "03": "Midterm", "04": "Midterm", "05": "Pre-final", "06": "Pre-final", "07": "Final", "08": "Final" },
    papers: [
      { exam: "prelim", covers: "Handouts 01–02" },
      { exam: "midterm", covers: "Handouts 03–04" },
      { exam: "prefinal", covers: "Handouts 05–06" },
    ],
    pastExamsBy: focPastExamsBy,
    pastExams: focPastExams,
    bank: focBank,
    questions: [...focPastExams, ...focBank],
    flashcards: focFlashcards,
    notes: focNotes,
    finalTopics: "Handouts 07–08 + all past topics",
    finalBlurb: "The final merges the Prelim, Midterm and Pre-final topics with Handouts 07 and 08.",
    // Half Handouts 07–08, half review: real past-exam items plus practice from 03–06.
    finalMix: [
      { take: 9, from: bankOf("07") },
      { take: 9, from: bankOf("08") },
      ...EXAMS.map((e) => ({ take: 3, from: paper(e) })),
      ...["03", "04", "05", "06"].map((t) => ({ take: 2, from: bankOf(t) })),
    ],
    topicNote: {
      "01": "Handouts 01–02 aren't in the materials, so their questions come from the Prelim paper.",
      "02": "Handouts 01–02 aren't in the materials, so their questions come from the Prelim paper.",
    },
  },
  java: {
    id: "java",
    code: "IT2402",
    name: "Introduction to Java Programming",
    short: "Java",
    topics: javaTopics,
    topicIds: Object.keys(javaTopics),
    examOf: { "01": "Prelim", "02": "Prelim", "03": "Midterm", "04": "Midterm", "05": "Pre-final", "06": "Pre-final", "07": "Final" },
    papers: [
      { exam: "midterm", covers: "Handouts 03–04" },
      { exam: "prefinal", covers: "Handouts 05–06" },
    ],
    pastExamsBy: javaPastExamsBy,
    pastExams: javaPastExams,
    bank: javaBank,
    questions: [...javaPastExams, ...javaBank],
    flashcards: javaFlashcards,
    notes: javaNotes,
    finalTopics: "Handout 07 Strings and Arrays + all past topics",
    finalBlurb: "The final merges the Prelim, Midterm and Pre-final topics with Handout 07, Strings and Arrays.",
    // 15 from Handout 07, 8 real past-exam items, 12 practice from 01–06.
    finalMix: [
      { take: 15, from: bankOf("07") },
      { take: 4, from: paper("midterm") },
      { take: 4, from: paper("prefinal") },
      ...["01", "02", "03", "04", "05", "06"].map((t) => ({ take: 2, from: bankOf(t) })),
    ],
    topicNote: {},
  },
};

export const SUBJECT_IDS = Object.keys(SUBJECTS) as SubjectId[];
