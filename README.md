# IT Reviewer: Computing and Java

A mobile-first Next.js reviewer for two **Final Examinations**. Use the switch at the top of each
screen to pick a subject. Scores, known flashcards, and exam settings are saved separately for each.

## IT2221 Foundations of Computing

The final covers Handouts 07–08 and merges in every past topic:

| Exam | Handouts |
| --- | --- |
| Prelim | 01–02 History of Numbers and Computing · Computing Today: Impact and Trends |
| Midterm | 03 The Everchanging Computers · 04 The Power of the Web and the Internet |
| Pre-final | 05 The Vast Network · 06 When the Network and Internet Fails |
| **Final** | **07 The Future of Computing · 08 The Challenges in Computing** + all of the above |

The handout PDFs for 03–08 are in `materials/`, and the past exam papers are in `materials/examcopies/`.
Handouts 01–02 are not included, so their notes and questions are rebuilt from the Prelim paper.
It has 765 questions (660 practice + 105 past-exam items) and 176 flashcards.

The papers came without an answer key. Midterm and Pre-final answers were checked against Handouts 03–06.
Prelim answers were worked out without the handouts, and three of them are best guesses, as their
explanations say: PL-06 (Fog Computing), PL-08 (The Romans) and PL-13 (Abacus).

## IT2402 Introduction to Java Programming

The final covers Handout 07 and merges in every past topic:

| Exam | Handouts |
| --- | --- |
| Prelim | 01 Basics of Programming · 02 Introduction to Java |
| Midterm | 03 Data Types and Variables · 04 Operators and Expressions |
| Pre-final | 05 Input and Output · 06 Control Structures |
| **Final** | **07 Strings and Arrays** + all of the above |

The handouts are in `materials/IntroToJava/`, and the Midterm and Pre-final papers are in
`materials/examcopies/IntroToJavaExam/`. There is no Java Prelim paper.
It has 349 questions (279 practice + 70 past-exam items), including code-output questions, and 100 flashcards.
Every past-exam answer was checked against the handouts.

A few statements in the Java handouts are wrong (for example, that `char` is 8-bit, or that the first
`'t'` in a string is at index 2). The reviewer avoids testing on those points.

## Features

- **Exam Training**
  - **Final Exam Mock**: 35 items, like the real paper. It mixes the final handouts with real past-exam
    items and review questions from earlier handouts.
  - **Past papers**: retake each paper as printed, with answers and explanations.
  - **Custom practice**: choose handout, difficulty, question type, length, and mode
    (Practice with instant feedback, or Exam graded at the end).
- **Flashcards**: tap to flip, swipe to move, and mark cards as known.
- **Reviewer**: summarized notes for each handout. Midterm and Pre-final notes also list the traps the
  past exams used.
- **Question Bank**: every question with answers and explanations, with search and filters.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

To test on a phone on the same Wi-Fi, run `npm run build && npm start` and open the
"Network" URL that Next.js prints (for example http://192.168.x.x:3000).

## Deploy for students

Push the folder to GitHub and import it on https://vercel.com (no settings needed).
Then share the resulting URL. On iPhone, Share → *Add to Home Screen* installs it like an app.

## Editing questions

Each subject is registered in `data/subjects.ts`, which sets its handouts, papers, notes, flashcards,
and Final Exam Mock mix.

- IT2221: practice questions are in `data/questions-03.ts` through `data/questions-08.ts`, and past-exam
  items are in `data/past-exams.ts`.
- IT2402: everything is in `data/java/`. In a question, any text after the first line break is shown as
  a code block.

Past-exam items keep their original numbering and A–D order. After editing, run:

```bash
npm run validate
```

The validator checks both subjects. It checks the question count per handout, no duplicate choices, and
similar choice lengths. It also checks that the correct answer is **never the longest choice**. Past-exam
items are verbatim, so they are only checked for 35 items per paper, correct numbering, and choices that
match the paper. It also checks that every handout has notes and flashcards, and that the Final Exam Mock
mix can be filled.
