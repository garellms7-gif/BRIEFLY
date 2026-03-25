"use client";

import { Button } from "@/components/ui/button";
import { SAMPLE_TRANSCRIPT } from "@/lib/sample-transcript";
import { getCharCount, getWordCount } from "@/lib/utils";
import { FileText, Loader2, RotateCcw, Sparkles, Zap } from "lucide-react";

interface InputPanelProps {
  transcript: string;
  setTranscript: (value: string) => void;
  onProcess: (text: string) => void;
  onClear: () => void;
  isProcessing: boolean;
}

export default function InputPanel({
  transcript,
  setTranscript,
  onProcess,
  onClear,
  isProcessing,
}: InputPanelProps) {
  const wordCount = getWordCount(transcript);
  const charCount = getCharCount(transcript);
  const hasContent = transcript.trim().length > 0;

  const handleLoadSample = () => {
    setTranscript(SAMPLE_TRANSCRIPT);
  };

  return (
    <div className="flex flex-col gap-4 h-full min-h-[600px] lg:min-h-0">
      {/* Panel Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-sm font-semibold text-foreground">
            Meeting Transcript
          </h2>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLoadSample}
          disabled={isProcessing}
          className="text-xs text-violet-400 hover:text-violet-300 hover:bg-violet-500/10 gap-1.5"
        >
          <Zap className="h-3 w-3" />
          Load Sample
        </Button>
      </div>

      {/* Textarea */}
      <div className="flex-1 relative">
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          disabled={isProcessing}
          placeholder={`Paste your meeting transcript or rough notes here…

Example:
"Team standup — Sarah said she finished the login redesign. Marcus is blocked on the API integration, needs help from DevOps. We decided to push the demo to Friday. Action: Marcus to file a DevOps ticket by EOD."`}
          className="w-full h-full min-h-[480px] lg:min-h-0 resize-none rounded-xl border border-border/50 bg-card/80 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-colors scrollbar-thin disabled:opacity-60 disabled:cursor-not-allowed"
        />
        {/* Character count overlay */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2 text-xs text-muted-foreground/60 pointer-events-none">
          <span>{charCount.toLocaleString()} chars</span>
        </div>
      </div>

      {/* Stats & Actions */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          {hasContent ? (
            <>
              <span className="flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"></span>
                {wordCount.toLocaleString()} words
              </span>
              <span className="text-border">·</span>
              <span>~{Math.ceil(wordCount / 200)} min read</span>
            </>
          ) : (
            <span>Paste transcript above to get started</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {hasContent && !isProcessing && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="text-xs text-muted-foreground hover:text-foreground gap-1.5"
            >
              <RotateCcw className="h-3 w-3" />
              Clear
            </Button>
          )}
          <Button
            onClick={() => onProcess(transcript)}
            disabled={!hasContent || isProcessing}
            size="sm"
            className="gap-2 bg-violet-600 hover:bg-violet-500 text-white disabled:opacity-50 min-w-[160px]"
          >
            {isProcessing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Process Meeting
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Processing message */}
      {isProcessing && (
        <div className="flex items-center gap-2 text-xs text-violet-400/80 bg-violet-500/5 border border-violet-500/20 rounded-lg px-3 py-2">
          <Loader2 className="h-3 w-3 animate-spin flex-shrink-0" />
          <span>Analyzing your meeting with Claude AI…</span>
        </div>
      )}
    </div>
  );
}
