// Checks the question bank: count, unique choices, and similar choice lengths.
// The correct answer must never be the single longest choice.
// Past-exam items (with `src`) are copied verbatim from the papers, so only their
// structure is checked, not their choice lengths.
import { pastExamsBy } from "../data/past-exams.ts";
import { questions } from "../data/questions.ts";

let problems = 0;
const tally: Record<string, number> = {};
let ansLongestTie = 0, ansShortest = 0;

for (const x of questions) {
  const all = [x.a, ...x.w];
  const issues: string[] = [];
  if (new Set(all.map((s) => s.toLowerCase())).size !== 4) issues.push("duplicate choice");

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
  if (issues.length) { problems++; console.log(`${x.id}: ${issues.join("; ")}\n   ${all.map((s) => `[${s.length}] ${s}`).join("\n   ")}`); }
}

console.log(`\nTotal: ${questions.length}`, tally);
console.log(`Answer tied for longest: ${ansLongestTie}, answer strictly shortest: ${ansShortest}`);
const expected: Record<string, number> = { "03": 112, "04": 88, "05": 100, "06": 100, "07": 130, "08": 130 };
for (const [t, want] of Object.entries(expected)) {
  const got = tally[`topic ${t}`] ?? 0;
  if (got !== want) { problems++; console.log(`Handout ${t}: expected ${want} questions, found ${got}`); }
}
for (const [exam, list] of Object.entries(pastExamsBy)) {
  if (list.length !== 35) { problems++; console.log(`${exam}: expected 35 items, found ${list.length}`); }
  list.forEach((x, i) => { if (x.src?.no !== i + 1) { problems++; console.log(`${exam}: item ${i + 1} is numbered ${x.src?.no}`); } });
}
if (new Set(questions.map((x) => x.id)).size !== questions.length) { problems++; console.log("Duplicate question ids"); }

if (problems) { console.log(`${problems} problem(s)`); process.exit(1); }
console.log("All checks passed.");
