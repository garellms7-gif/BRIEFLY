"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MeetingResult, ActionItem } from "@/lib/types";
import {
  Check,
  CheckSquare,
  ClipboardList,
  Copy,
  HelpCircle,
  Lightbulb,
  ListTodo,
  Loader2,
  SquareCheck,
  TriangleAlert,
} from "lucide-react";

interface OutputPanelProps {
  result: MeetingResult | null;
  isProcessing: boolean;
  error: string | null;
}

function CopyButton({
  text,
  label = "Copy",
  size = "sm",
}: {
  text: string;
  label?: string;
  size?: "sm" | "xs";
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for environments without clipboard API
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Button
      variant="ghost"
      size={size === "xs" ? "sm" : "sm"}
      onClick={handleCopy}
      className={`gap-1.5 transition-all ${
        size === "xs" ? "h-7 px-2 text-xs" : "text-xs"
      } ${
        copied
          ? "text-green-400 hover:text-green-400"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3" />
          {label !== "Copy" ? "Copied!" : "Copied!"}
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" />
          {label}
        </>
      )}
    </Button>
  );
}

function SectionHeader({
  icon,
  title,
  count,
  copyText,
  accentColor,
}: {
  icon: React.ReactNode;
  title: string;
  count: number;
  copyText: string;
  accentColor: string;
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <span className={accentColor}>{icon}</span>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <span className="text-xs text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded">
          {count}
        </span>
      </div>
      <CopyButton text={copyText} size="xs" />
    </div>
  );
}

function ActionItemRow({ item }: { item: ActionItem }) {
  const [checked, setChecked] = useState(false);

  return (
    <div
      className={`flex items-start gap-3 py-2.5 px-3 rounded-lg border transition-all cursor-pointer group ${
        checked
          ? "bg-green-500/5 border-green-500/20"
          : "bg-muted/30 border-border/50 hover:border-border"
      }`}
      onClick={() => setChecked(!checked)}
    >
      <div className="mt-0.5 flex-shrink-0">
        {checked ? (
          <SquareCheck className="h-4 w-4 text-green-400" />
        ) : (
          <CheckSquare className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm ${
            checked ? "line-through text-muted-foreground" : "text-foreground"
          }`}
        >
          {item.task}
        </p>
        {(item.owner || item.deadline) && (
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {item.owner && (
              <span className="text-xs text-blue-400/80 bg-blue-500/10 px-1.5 py-0.5 rounded">
                {item.owner}
              </span>
            )}
            {item.deadline && (
              <span className="text-xs text-amber-400/80 bg-amber-500/10 px-1.5 py-0.5 rounded">
                {item.deadline}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

type HealthTier = {
  label: string;
  color: string;
  ringColor: string;
  bgColor: string;
  barColor: string;
  textColor: string;
};

function getHealthTier(score: number): HealthTier {
  if (score >= 9)
    return {
      label: "Highly Productive",
      color: "text-green-400",
      ringColor: "ring-green-500/40",
      bgColor: "bg-green-500/8",
      barColor: "bg-green-500",
      textColor: "text-green-300",
    };
  if (score >= 7)
    return {
      label: "On Track",
      color: "text-emerald-400",
      ringColor: "ring-emerald-500/40",
      bgColor: "bg-emerald-500/8",
      barColor: "bg-emerald-500",
      textColor: "text-emerald-300",
    };
  if (score >= 5)
    return {
      label: "Needs Improvement",
      color: "text-yellow-400",
      ringColor: "ring-yellow-500/40",
      bgColor: "bg-yellow-500/8",
      barColor: "bg-yellow-500",
      textColor: "text-yellow-300",
    };
  return {
    label: "Unfocused",
    color: "text-red-400",
    ringColor: "ring-red-500/40",
    bgColor: "bg-red-500/8",
    barColor: "bg-red-500",
    textColor: "text-red-300",
  };
}

function HealthScoreCard({
  score,
  summary,
}: {
  score: number;
  summary: string;
}) {
  const tier = getHealthTier(score);
  const pct = ((score - 1) / 9) * 100;

  return (
    <div
      className={`rounded-xl border ${tier.ringColor} ring-1 ${tier.bgColor} border-border/40 p-4`}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Score circle */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div
            className={`w-14 h-14 rounded-full ring-2 ${tier.ringColor} bg-background/60 flex flex-col items-center justify-center`}
          >
            <span className={`text-xl font-bold leading-none ${tier.color}`}>
              {score}
            </span>
            <span className="text-[10px] text-muted-foreground leading-none mt-0.5">
              /10
            </span>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mb-0.5">
              Health Score
            </p>
            <p className={`text-sm font-semibold ${tier.color}`}>
              {tier.label}
            </p>
          </div>
        </div>

        {/* Summary text */}
        <p className="text-xs text-muted-foreground leading-relaxed flex-1 pt-0.5 hidden sm:block">
          {summary}
        </p>
      </div>

      {/* Progress bar */}
      <div className="mt-3">
        <div className="h-1.5 w-full rounded-full bg-muted/40 overflow-hidden">
          <div
            className={`h-full rounded-full ${tier.barColor} transition-all duration-700 ease-out`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-muted-foreground/50">Unfocused</span>
          <span className="text-[10px] text-muted-foreground/50">
            Highly Productive
          </span>
        </div>
      </div>

      {/* Summary on mobile */}
      <p className="text-xs text-muted-foreground leading-relaxed mt-2 sm:hidden">
        {summary}
      </p>
    </div>
  );
}

function buildCopyAll(result: MeetingResult): string {
  const lines: string[] = [];

  const tier = getHealthTier(result.healthScore);
  lines.push(`MEETING HEALTH SCORE: ${result.healthScore}/10 — ${tier.label}`);
  lines.push(result.healthSummary);
  lines.push("");

  lines.push("MEETING SUMMARY");
  lines.push("=".repeat(40));
  lines.push(result.summary);
  lines.push("");

  if (result.decisions.length > 0) {
    lines.push("KEY DECISIONS");
    lines.push("=".repeat(40));
    result.decisions.forEach((d) => lines.push(`• ${d}`));
    lines.push("");
  }

  if (result.actionItems.length > 0) {
    lines.push("ACTION ITEMS");
    lines.push("=".repeat(40));
    result.actionItems.forEach((item) => {
      let line = `☐ ${item.task}`;
      if (item.owner) line += ` — ${item.owner}`;
      if (item.deadline) line += ` — ${item.deadline}`;
      lines.push(line);
    });
    lines.push("");
  }

  if (result.followUpQuestions.length > 0) {
    lines.push("FOLLOW-UP QUESTIONS");
    lines.push("=".repeat(40));
    result.followUpQuestions.forEach((q) => lines.push(`? ${q}`));
  }

  return lines.join("\n");
}

export default function OutputPanel({
  result,
  isProcessing,
  error,
}: OutputPanelProps) {
  if (isProcessing) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[600px] lg:min-h-0 rounded-xl border border-border/50 bg-card/50">
        <div className="flex flex-col items-center gap-4 text-center p-8">
          <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center">
            <Loader2 className="h-6 w-6 text-violet-400 animate-spin" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              Analyzing your meeting…
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Claude is extracting insights from your transcript
            </p>
          </div>
          <div className="flex gap-1 mt-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-violet-400/60 animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[600px] lg:min-h-0 rounded-xl border border-destructive/30 bg-destructive/5">
        <div className="flex flex-col items-center gap-3 text-center p-8">
          <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
            <TriangleAlert className="h-6 w-6 text-destructive" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              Processing Failed
            </p>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
              {error}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[600px] lg:min-h-0 rounded-xl border border-dashed border-border/40 bg-card/20">
        <div className="flex flex-col items-center gap-3 text-center p-8">
          <div className="w-12 h-12 rounded-full bg-muted/30 flex items-center justify-center">
            <ClipboardList className="h-6 w-6 text-muted-foreground/50" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Results will appear here
            </p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Paste a transcript and click &ldquo;Process Meeting&rdquo;
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4 w-full max-w-xs">
            {[
              { label: "Summary", color: "bg-violet-500/10 text-violet-400" },
              { label: "Decisions", color: "bg-blue-500/10 text-blue-400" },
              { label: "Action Items", color: "bg-green-500/10 text-green-400" },
              { label: "Follow-ups", color: "bg-amber-500/10 text-amber-400" },
            ].map((section) => (
              <div
                key={section.label}
                className={`${section.color} rounded-lg px-3 py-2 text-xs font-medium text-center`}
              >
                {section.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const summaryText = result.summary;
  const decisionsText = result.decisions.map((d) => `• ${d}`).join("\n");
  const actionItemsText = result.actionItems
    .map((item) => {
      let line = item.task;
      if (item.owner) line += ` — ${item.owner}`;
      if (item.deadline) line += ` — ${item.deadline}`;
      return `☐ ${line}`;
    })
    .join("\n");
  const followUpText = result.followUpQuestions.map((q) => `? ${q}`).join("\n");
  const copyAllText = buildCopyAll(result);

  return (
    <div className="flex flex-col gap-4 h-full min-h-[600px] lg:min-h-0">
      {/* Panel Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <h2 className="text-sm font-semibold text-foreground">
            Meeting Analysis
          </h2>
        </div>
        <CopyButton text={copyAllText} label="Copy All" />
      </div>

      {/* Scrollable results */}
      <div className="flex-1 overflow-y-auto space-y-4 scrollbar-thin pr-1">
        {/* Health Score */}
        <HealthScoreCard
          score={result.healthScore}
          summary={result.healthSummary}
        />

        {/* Summary */}
        <div className="rounded-xl border border-border/50 bg-card/80 p-4">
          <SectionHeader
            icon={<Lightbulb className="h-4 w-4" />}
            title="Meeting Summary"
            count={1}
            copyText={summaryText}
            accentColor="text-violet-400"
          />
          <p className="text-sm text-muted-foreground leading-relaxed">
            {result.summary}
          </p>
        </div>

        {/* Decisions */}
        <div className="rounded-xl border border-border/50 bg-card/80 p-4">
          <SectionHeader
            icon={<CheckSquare className="h-4 w-4" />}
            title="Key Decisions Made"
            count={result.decisions.length}
            copyText={decisionsText}
            accentColor="text-blue-400"
          />
          {result.decisions.length === 0 ? (
            <p className="text-xs text-muted-foreground/60 italic">
              No clear decisions were identified in this transcript.
            </p>
          ) : (
            <ul className="space-y-2">
              {result.decisions.map((decision, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400/60 flex-shrink-0" />
                  <span className="text-muted-foreground">{decision}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Action Items */}
        <div className="rounded-xl border border-border/50 bg-card/80 p-4">
          <SectionHeader
            icon={<ListTodo className="h-4 w-4" />}
            title="Action Items"
            count={result.actionItems.length}
            copyText={actionItemsText}
            accentColor="text-green-400"
          />
          {result.actionItems.length === 0 ? (
            <p className="text-xs text-muted-foreground/60 italic">
              No concrete action items were identified.
            </p>
          ) : (
            <div className="space-y-2">
              {result.actionItems.map((item, i) => (
                <ActionItemRow key={i} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Follow-up Questions */}
        <div className="rounded-xl border border-border/50 bg-card/80 p-4">
          <SectionHeader
            icon={<HelpCircle className="h-4 w-4" />}
            title="Follow-up Questions"
            count={result.followUpQuestions.length}
            copyText={followUpText}
            accentColor="text-amber-400"
          />
          {result.followUpQuestions.length === 0 ? (
            <p className="text-xs text-muted-foreground/60 italic">
              No unresolved questions were identified.
            </p>
          ) : (
            <ul className="space-y-2">
              {result.followUpQuestions.map((question, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 flex-shrink-0 text-amber-400/60 font-bold">
                    ?
                  </span>
                  <span className="text-muted-foreground">{question}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
