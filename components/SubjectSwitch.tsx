"use client";

import { SUBJECT_IDS, SUBJECTS } from "@/data/subjects";
import { useSubject } from "./SubjectProvider";

/** Segmented control to switch between subjects. Every page re-renders for the chosen one. */
export default function SubjectSwitch({ onChange }: { onChange?: () => void }) {
  const { subject, setSubject } = useSubject();
  return (
    <div className="glass segmented subject-switch" role="group" aria-label="Subject">
      {SUBJECT_IDS.map((id) => (
        <button key={id} aria-pressed={subject.id === id} onClick={() => { setSubject(id); onChange?.(); }}>
          <span className="code">{SUBJECTS[id].code}</span> {SUBJECTS[id].short}
        </button>
      ))}
    </div>
  );
}
