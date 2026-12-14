// Checks every subject's question bank: counts, unique ids and choices, and similar choice lengths.
// The correct answer must never be the single longest choice.
// Past-exam items (with `src`) are copied verbatim from the papers, so only their
// structure is checked, not their choice lengths.
import { SUBJECTS } from "../data/subjects.ts";

// Expected practice questions per handout, per subject.
const EXPECTED: Record<string, Record<string, number>> = {
  foc: { "03": 112, "04": 88, "05": 100, "06": 100, "07": 130, "08": 130 },
  java: { "01": 34, "02": 35, "03": 38, "04": 38, "05": 30, "06": 36, "07": 68 },
};

let problems = 0;
const fail = (msg: string) => { problems++; console.log(msg); };
const allIds = new Set<string>();

for (const subject of Object.values(SUBJECTS)) {
  const tally: Record<string, number> = {};
  let ansLongestTie = 0, ansShortest = 0;

  for (const x of subject.questions) {
    const all = [x.a, ...x.w];
    const issues: string[] = [];
    if (new Set(all).size !== 4) issues.push("duplicate choice");
    if (!subject.topicIds.includes(x.topic)) issues.push(`unknown handout ${x.topic}`);
    if (allIds.has(x.id)) issues.push("duplicate id");
    allIds.add(x.id);

    if (x.src) {
      tally[`past ${x.src.exam}`] = (tally[`past ${x.src.exam}`] ?? 0) + 1;
      if (!x.src.choices.includes(x.a) || x.w.some((w) => !x.src!.choices.includes(w))) issues.push("choices don't match paper");
    } else {
      for (const key of [`topic ${x.topic}`, x.level, x.kind]) tally[key] = (tally[key] ?? 0) + 1;
      const lens = all.map((s) => s.length);
      const max = Math.max(...lens), min = Math.min(...lens);
      const wMax = Math.max(...x.w.map((s) => s.length));
      if (x.a.length >= wMax && max - min > 1) issues.push(`answer is longest or tied (${x.a.length} vs ${wMax})`);
      if (max - min > Math.max(5, Math.floor(max * 0.25))) issues.push(`length spread ${min}-${max}`);
      if (x.a.length === max) ansLongestTie++;
      if (x.a.length === min && max !== min) ansShortest++;
    }
    if (issues.length) fail(`${x.id}: ${issues.join("; ")}\n   ${all.map((s) => `[${s.length}] ${s}`).join("\n   ")}`);
  }

  console.log(`\n${subject.code} total: ${subject.questions.length}`, tally);
  console.log(`Answer tied for longest: ${ansLongestTie}, answer strictly shortest: ${ansShortest}`);
  for (const [t, want] of Object.entries(EXPECTED[subject.id])) {
    const got = tally[`topic ${t}`] ?? 0;
    if (got !== want) fail(`${subject.code} Handout ${t}: expected ${want} questions, found ${got}`);
  }
  for (const [exam, list] of Object.entries(subject.pastExamsBy)) {
    if (list!.length !== 35) fail(`${subject.code} ${exam}: expected 35 items, found ${list!.length}`);
    list!.forEach((x, i) => { if (x.src?.no !== i + 1) fail(`${subject.code} ${exam}: item ${i + 1} is numbered ${x.src?.no}`); });
  }
  for (const t of subject.topicIds) {
    if (!subject.notes[t]?.length) fail(`${subject.code} Handout ${t}: no reviewer notes`);
    if (!subject.flashcards.some((c) => c.topic === t)) fail(`${subject.code} Handout ${t}: no flashcards`);
  }
  for (const m of subject.finalMix) {
    if (subject.questions.filter(m.from).length < m.take) fail(`${subject.code}: final mock slice needs ${m.take} but has too few questions`);
  }
}

if (problems) { console.log(`\n${problems} problem(s)`); process.exit(1); }
console.log("\nAll checks passed.");
