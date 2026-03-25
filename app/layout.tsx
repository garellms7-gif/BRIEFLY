import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRIEFLY · AI Meeting Notes",
  description:
    "Transform meeting transcripts into structured summaries, decisions, and action items instantly with Claude AI.",
  keywords: ["meeting notes", "AI", "transcript", "summary", "action items"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
