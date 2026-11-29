import { useState } from 'react';
import { LifeBuoy, MessageSquare, ExternalLink } from 'lucide-react';
import { Button, Notice } from '@/ui';
import HelpSearch from './components/HelpSearch';
import CategoryCard from './components/CategoryCard';
import FaqAccordion from './components/FaqAccordion';
import KeyboardShortcuts from './components/KeyboardShortcuts';
import PrivacySection from './components/PrivacySection';
import { FEATURE_CATEGORIES } from './content/featureGuides';
import { TROUBLESHOOTING_CATEGORY } from './content/troubleshooting';

const ALL_CATEGORIES = [...FEATURE_CATEGORIES, TROUBLESHOOTING_CATEGORY];

export default function HelpPage() {
  const [targetCategory, setTargetCategory] = useState<string | null>(null);
  const [targetSection, setTargetSection] = useState<string | null>(null);

  const handleSearchSelect = (catId: string, sectionId: string) => {
    setTargetCategory(catId);
    setTargetSection(sectionId);
    setTimeout(() => {
      setTargetCategory(null);
      setTargetSection(null);
    }, 3000);
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold">Help</h1>
        <p className="text-sm text-dim mt-1">
          Guides and troubleshooting for every FinX feature. Search below or browse by category.
        </p>
      </div>

      <HelpSearch categories={ALL_CATEGORIES} onSelect={handleSearchSelect} />

      <div className="space-y-3">
        {ALL_CATEGORIES.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            targetSectionId={targetCategory === cat.id ? targetSection : null}
          />
        ))}
      </div>

      <div className="border-t border-[var(--line)] pt-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold">Frequently asked questions</h2>
          <p className="text-sm text-dim mt-1">Quick answers to common questions.</p>
        </div>
        <FaqAccordion />
      </div>

      <div className="border-t border-[var(--line)] pt-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold">Keyboard shortcuts</h2>
          <p className="text-sm text-dim mt-1">Speed up common actions.</p>
        </div>
        <KeyboardShortcuts />
      </div>

      <div className="border-t border-[var(--line)] pt-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold">Privacy & data</h2>
          <p className="text-sm text-dim mt-1">What stays on your device, what goes to servers, and what never leaves.</p>
        </div>
        <PrivacySection />
      </div>

      <div className="border-t border-[var(--line)] pt-6">
        <h2 className="text-base font-semibold">Still need help?</h2>
        <p className="text-sm text-dim mt-1">Two ways to get more help from the developer.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <div className="glass p-4">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare size={16} className="text-gold-400" />
              <p className="text-sm font-medium">Send feedback</p>
            </div>
            <p className="text-xs text-dim mb-3">
              Use the floating feedback button at the bottom right of any page to report a bug or suggest an idea.
            </p>
            <Notice variant="info">
              Your message is sent to the developer. Financial data is never included.
            </Notice>
          </div>

          <div className="glass p-4">
            <div className="flex items-center gap-2 mb-2">
              <LifeBuoy size={16} className="text-gold-400" />
              <p className="text-sm font-medium">Source code and issues</p>
            </div>
            <p className="text-xs text-dim mb-3">
              FinX is open source. Report bugs directly on GitHub or read the code to understand how it works.
            </p>
            <a
              href="https://github.com/profspirit-god/finx"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="sm" rightIcon={<ExternalLink size={12} />}>
                Open GitHub
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}