import type { ProposalInput, ProposalSection, ProjectType } from '@/types';

const PROJECT_BLURB: Record<ProjectType, string> = {
  'Web Design':
    'a custom-designed website that reflects your brand, loads fast, and converts visitors into customers',
  Marketing:
    'a targeted marketing campaign that grows your audience, strengthens brand recall, and drives measurable conversions',
  'Video Editing':
    'professionally edited video content that captures attention, tells your story, and elevates your brand presence',
  Software:
    'a robust software solution built to your specifications, scalable for growth, and engineered for reliability',
  Consulting:
    'expert strategic guidance that clarifies your direction, optimizes your operations, and accelerates your goals',
};

export function todayLong(): string {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function splitDeliverables(notes: string): string[] {
  const lines = notes
    .split(/[\n,;]+/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length > 1) return lines;
  // Try to split by bullet markers or "and"
  const byBullet = notes
    .split(/[\u2022\-\*]|and|&/)
    .map((l) => l.trim())
    .filter((l) => l.length > 2);
  if (byBullet.length > 1) return byBullet;
  return [notes.trim()];
}

export function generateProposal(input: ProposalInput): ProposalSection[] {
  const deliverables = splitDeliverables(input.scopeNotes);
  const blurb = PROJECT_BLURB[input.projectType];
  const clientName = input.clientName.trim() || 'your team';
  const deliverableList = deliverables
    .map((d) => `    • ${d}`)
    .join('\n');

  const executiveSummary = `Thank you for the opportunity to collaborate with ${clientName}. This proposal outlines how we will deliver ${blurb}. After reviewing your goals, we have structured an engagement that is focused, transparent, and built to produce results you can measure. Our approach combines proven methodology with creative execution, ensuring the final outcome not only meets but exceeds your expectations.`;

  const deliverablesBody = `We will deliver the following scope of work, each item crafted to align with your brand and business objectives:\n\n${deliverableList}\n\nEvery deliverable is produced to professional standards and includes two rounds of revisions to ensure the result matches your vision precisely.`;

  const timelineBody = `The project is scheduled for completion within ${input.timeline.trim() || 'the agreed timeframe'}. Below is how the work will flow:\n\n    1. Discovery & Kickoff — align on goals, assets, and direction\n    2. Production & Iteration — execute the scope with progress check-ins\n    3. Review & Refinement — incorporate your feedback and polish\n    4. Final Delivery & Handoff — launch-ready assets and documentation\n\nWe hold ourselves to this schedule and will keep you informed at every milestone.`;

  const investmentBody = `The total investment for this engagement is ${input.priceQuote.trim() || 'to be confirmed'}. This covers the full scope outlined above, including all deliverables, revisions, and project management. Payment is structured as 50% to begin and 50% upon final delivery, ensuring alignment and accountability on both sides.`;

  const nextStepsBody = `To move forward:\n\n    1. Review and approve this proposal by signing below\n    2. We will send an invoice for the initial deposit\n    3. Upon receipt, we schedule the kickoff and begin immediately\n\nWe are excited about the possibility of working with ${clientName} and are confident this engagement will deliver meaningful value. Should you have any questions, we are one message away.`;

  return [
    { heading: 'Executive Summary', body: executiveSummary },
    { heading: 'Deliverables', body: deliverablesBody },
    { heading: 'Timeline', body: timelineBody },
    { heading: 'Investment', body: investmentBody },
    { heading: 'Next Steps', body: nextStepsBody },
  ];
}

export function proposalToPlainText(
  input: ProposalInput,
  sections: ProposalSection[]
): string {
  const header = `CLIENT PROPOSAL\nPrepared for: ${input.clientName.trim() || '—'}\nProject Type: ${input.projectType}\nDate: ${todayLong()}\n${'='.repeat(56)}\n\n`;
  const body = sections
    .map((s) => `${s.heading.toUpperCase()}\n${s.body}\n`)
    .join('\n');
  const footer = `\n${'='.repeat(56)}\nProposal generated with ProposalFast`;
  return header + body + footer;
}
