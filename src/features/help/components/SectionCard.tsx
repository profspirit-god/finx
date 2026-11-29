import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { HelpSection } from '../types';

type Props = {
  section: HelpSection;
  defaultOpen?: boolean;
  anchorId: string;
};

export default function SectionCard({ section, defaultOpen = false, anchorId }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div id={anchorId} className="glass">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-white/[0.03] transition-colors"
        aria-expanded={open}
      >
        <p className="text-sm font-medium">{section.title}</p>
        <ChevronDown
          size={16}
          className={['text-dim transition-transform shrink-0', open ? 'rotate-180' : ''].join(' ')}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 -mt-1">
          <p className="text-sm text-dim whitespace-pre-wrap leading-relaxed">{section.content}</p>
        </div>
      )}
    </div>
  );
}