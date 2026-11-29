import { useEffect, useState } from 'react';
import { Wallet, Receipt, LayoutDashboard, Database, Sparkles, ChevronDown, AlertTriangle } from 'lucide-react';
import type { HelpCategory } from '../types';
import SectionCard from './SectionCard';


const ICONS = {
  wallets: Wallet,
  records: Receipt,
  dashboard: LayoutDashboard,
  'data-tools': Database,
  ai: Sparkles,
  troubleshooting: AlertTriangle,
};

type Props = {
  category: HelpCategory;
  expandAll?: boolean;
  targetSectionId?: string | null;
};

export default function CategoryCard({ category, expandAll, targetSectionId }: Props) {
  const [open, setOpen] = useState(expandAll ?? false);
  const Icon = ICONS[category.id as keyof typeof ICONS] ?? Wallet;

  const hasTarget = targetSectionId && category.sections.some((s) => s.id === targetSectionId);

  // When a target section is passed, force-open this category
  useEffect(() => {
    if (hasTarget) setOpen(true);
  }, [hasTarget]);

  // After open + render, scroll to the section
  useEffect(() => {
    if (!hasTarget || !targetSectionId) return;
    const t = setTimeout(() => {
      const el = document.getElementById(`help-${targetSectionId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el?.classList.add('ring-2', 'ring-gold-400/50');
      setTimeout(() => el?.classList.remove('ring-2', 'ring-gold-400/50'), 2000);
    }, 200);
    return () => clearTimeout(t);
  }, [hasTarget, targetSectionId]);

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 p-4 glass-strong hover:bg-white/[0.06] transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gold-400/15 flex items-center justify-center">
            <Icon size={18} strokeWidth={1.75} className="text-gold-400" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold">{category.title}</p>
            <p className="text-xs text-mute mt-0.5">{category.description}</p>
          </div>
        </div>
        <ChevronDown
          size={16}
          className={['text-dim transition-transform shrink-0', open ? 'rotate-180' : ''].join(' ')}
        />
      </button>

      {open && (
        <div className="space-y-1.5 pl-2">
          {category.sections.map((section) => (
            <SectionCard
              key={section.id}
              section={section}
              anchorId={`help-${section.id}`}
              defaultOpen={hasTarget === true && section.id === targetSectionId}
            />
          ))}
        </div>
      )}
    </div>
  );
}