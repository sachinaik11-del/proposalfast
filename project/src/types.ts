export type ProjectType =
  | 'Web Design'
  | 'Marketing'
  | 'Video Editing'
  | 'Software'
  | 'Consulting';

export type ThemeId = 'modern' | 'bold' | 'executive';

export interface ProposalInput {
  clientName: string;
  projectType: ProjectType;
  scopeNotes: string;
  timeline: string;
  priceQuote: string;
  theme: ThemeId;
}

export interface ProposalSection {
  heading: string;
  body: string;
}

export const PROJECT_TYPES: ProjectType[] = [
  'Web Design',
  'Marketing',
  'Video Editing',
  'Software',
  'Consulting',
];

export const THEMES: { id: ThemeId; name: string; description: string }[] = [
  { id: 'modern', name: 'Modern Minimal', description: 'Clean, airy, lots of whitespace' },
  { id: 'bold', name: 'Bold Agency', description: 'High-contrast, confident, punchy' },
  { id: 'executive', name: 'Executive Clean', description: 'Formal serif, corporate polish' },
];
