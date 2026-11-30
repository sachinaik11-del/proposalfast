const VISITOR_KEY = 'proposalfast:visitor_id';
const UPGRADED_KEY = 'proposalfast:upgraded';
const GEN_COUNT_KEY = 'proposalfast:gen_count';

export function getVisitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export function isUpgraded(): boolean {
  try {
    return localStorage.getItem(UPGRADED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setUpgraded(): void {
  try {
    localStorage.setItem(UPGRADED_KEY, 'true');
  } catch {
    // ignore
  }
}

/** How many proposals this visitor has generated (for the 1-free-then-paywall rule). */
export function getGenerationCount(): number {
  try {
    const raw = localStorage.getItem(GEN_COUNT_KEY);
    return raw ? parseInt(raw, 10) || 0 : 0;
  } catch {
    return 0;
  }
}

export function incrementGenerationCount(): number {
  const next = getGenerationCount() + 1;
  try {
    localStorage.setItem(GEN_COUNT_KEY, String(next));
  } catch {
    // ignore
  }
  return next;
}

/** Reset used for testing; not called in production. */
export function resetGenerationCount(): void {
  try {
    localStorage.removeItem(GEN_COUNT_KEY);
  } catch {
    // ignore
  }
}
