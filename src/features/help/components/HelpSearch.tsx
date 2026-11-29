import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/ui';
import type { HelpCategory, HelpSection } from '../types';

type Props = {
  categories: HelpCategory[];
  onSelect: (catId: string, sectionId: string) => void;
};

type Result = {
  category: HelpCategory;
  section: HelpSection;
  score: number;
};

export default function HelpSearch({ categories, onSelect }: Props) {
  const [query, setQuery] = useState('');

  const results: Result[] = [];
  const q = query.trim().toLowerCase();
  if (q.length >= 2) {
    for (const cat of categories) {
      for (const section of cat.sections) {
        let score = 0;
        if (section.title.toLowerCase().includes(q)) score += 10;
        if (section.tags.some((t) => t.toLowerCase().includes(q))) score += 5;
        if (section.content.toLowerCase().includes(q)) score += 2;
        if (score > 0) results.push({ category: cat, section, score });
      }
    }
    results.sort((a, b) => b.score - a.score);
  }

  return (
    <div className="relative">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-dim pointer-events-none" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the help guide…"
          className="pl-9"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded text-dim hover:text-white"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {q.length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-1 glass-strong max-h-80 overflow-y-auto z-20">
          {results.length === 0 ? (
            <p className="p-3 text-sm text-mute">No results for "{query}"</p>
          ) : (
            results.slice(0, 8).map((r) => (
              <button
                key={`${r.category.id}-${r.section.id}`}
                type="button"
                onClick={() => {
                  onSelect(r.category.id, r.section.id);
                  setQuery('');
                }}
                className="w-full text-left p-3 hover:bg-white/5 border-b border-[var(--line)] last:border-0 transition-colors"
              >
                <p className="text-[10px] text-mute uppercase tracking-wide">{r.category.title}</p>
                <p className="text-sm font-medium mt-0.5">{r.section.title}</p>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}