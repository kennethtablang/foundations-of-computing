# Foundations of Computing Reviewer (IT2221)

A mobile-first Next.js reviewer for the IT2221 **Final Examination**. The final covers
Handouts 07–08 and merges in every past topic:

| Exam | Handouts |
| --- | --- |
| Prelim | 01–02 History of Numbers and Computing · Computing Today: Impact and Trends |
| Midterm | 03 The Everchanging Computers · 04 The Power of the Web and the Internet |
| Pre-final | 05 The Vast Network · 06 When the Network and Internet Fails |
| **Final** | **07 The Future of Computing · 08 The Challenges in Computing** + all of the above |

The handout PDFs for 03–08 are in `materials/`, and the past exam papers are in `materials/examcopies/`.
Handouts 01–02 are not included, so their notes and questions are rebuilt from the Prelim paper.

- **Exam Training**
  - **Final Exam Mock**: 35 items, like the real paper. Half are from Handouts 07–08; the other half are
    real past-exam items plus review questions from 03–06.
  - **Past papers**: retake the Prelim, Midterm or Pre-final as printed, with answers and explanations.
  - **Custom practice**: choose handout (01–08), difficulty, question type, length, and mode
    (Practice with instant feedback, or Exam graded at the end).
- **Flashcards**: 176 cards. Tap to flip, swipe to move, and mark cards as known.
- **Reviewer**: summarized notes for each handout. Notes for 03–06 also list the traps the past exams used.
- **Question Bank**: all 765 questions (660 practice + 105 past-exam items) with answers and explanations,
  with search and filters.

### About the past-exam answers

The papers came without an answer key. Midterm and Pre-final answers were checked against Handouts 03–06.
Prelim answers were worked out without the handouts, and three of them are best guesses, as their
explanations say: PL-06 (Fog Computing), PL-08 (The Romans) and PL-13 (Abacus).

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

Practice questions are in `data/questions-03.ts` through `data/questions-08.ts`. Past-exam items are in
`data/past-exams.ts` (original numbering and A–D order). After editing, run:

```bash
npm run validate
```

The validator checks the question count per handout, no duplicate choices, and similar choice lengths.
It also checks that the correct answer is **never the longest choice**. Past-exam items are verbatim, so
they are only checked for 35 items per paper, correct numbering, and choices that match the paper.
