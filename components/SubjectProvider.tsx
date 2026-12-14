"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { SUBJECTS, type Subject, type SubjectId } from "@/data/subjects";
import { KEYS, load, save } from "@/lib/storage";

const Ctx = createContext<{ subject: Subject; setSubject: (id: SubjectId) => void }>({
  subject: SUBJECTS.foc,
  setSubject: () => {},
});

/** Holds the selected subject (IT2221 or IT2402) and remembers it on this device. */
export function SubjectProvider({ children }: { children: React.ReactNode }) {
  const [id, setId] = useState<SubjectId>("foc");

  useEffect(() => {
    const saved = load<SubjectId>(KEYS.subject, "foc");
    if (saved in SUBJECTS) setId(saved);
  }, []);

  const setSubject = (next: SubjectId) => {
    setId(next);
    save(KEYS.subject, next);
  };

  return <Ctx.Provider value={{ subject: SUBJECTS[id], setSubject }}>{children}</Ctx.Provider>;
}

export const useSubject = () => useContext(Ctx);
