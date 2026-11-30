import { useCallback, useEffect, useRef } from 'react';
import type { ThemeId, ProposalSection, ProposalInput } from '@/types';
import { todayLong } from './proposalGenerator';

export interface ThemeStyle {
  card: string;
  header: string;
  title: string;
  meta: string;
  sectionHeading: string;
  body: string;
  accentBar: string;
  footer: string;
  brandMark: string;
}

export const THEME_STYLES: Record<ThemeId, ThemeStyle> = {
  modern: {
    card: 'bg-white text-navy-900 font-sans',
    header: 'border-b border-navy-100 pb-6 mb-6',
    title: 'font-display text-3xl font-extrabold tracking-tight text-navy-900',
    meta: 'text-sm text-navy-500',
    sectionHeading: 'font-display text-lg font-bold text-navy-900 mb-2',
    body: 'text-[15px] leading-relaxed text-navy-700 whitespace-pre-wrap',
    accentBar: 'w-8 h-1 bg-emerald-500 rounded-full mb-4',
    footer: 'text-xs text-navy-400 mt-8 pt-4 border-t border-navy-100',
    brandMark: 'bg-emerald-500',
  },
  bold: {
    card: 'bg-navy-900 text-white font-sans',
    header: 'bg-emerald-500 -mx-8 -mt-8 px-8 py-7 mb-6 text-navy-950',
    title: 'font-display text-3xl font-extrabold tracking-tight text-navy-950',
    meta: 'text-sm text-navy-800/80',
    sectionHeading: 'font-display text-lg font-bold text-emerald-400 mb-2 uppercase tracking-wide',
    body: 'text-[15px] leading-relaxed text-navy-100 whitespace-pre-wrap',
    accentBar: 'w-12 h-1.5 bg-emerald-400 rounded-full mb-4',
    footer: 'text-xs text-navy-300 mt-8 pt-4 border-t border-navy-700',
    brandMark: 'bg-navy-950',
  },
  executive: {
    card: 'bg-white text-navy-900 font-serif',
    header: 'border-b-2 border-navy-300 pb-6 mb-6',
    title: 'font-serif text-3xl font-bold tracking-normal text-navy-800',
    meta: 'text-sm text-navy-600',
    sectionHeading: 'font-serif text-lg font-bold text-navy-800 mb-2',
    body: 'text-[15px] leading-relaxed text-navy-700 whitespace-pre-wrap',
    accentBar: 'w-16 h-px bg-navy-400 mb-4',
    footer: 'text-xs text-navy-500 mt-8 pt-4 border-t border-navy-200',
    brandMark: 'bg-navy-800',
  },
};

interface ProposalDocumentProps {
  input: ProposalInput;
  sections: ProposalSection[];
  theme: ThemeId;
  editable: boolean;
  onSectionChange: (index: number, body: string) => void;
}

export function ProposalDocument({
  input,
  sections,
  theme,
  editable,
  onSectionChange,
}: ProposalDocumentProps) {
  const s = THEME_STYLES[theme];

  return (
    <div className={`rounded-xl p-8 shadow-sm ${s.card}`}>
      <div className={s.header}>
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 rounded-lg ${s.brandMark} flex items-center justify-center`}>
            <span className="font-display font-extrabold text-lg text-white">P</span>
          </div>
          <span className="font-display font-bold text-sm tracking-widest uppercase opacity-70">
            ProposalFast
          </span>
        </div>
        <h1 className={s.title}>Client Proposal</h1>
        <p className={`${s.meta} mt-2`}>
          Prepared for <span className="font-semibold">{input.clientName.trim() || '—'}</span>
          {' · '}
          {input.projectType}
          {' · '}
          {todayLong()}
        </p>
      </div>

      <div className="space-y-7">
        {sections.map((section, index) => (
          <EditableSection
            key={`${index}-${section.heading}`}
            section={section}
            index={index}
            style={s}
            editable={editable}
            onSectionChange={onSectionChange}
          />
        ))}
      </div>

      <div className={s.footer}>
        This proposal was prepared exclusively for {input.clientName.trim() || 'the client'}.
        Valid for 30 days from the date above. Generated with ProposalFast.
      </div>
    </div>
  );
}

interface EditableSectionProps {
  section: ProposalSection;
  index: number;
  style: ThemeStyle;
  editable: boolean;
  onSectionChange: (index: number, body: string) => void;
}

function EditableSection({
  section,
  index,
  style,
  editable,
  onSectionChange,
}: EditableSectionProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const isEditing = useRef(false);

  // Sync external changes (new AI generation, theme switch) imperatively.
  // We never render children when editable — React must not reconcile inside a
  // contentEditable element or the cursor jumps on every keystroke.
  useEffect(() => {
    if (ref.current && !isEditing.current) {
      if (ref.current.innerText !== section.body) {
        ref.current.innerText = section.body;
      }
    }
  }, [section.body, themeKey(style)]);

  const handleBlur = useCallback(() => {
    isEditing.current = false;
    if (ref.current) onSectionChange(index, ref.current.innerText);
  }, [index, onSectionChange]);

  return (
    <section>
      <div className={style.accentBar} />
      <h2 className={style.sectionHeading}>{section.heading}</h2>
      <p
        ref={ref}
        className={`${style.body} ${editable ? 'editable-body' : ''}`}
        contentEditable={editable}
        suppressContentEditableWarning
        onFocus={() => { isEditing.current = true; }}
        onBlur={handleBlur}
      >
        {editable ? null : section.body}
      </p>
    </section>
  );
}

// Used as a dependency key to re-sync when theme changes
function themeKey(style: ThemeStyle): string {
  return style.body + style.card;
}
