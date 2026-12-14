"use client";

import { useState } from "react";
import Rich from "@/components/Rich";
import { useSubject } from "@/components/SubjectProvider";
import type { Topic } from "@/data/types";

export default function ReviewerView() {
  const { subject: s } = useSubject();
  const [picked, setPicked] = useState<Topic | null>(null);
  // Default to the final-exam handout, and fall back to it if the subject changes.
  const topic = picked && s.topicIds.includes(picked) ? picked : s.topicIds[s.topicIds.length - 1];

  return (
    <>
      <div className="glass segmented" role="group" aria-label="Handout" style={{ marginBottom: 16 }}>
        {s.topicIds.map((t) => (
          <button key={t} aria-pressed={topic === t} onClick={() => setPicked(t)}>{t}</button>
        ))}
      </div>
      <p className="subtitle" style={{ fontWeight: 600, color: "var(--text)" }}>Handout {topic}: {s.topics[topic]}</p>
      <div className="stack" key={`${s.id}-${topic}`}>
        {(s.notes[topic] ?? []).map((n) => (
          <section key={n.title} className="glass note-card fade-in">
            <h3>{n.title}</h3>
            <ul>
              {n.points.map((p, i) =>
                p.startsWith("• ") ? (
                  <li key={i} className="sub"><Rich text={p} /></li>
                ) : (
                  <li key={i}><Rich text={p} /></li>
                ),
              )}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
