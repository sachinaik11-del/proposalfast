import type { ProposalInput, ProposalSection } from '@/types';
import { generateProposal } from '@/proposalGenerator';

const GEMINI_MODEL = 'gemini-2.0-flash';
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

interface GeminiPart { text: string }
interface GeminiContent { parts: GeminiPart[] }
interface GeminiCandidate {
  content: GeminiContent;
  finishReason?: string;
}
interface GeminiResponse {
  candidates?: GeminiCandidate[];
  error?: { message?: string };
}

function buildPrompt(input: ProposalInput): string {
  return `You are an expert freelance proposal writer who crafts compelling, agency-grade client proposals. You write persuasive, professional copy that wins deals. Your proposals are specific to the client and project type, never generic. You use confident, warm language with a strong closing call-to-action.

Write a client proposal for the following project. Return ONLY a valid JSON object with a "sections" array. Each section has a "heading" (string) and "body" (string, with \\n for line breaks).

Use exactly these 5 section headings in this order:
1. "Executive Summary" — 3-4 sentences thanking the client by name, referencing their specific project type, and setting a confident tone about the value you'll deliver.
2. "Deliverables" — Start with a one-line intro, then list each deliverable from the scope notes as a bullet (use "• " prefix). Add a closing line about revisions/quality.
3. "Timeline" — Reference the timeline provided, then break the work into 4 numbered phases with brief descriptions. Use "1. ", "2. " etc.
4. "Investment" — State the price confidently as an "investment", explain what's included, and mention a 50/50 payment split.
5. "Next Steps" — 3 numbered action items for the client to approve, plus a warm closing line that creates urgency.

Client name: ${input.clientName}
Project type: ${input.projectType}
Rough scope notes: ${input.scopeNotes}
Timeline: ${input.timeline}
Price quote: ${input.priceQuote}

Make the copy specific and tailored — reference the actual deliverables and client name. Be persuasive but not pushy. Return only valid JSON: {"sections": [{"heading": "...", "body": "..."}, ...]}`;
}

function extractJson(text: string): { sections: unknown } {
  // The model may wrap JSON in markdown fences or trailing prose.
  let candidate = text.trim();

  // Strip ```json ... ``` fences
  const fenceMatch = candidate.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) {
    candidate = fenceMatch[1].trim();
  }

  // Find the first { and last } as a last resort
  if (!candidate.startsWith('{')) {
    const first = candidate.indexOf('{');
    const last = candidate.lastIndexOf('}');
    if (first !== -1 && last !== -1 && last > first) {
      candidate = candidate.slice(first, last + 1);
    }
  }

  return JSON.parse(candidate);
}

function validateSections(raw: unknown): ProposalSection[] {
  if (!raw || typeof raw !== 'object') throw new Error('Invalid AI response shape.');
  const obj = raw as { sections?: unknown };
  if (!Array.isArray(obj.sections) || obj.sections.length === 0) {
    throw new Error('AI returned no sections.');
  }
  return obj.sections
    .filter(
      (s): s is Record<string, unknown> =>
        typeof s === 'object' && s !== null &&
        typeof (s as Record<string, unknown>).heading === 'string' &&
        typeof (s as Record<string, unknown>).body === 'string'
    )
    .map((s) => ({ heading: String(s.heading), body: String(s.body) }));
}

export interface GenerateResult {
  sections: ProposalSection[];
  source: 'ai' | 'template';
  warning?: string;
}

/**
 * Generate a proposal. Uses Google Gemini when VITE_GEMINI_API_KEY is present;
 * otherwise falls back to a rich template built from the user's input.
 */
export async function generateProposalAI(input: ProposalInput): Promise<GenerateResult> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();

  // --- Smart fallback: no key → rich template ---
  if (!apiKey) {
    return {
      sections: generateProposal(input),
      source: 'template',
    };
  }

  // --- Call Gemini REST API directly from the frontend ---
  try {
    const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: buildPrompt(input) }] }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: 2048,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => '');
      throw new Error(`Gemini API error ${response.status}: ${errBody.slice(0, 200)}`);
    }

    const data: GeminiResponse = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error('Gemini returned an empty response.');
    }

    const parsed = extractJson(text);
    const sections = validateSections(parsed);

    return { sections, source: 'ai' };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'AI generation failed.';
    // Graceful fallback so the user always gets a proposal
    return {
      sections: generateProposal(input),
      source: 'template',
      warning: message,
    };
  }
}
