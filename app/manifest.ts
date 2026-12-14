import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IT Reviewer: Computing and Java",
    short_name: "IT Reviewer",
    description: "Flashcards, notes, past papers, and practice exams for IT2221 and IT2402.",
    start_url: "/",
    display: "standalone",
    background_color: "#eef1f8",
    theme_color: "#eef1f8",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
