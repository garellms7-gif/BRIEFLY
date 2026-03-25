import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are an expert meeting analyst. Your job is to extract structured information from meeting transcripts or rough notes.

Rules:
- Be concise and business-focused
- Extract only concrete, actionable items — not vague statements
- For action items, format as: "Task — Owner (if mentioned) — Deadline (if mentioned)"
- If no owner or deadline is mentioned for an action item, just show the task
- For the summary, write 3-5 sentences covering what was discussed and the overall outcome
- For decisions, list only firm decisions that were made, not topics discussed
- For follow-up questions, list things explicitly left unresolved or needing further discussion
- Return ONLY valid JSON with no markdown, no code fences, no preamble, no explanation

Meeting Health Score rules:
- Score the meeting from 1–10 based on three factors:
  1. Outcome density: ratio of concrete action items and decisions relative to the length of discussion (more outputs per word = better)
  2. Decision quality: were clear, firm decisions reached, or did the meeting end with everything still open?
  3. Tone and focus: was the conversation focused and constructive, or scattered, circular, or conflict-heavy?
- Map scores to labels: 9–10 = "Highly Productive", 7–8 = "On Track", 5–6 = "Needs Improvement", 1–4 = "Unfocused"
- Write a single sentence for healthSummary explaining the score (e.g. "Strong decision-making with clear owners on every action item, though several topics were left unresolved.")

Required JSON structure:
{
  "summary": "string with 3-5 sentences",
  "decisions": ["string", "string", ...],
  "actionItems": [
    { "task": "string", "owner": "string or null", "deadline": "string or null" },
    ...
  ],
  "followUpQuestions": ["string", "string", ...],
  "healthScore": number between 1 and 10,
  "healthSummary": "one sentence explanation of the score"
}

If the input has no clear decisions, return an empty array for decisions.
If the input has no action items, return an empty array for actionItems.
If there are no unresolved questions, return an empty array for followUpQuestions.`;

export async function POST(request: NextRequest) {
  try {
    const { transcript } = await request.json();

    if (!transcript || typeof transcript !== "string") {
      return NextResponse.json(
        { error: "Transcript is required" },
        { status: 400 }
      );
    }

    if (transcript.trim().length < 20) {
      return NextResponse.json(
        { error: "Transcript is too short to process" },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "API key not configured. Please add ANTHROPIC_API_KEY to your environment variables." },
        { status: 500 }
      );
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Please analyze this meeting transcript and return structured JSON:\n\n${transcript}`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response format from Claude");
    }

    let parsed;
    try {
      // Strip any accidental markdown fences just in case
      const cleaned = content.text
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();
      parsed = JSON.parse(cleaned);
    } catch {
      throw new Error("Failed to parse AI response. Please try again.");
    }

    // Validate required fields
    if (
      typeof parsed.summary !== "string" ||
      !Array.isArray(parsed.decisions) ||
      !Array.isArray(parsed.actionItems) ||
      !Array.isArray(parsed.followUpQuestions) ||
      typeof parsed.healthScore !== "number" ||
      typeof parsed.healthSummary !== "string"
    ) {
      throw new Error("Invalid response structure from AI. Please try again.");
    }

    // Clamp healthScore to valid range
    parsed.healthScore = Math.max(1, Math.min(10, Math.round(parsed.healthScore)));

    return NextResponse.json(parsed);
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      if (error.status === 401) {
        return NextResponse.json(
          { error: "Invalid API key. Please check your ANTHROPIC_API_KEY." },
          { status: 401 }
        );
      }
      if (error.status === 429) {
        return NextResponse.json(
          { error: "Rate limit reached. Please wait a moment and try again." },
          { status: 429 }
        );
      }
      return NextResponse.json(
        { error: `API error: ${error.message}` },
        { status: error.status || 500 }
      );
    }

    const message =
      error instanceof Error ? error.message : "An unexpected error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
