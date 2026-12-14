"use client";

import Link from "next/link";
import { BookIcon, CardsIcon, ExamIcon, ListIcon } from "@/components/Icons";
import RecentScores from "@/components/RecentScores";
import { useSubject } from "@/components/SubjectProvider";
import SubjectSwitch from "@/components/SubjectSwitch";

export default function HomeView() {
  const { subject: s } = useSubject();
  const items = [
    { href: "/exam", title: "Exam Training", sub: "Final exam mock, past papers, custom practice", color: "linear-gradient(160deg,#5ac8fa,#007aff)", Icon: ExamIcon },
    { href: "/flashcards", title: "Flashcards", sub: `${s.flashcards.length} cards · tap to flip, swipe to move`, color: "linear-gradient(160deg,#ffcc00,#ff9500)", Icon: CardsIcon },
    { href: "/reviewer", title: "Reviewer Notes", sub: "Key points from each handout", color: "linear-gradient(160deg,#5ef08a,#28b44c)", Icon: BookIcon },
    { href: "/bank", title: "Question Bank", sub: `All ${s.questions.length} questions with answers`, color: "linear-gradient(160deg,#d58bff,#af52de)", Icon: ListIcon },
  ];
  const first = s.topicIds[0], last = s.topicIds[s.topicIds.length - 1];

  return (
    <>
      <p className="subtitle" style={{ margin: "6px 4px 0", fontWeight: 600, textTransform: "uppercase", fontSize: 13 }}>{s.code} · {s.name}</p>
      <h1 className="large-title">Reviewer</h1>
      <SubjectSwitch />
      <p className="subtitle">
        Study anywhere on your phone. {s.questions.length} questions covering Handouts {first} to {last}, including
        all {s.pastExams.length} items from the past exams.
      </p>

      <Link href="/exam" className="glass hero" style={{ display: "block", marginBottom: 16 }}>
        <span className="badge badge-exam">Up next · Final Examination</span>
        <h2 style={{ marginTop: 10 }}>{s.finalTopics}</h2>
        <p>{s.finalBlurb} Take the 35-item Final Exam Mock, or retake the past papers. ›</p>
      </Link>

      <section className="glass hero">
        <h2>Your progress</h2>
        <p>{s.code} scores are saved on this device.</p>
        <RecentScores />
      </section>

      <div className="section-label">Study</div>
      <nav className="glass list">
        {items.map(({ href, title, sub, color, Icon }) => (
          <Link key={href} href={href} className="list-item">
            <span className="app-icon" style={{ background: color }}><Icon /></span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 17 }}>{title}</div>
              <div className="muted small">{sub}</div>
            </span>
            <span className="chev">›</span>
          </Link>
        ))}
      </nav>

      <div className="section-label">Topics covered</div>
      <div className="glass list">
        {s.topicIds.map((t) => (
          <div key={t} className="list-item">
            <span className="badge badge-topic">Handout {t}</span>
            <span style={{ flex: 1, fontWeight: 500 }}>
              {s.topics[t]}
              <div className="muted small" style={{ fontWeight: 400 }}>{s.examOf[t]}</div>
            </span>
            <span className="muted small">{s.questions.filter((q) => q.topic === t).length} Qs</span>
          </div>
        ))}
      </div>
    </>
  );
}
