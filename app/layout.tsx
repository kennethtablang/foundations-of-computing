import type { Metadata, Viewport } from "next";
import { SubjectProvider } from "@/components/SubjectProvider";
import TabBar from "@/components/TabBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "IT Reviewer",
  description: "Final exam reviewer for IT2221 Foundations of Computing and IT2402 Introduction to Java: flashcards, notes, past exam papers, and practice exams.",
  appleWebApp: { capable: true, title: "IT Reviewer", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1f8" },
    { media: "(prefers-color-scheme: dark)", color: "#05060a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="wallpaper" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
        <SubjectProvider>
          {children}
          <TabBar />
        </SubjectProvider>
      </body>
    </html>
  );
}
