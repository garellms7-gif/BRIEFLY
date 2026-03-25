"use client";

import { useState } from "react";
import InputPanel from "@/components/InputPanel";
import OutputPanel from "@/components/OutputPanel";
import { MeetingResult } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<MeetingResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState("");

  const handleProcess = async (text: string) => {
    setIsProcessing(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: text }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to process transcript");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again."
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setTranscript("");
    setResult(null);
    setError(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">
              BRIEFLY
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-violet-500/10 text-violet-400 border border-violet-500/20">
              Beta
            </span>
          </div>
          <p className="text-sm text-muted-foreground hidden sm:block">
            AI-powered meeting notes processor
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
          <InputPanel
            transcript={transcript}
            setTranscript={setTranscript}
            onProcess={handleProcess}
            onClear={handleClear}
            isProcessing={isProcessing}
          />
          <OutputPanel
            result={result}
            isProcessing={isProcessing}
            error={error}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            BRIEFLY · Powered by{" "}
            <span className="text-violet-400 font-medium">Claude AI</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
