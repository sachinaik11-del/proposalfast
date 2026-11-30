import type { ProposalInput } from '@/types';

const KEY = 'proposalfast:draft';
const SAVED_KEY = 'proposalfast:saved';

export function loadDraft(): Partial<ProposalInput> | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Partial<ProposalInput>) : null;
  } catch {
    return null;
  }
}

export function saveDraft(input: Partial<ProposalInput>): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(input));
  } catch {
    // ignore
  }
}

export interface SavedProposal {
  id: string;
  clientName: string;
  projectType: string;
  createdAt: string;
}

export function loadSavedProposals(): SavedProposal[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    return raw ? (JSON.parse(raw) as SavedProposal[]) : [];
  } catch {
    return [];
  }
}

export function addSavedProposal(p: SavedProposal): void {
  const list = loadSavedProposals();
  list.unshift(p);
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(list.slice(0, 20)));
  } catch {
    // ignore
  }
}
