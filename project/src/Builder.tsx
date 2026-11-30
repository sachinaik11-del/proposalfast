import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, Copy, Check, Printer, Palette, FileText,
  User, FolderKanban, AlignLeft, CalendarDays, DollarSign,
  Sparkles, Wand2, Loader2, Pencil, AlertCircle,
} from 'lucide-react';
import type { ProposalInput, ThemeId, ProjectType, ProposalSection } from '@/types';
import { PROJECT_TYPES, THEMES } from '@/types';
import { generateProposal, proposalToPlainText } from '@/proposalGenerator';
import { ProposalDocument, THEME_STYLES } from '@/themes';
import { loadDraft, saveDraft, addSavedProposal } from '@/storage';
import { isUpgraded, getGenerationCount, incrementGenerationCount } from '@/freemium';
import { generateProposalAI } from '@/aiClient';
import { UpgradeModal } from '@/UpgradeModal';

interface BuilderProps {
  onBack: () => void;
}

const EMPTY: ProposalInput = {
  clientName: '',
  projectType: 'Web Design',
  scopeNotes: '',
  timeline: '',
  priceQuote: '',
  theme: 'modern',
};

type GenStatus = 'idle' | 'loading' | 'success' | 'error' | 'paywall';

export function Builder({ onBack }: BuilderProps) {
  const [input, setInput] = useState<ProposalInput>(() => ({
    ...EMPTY,
    ...(loadDraft() ?? {}),
  }));
  const [sections, setSections] = useState<ProposalSection[]>([]);
  const [generated, setGenerated] = useState(false);
  const [editable, setEditable] = useState(true);
  const [genStatus, setGenStatus] = useState<GenStatus>('idle');
  const [genError, setGenError] = useState('');
  const [genSource, setGenSource] = useState<'ai' | 'template' | ''>('');
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [upgraded, setUpgradedState] = useState(isUpgraded());

  useEffect(() => {
    saveDraft(input);
  }, [input]);

  // Live template preview before first AI generation
  const templateSections = useMemo(() => generateProposal(input), [input]);
  const displaySections = generated ? sections : templateSections;

  const plainText = useMemo(
    () => proposalToPlainText(input, displaySections),
    [input, displaySections]
  );

  const update = <K extends keyof ProposalInput>(key: K, value: ProposalInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }));

  const handleSectionChange = useCallback((index: number, body: string) => {
    setSections((prev) => {
      const next = [...prev];
      if (next[index]) {
        next[index] = { ...next[index], body };
      }
      return next;
    });
  }, []);

  const isReady =
    input.clientName.trim() &&
    input.scopeNotes.trim() &&
    input.timeline.trim() &&
    input.priceQuote.trim();

  const handleGenerate = async () => {
    if (!input.clientName.trim() || !input.scopeNotes.trim()) {
      setGenError('Please fill in at least the client name and scope notes.');
      setGenStatus('error');
      return;
    }

    // --- Freemium paywall: 1 free proposal, then upgrade modal ---
    if (!upgraded && getGenerationCount() >= 1) {
      setGenStatus('paywall');
      setShowUpgrade(true);
      return;
    }

    setGenStatus('loading');
    setGenError('');

    try {
      const result = await generateProposalAI(input);

      setSections(result.sections);
      setGenerated(true);
      setGenStatus('success');
      setGenSource(result.source);
      setEditable(true);

      // Count this generation toward the free limit
      if (!upgraded) {
        incrementGenerationCount();
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setGenError(message);
      setGenStatus('error');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = plainText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    addSavedProposal({
      id: crypto.randomUUID(),
      clientName: input.clientName || 'Untitled',
      projectType: input.projectType,
      createdAt: new Date().toISOString(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    window.print();
  };

  return (
    <div className="min-h-screen bg-navy-50/40 flex flex-col">
      {/* Top bar */}
      <header className="no-print sticky top-0 z-40 bg-white border-b border-navy-100">
        <div className="px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 text-navy-600 hover:text-navy-900 font-medium text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="w-px h-6 bg-navy-100" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-navy-900 flex items-center justify-center">
                <FileText className="w-4.5 h-4.5 text-emerald-400" strokeWidth={2.5} />
              </div>
              <span className="font-display font-extrabold tracking-tight text-navy-900 hidden sm:inline">
                Proposal<span className="text-emerald-600">Fast</span>
              </span>
            </div>
            {upgraded && (
              <span className="hidden md:inline-flex items-center gap-1 text-xs font-semibold bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">
                <Check className="w-3 h-3" /> Pro
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setEditable((v) => !v)}
              className={`inline-flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-lg border transition-colors ${
                editable
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                  : 'border-navy-200 text-navy-600 hover:bg-navy-50'
              }`}
              title="Toggle inline editing"
            >
              <Pencil className="w-4 h-4" />
              <span className="hidden sm:inline">{editable ? 'Editing' : 'Edit'}</span>
            </button>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-lg border border-navy-200 text-navy-700 hover:bg-navy-50 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="hidden sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 text-sm font-semibold px-3.5 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">{saved ? 'Saved!' : 'Export PDF'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Theme switcher strip */}
      <div className="no-print bg-white border-b border-navy-100">
        <div className="px-4 md:px-6 py-3 flex items-center gap-3 overflow-x-auto">
          <div className="flex items-center gap-1.5 text-navy-500 text-xs font-semibold uppercase tracking-wide flex-shrink-0">
            <Palette className="w-4 h-4" />
            Theme
          </div>
          <div className="flex items-center gap-2">
            {THEMES.map((t) => {
              const active = input.theme === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => update('theme', t.id as ThemeId)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${
                    active
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-navy-200 text-navy-600 hover:border-navy-300 hover:bg-navy-50'
                  }`}
                >
                  <ThemeSwatch theme={t.id} />
                  {t.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Workspace */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-6 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-6">
        {/* Form */}
        <div className="no-print">
          <div className="bg-white rounded-2xl border border-navy-100 p-6 md:p-7">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <h2 className="font-display text-xl font-bold text-navy-900">Proposal Details</h2>
            </div>
            <p className="text-sm text-navy-500 mb-6">
              Fill in the basics, then click Generate to create a winning proposal with AI.
            </p>

            <div className="space-y-5">
              <Field label="Client Name" icon={User}>
                <input
                  type="text"
                  value={input.clientName}
                  onChange={(e) => update('clientName', e.target.value)}
                  placeholder="e.g. Acme Studio"
                  className="form-input"
                />
              </Field>

              <Field label="Project Type" icon={FolderKanban}>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PROJECT_TYPES.map((pt) => {
                    const active = input.projectType === pt;
                    return (
                      <button
                        key={pt}
                        type="button"
                        onClick={() => update('projectType', pt as ProjectType)}
                        className={`px-3 py-2.5 rounded-lg text-sm font-medium border transition-all text-left ${
                          active
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500/30'
                            : 'border-navy-200 text-navy-600 hover:border-navy-300 hover:bg-navy-50'
                        }`}
                      >
                        {pt}
                      </button>
                    );
                  })}
                </div>
              </Field>

              <Field label="Rough Project Notes / Scope" icon={AlignLeft}>
                <textarea
                  value={input.scopeNotes}
                  onChange={(e) => update('scopeNotes', e.target.value)}
                  placeholder={'e.g.\n- 5-page responsive website\n- Custom homepage design\n- Contact form integration\n- SEO setup'}
                  rows={5}
                  className="form-input resize-y"
                />
                <p className="mt-1.5 text-xs text-navy-400">
                  Tip: separate items with new lines, commas, or bullets.
                </p>
              </Field>

              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Timeline" icon={CalendarDays}>
                  <input
                    type="text"
                    value={input.timeline}
                    onChange={(e) => update('timeline', e.target.value)}
                    placeholder="e.g. 3 weeks"
                    className="form-input"
                  />
                </Field>

                <Field label="Price Quote" icon={DollarSign}>
                  <input
                    type="text"
                    value={input.priceQuote}
                    onChange={(e) => update('priceQuote', e.target.value)}
                    placeholder="e.g. $4,500"
                    className="form-input"
                  />
                </Field>
              </div>
            </div>

            {/* Generate button */}
            <div className="mt-7">
              <button
                onClick={handleGenerate}
                disabled={genStatus === 'loading'}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl text-base transition-all shadow-lg shadow-emerald-600/20"
              >
                {genStatus === 'loading' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Your Proposal...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    {generated ? 'Regenerate Proposal' : 'Generate Winning Proposal'}
                  </>
                )}
              </button>

              {/* Status messages */}
              {genStatus === 'success' && (
                <div className="mt-3 flex items-start gap-2 text-sm text-emerald-700 bg-emerald-50 rounded-lg px-4 py-3 animate-fade-in">
                  <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>
                    {genSource === 'ai'
                      ? 'AI-generated proposal ready! Click any text in the preview to edit it.'
                      : 'Proposal generated. Click any text in the preview to edit it.'}
                  </span>
                </div>
              )}

              {genStatus === 'error' && (
                <div className="mt-3 flex items-start gap-2 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3 animate-fade-in">
                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <span>{genError || 'Something went wrong. Please try again.'}</span>
                </div>
              )}

              {!generated && genStatus !== 'loading' && genStatus !== 'error' && (
                <p className="mt-3 text-center text-xs text-navy-400">
                  {upgraded
                    ? 'Unlimited generations — you can generate as many as you need.'
                    : '1 free proposal — no signup required.'}
                </p>
              )}
            </div>

            {!isReady && !generated && (
              <div className="mt-4 flex items-center gap-2 text-sm text-navy-500 bg-navy-50 rounded-lg px-4 py-3">
                <Sparkles className="w-4 h-4 text-navy-400" />
                Fill in all fields for the best AI-generated result.
              </div>
            )}
          </div>
        </div>

        {/* Live preview */}
        <div className="flex flex-col min-w-0">
          <div className="no-print flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-sm font-bold uppercase tracking-wide text-navy-500">
                {generated ? 'Proposal' : 'Live Preview'}
              </h2>
              {generated && editable && (
                <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                  <Pencil className="w-3 h-3" /> Click to edit
                </span>
              )}
            </div>
            <span className="text-xs text-navy-400">
              {THEMES.find((t) => t.id === input.theme)?.name}
            </span>
          </div>
          <div className="preview-scroll overflow-y-auto rounded-2xl bg-navy-100/40 p-4 md:p-6 flex-1 max-h-[calc(100vh-220px)]">
            <div id="proposal-print">
              <ProposalDocument
                input={input}
                sections={displaySections}
                theme={input.theme}
                editable={generated && editable}
                onSectionChange={handleSectionChange}
              />
            </div>
          </div>
        </div>
      </div>

      <UpgradeModal
        open={showUpgrade}
        onClose={() => {
          setShowUpgrade(false);
          if (genStatus !== 'success') {
            setGenStatus('error');
            setGenError('You have used your free proposal. Upgrade to generate unlimited proposals.');
          }
        }}
      />

      <style>{`
        .form-input {
          width: 100%;
          padding: 0.625rem 0.875rem;
          border-radius: 0.625rem;
          border: 1px solid #d9e2ef;
          background: #fff;
          color: #0f1f3a;
          font-size: 0.9375rem;
          transition: border-color 0.15s, box-shadow 0.15s;
          outline: none;
        }
        .form-input::placeholder { color: #b3c5df; }
        .form-input:focus {
          border-color: #10b981;
          box-shadow: 0 0 0 3px rgba(16,185,129,0.15);
        }
      `}</style>
    </div>
  );
}

function Field({
  label, icon: Icon, children,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-sm font-semibold text-navy-700 mb-1.5">
        <Icon className="w-4 h-4 text-navy-400" />
        {label}
      </label>
      {children}
    </div>
  );
}

function ThemeSwatch({ theme }: { theme: ThemeId }) {
  const s = THEME_STYLES[theme];
  return (
    <span
      className={`inline-flex w-5 h-5 rounded overflow-hidden ring-1 ring-black/10 ${s.card.split(' ')[0]}`}
    >
      <span className={`w-1/3 ${s.brandMark}`} />
      <span className="flex-1" />
    </span>
  );
}
