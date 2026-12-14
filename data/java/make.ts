import type { Kind, Level, Question, Topic } from "../types.ts";

/**
 * Returns a question builder for one Java handout. Ids look like J03-001.
 * A question may carry a code snippet: put it after a newline in `text`
 * and it is shown as a code block below the question.
 */
export const maker = (topic: Topic) => {
  let n = 0;
  return (level: Level, kind: Kind, text: string, a: string, w: [string, string, string], why: string): Question => ({
    id: `J${topic}-${String(++n).padStart(3, "0")}`,
    topic,
    level,
    kind,
    q: text,
    a,
    w,
    why,
  });
};
