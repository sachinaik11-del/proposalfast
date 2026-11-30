// Edge function: generate-proposal
// Generates a tailored, persuasive client proposal using OpenAI's Chat Completions API.
// Enforces a freemium limit: 1 free generation per visitor_id, then requires an upgrade.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const FREE_LIMIT = 1;

interface ProposalRequest {
  clientName: string;
  projectType: string;
  scopeNotes: string;
  timeline: string;
  priceQuote: string;
  visitorId: string;
}

interface ProposalSection {
  heading: string;
  body: string;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  const openaiKey = Deno.env.get("OPENAI_API_KEY") ?? "";

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse({ error: "Server is not configured." }, 500);
  }

  let body: ProposalRequest;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body." }, 400);
  }

  const { clientName, projectType, scopeNotes, timeline, priceQuote, visitorId } = body;

  if (!visitorId || typeof visitorId !== "string") {
    return jsonResponse({ error: "Missing visitor identifier." }, 400);
  }
  if (!clientName?.trim() || !projectType?.trim() || !scopeNotes?.trim()) {
    return jsonResponse({ error: "Client name, project type, and scope notes are required." }, 400);
  }

  // --- Check freemium limit by querying proposal_generations via the REST API ---
  try {
    const countRes = await fetch(
      `${supabaseUrl}/rest/v1/proposal_generations?select=id&visitor_id=eq.${encodeURIComponent(visitorId)}`,
      {
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
          "Content-Type": "application/json",
        },
      }
    );
    if (countRes.ok) {
      const rows = await countRes.json();
      if (Array.isArray(rows) && rows.length >= FREE_LIMIT) {
        return jsonResponse(
          { error: "FREE_LIMIT_REACHED", message: "You have used your free proposal. Upgrade to generate unlimited proposals." },
          402
        );
      }
    }
  } catch {
    // If the count check fails, continue — don't block on infra hiccups.
  }

  // --- Record this generation attempt ---
  try {
    await fetch(`${supabaseUrl}/rest/v1/proposal_generations`, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ visitor_id: visitorId }),
    });
  } catch {
    // non-fatal
  }

  // --- Generate the proposal with OpenAI (or fallback to template if no key) ---
  if (!openaiKey) {
    const fallback = buildFallbackProposal(clientName, projectType, scopeNotes, timeline, priceQuote);
    return jsonResponse({ sections: fallback, source: "template" });
  }

  try {
    const sections = await generateWithOpenAI(openaiKey, {
      clientName,
      projectType,
      scopeNotes,
      timeline,
      priceQuote,
    });
    return jsonResponse({ sections, source: "ai" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Generation failed.";
    // Graceful fallback so the user still gets a proposal
    const fallback = buildFallbackProposal(clientName, projectType, scopeNotes, timeline, priceQuote);
    return jsonResponse({ sections: fallback, source: "template", warning: message });
  }
}

async function generateWithOpenAI(
  apiKey: string,
  input: { clientName: string; projectType: string; scopeNotes: string; timeline: string; priceQuote: string }
): Promise<ProposalSection[]> {
  const systemPrompt = `You are an expert freelance proposal writer who crafts compelling, agency-grade client proposals. You write persuasive, professional copy that wins deals. Your proposals are specific to the client and project type, never generic. You use confident, warm language with a strong closing call-to-action.`;

  const userPrompt = `Write a client proposal for the following project. Return ONLY a JSON object with a "sections" array. Each section has a "heading" (string) and "body" (string, with \\n for line breaks).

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

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
      max_tokens: 1800,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI API error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("Empty response from AI.");
  }

  const parsed = JSON.parse(content);
  const sections = parsed.sections;
  if (!Array.isArray(sections) || sections.length === 0) {
    throw new Error("AI returned no sections.");
  }

  // Validate shape
  return sections
    .filter((s: unknown): s is ProposalSection =>
      typeof s === "object" && s !== null &&
      typeof (s as ProposalSection).heading === "string" &&
      typeof (s as ProposalSection).body === "string"
    )
    .map((s: ProposalSection) => ({ heading: s.heading, body: s.body }));
}

function buildFallbackProposal(
  clientName: string,
  projectType: string,
  scopeNotes: string,
  timeline: string,
  priceQuote: string
): ProposalSection[] {
  const deliverables = scopeNotes
    .split(/[\n,;]+|[\u2022\-\*]/)
    .map((l) => l.trim())
    .filter((l) => l.length > 1);
  const deliverableList = (deliverables.length > 0 ? deliverables : [scopeNotes.trim()])
    .map((d) => `    • ${d}`)
    .join("\n");

  const name = clientName.trim() || "your team";

  return [
    {
      heading: "Executive Summary",
      body: `Thank you for the opportunity to collaborate with ${name}. This proposal outlines how we will deliver an outstanding ${projectType.toLowerCase()} engagement tailored to your specific goals. After reviewing your requirements, we have structured an approach that is focused, transparent, and designed to produce measurable results. We are confident this partnership will deliver meaningful value to your business.`,
    },
    {
      heading: "Deliverables",
      body: `We will deliver the following scope of work, each item crafted to align with your brand and business objectives:\n\n${deliverableList}\n\nEvery deliverable is produced to professional standards and includes two rounds of revisions to ensure the result matches your vision precisely.`,
    },
    {
      heading: "Timeline",
      body: `The project is scheduled for completion within ${timeline.trim() || "the agreed timeframe"}. Below is how the work will flow:\n\n    1. Discovery & Kickoff — align on goals, assets, and direction\n    2. Production & Iteration — execute the scope with progress check-ins\n    3. Review & Refinement — incorporate your feedback and polish\n    4. Final Delivery & Handoff — launch-ready assets and documentation\n\nWe hold ourselves to this schedule and will keep you informed at every milestone.`,
    },
    {
      heading: "Investment",
      body: `The total investment for this engagement is ${priceQuote.trim() || "to be confirmed"}. This covers the full scope outlined above, including all deliverables, revisions, and project management. Payment is structured as 50% to begin and 50% upon final delivery, ensuring alignment and accountability on both sides.`,
    },
    {
      heading: "Next Steps",
      body: `To move forward:\n\n    1. Review and approve this proposal by signing below\n    2. We will send an invoice for the initial deposit\n    3. Upon receipt, we schedule the kickoff and begin immediately\n\nWe are excited about the possibility of working with ${name} and are confident this engagement will deliver exceptional value. This proposal is valid for 30 days — let's get started.`,
    },
  ];
}
