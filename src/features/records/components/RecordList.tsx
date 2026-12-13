import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Receipt, Filter, X } from 'lucide-react';
import { Button, EmptyState, ErrorState, Skeleton } from '@/ui';
import { useRecords } from '../hooks/useRecords';
import { useWallets } from '@/features/wallets/hooks/useWallets';
import { ContextualNudge } from '@/features/tutorial';
import { useInfiniteRender } from '@/lib/hooks/useInfiniteRender';
import RecordRow from './RecordRow';
import RecordFilters, { type FilterState } from './RecordFilters';

const INITIAL: FilterState = { class: 'all', walletId: 'all', from: '', to: '', search: '' };

export default function RecordList() {
  const { records, loadState, error, refresh } = useRecords();
  const { wallets } = useWallets();
  const [filters, setFilters] = useState<FilterState>(INITIAL);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const fromTs = filters.from ? new Date(filters.from).getTime() : null;
    const toTs = filters.to ? new Date(filters.to).getTime() + 86_400_000 - 1 : null;
    return records.filter((r) => {
      if (filters.class !== 'all' && r.class !== filters.class) return false;
      if (filters.walletId !== 'all' && r.walletId !== filters.walletId) return false;
      if (fromTs !== null && r.occurredAt < fromTs) return false;
      if (toTs !== null && r.occurredAt > toTs) return false;
      if (q) {
        const hay = `${r.counterparty} ${r.note} ${r.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [records, filters]);

  const { visible, hasMore, sentinelRef } = useInfiniteRender(filtered, 20);

  const hasActiveFilters =
    filters.class !== 'all' || filters.walletId !== 'all' || !!filters.from || !!filters.to || !!filters.search;

  const clearFilters = () => setFilters(INITIAL);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold">Records</h1>
          <div className="flex items-center gap-1.5 text-sm text-dim mt-1">
            <span className="font-medium text-white">{filtered.length}</span>
            <Receipt size={14} strokeWidth={1.75} />
            {hasActiveFilters && <span className="text-[var(--sys-orange)]">·</span>}
            {hasActiveFilters && <span className="text-[var(--sys-orange)] text-xs">filtered</span>}
          </div>
        </div>
        <div className="flex gap-1 shrink-0">
          <Button
            variant={showFilters || hasActiveFilters ? 'secondary' : 'ghost'}
            size="sm"
            leftIcon={<Filter size={14} />}
            onClick={() => setShowFilters((v) => !v)}
          >
            Filter
            {hasActiveFilters && <span className="ml-1.5 inline-block w-2 h-2 rounded-full bg-gold-400" />}
          </Button>
          <Link to="/records/new">
            <Button size="sm" leftIcon={<Plus size={14} strokeWidth={2} />}>
              New
            </Button>
          </Link>
        </div>
      </div>

      <ContextualNudge
        id="records-first-visit"
        message="Records track money in and out. Use income for money received, expenses for money spent."
      />

      {showFilters && (
        <div className="animate-slide-up">
          <RecordFilters filters={filters} wallets={wallets} onChange={setFilters} />
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 text-xs text-gold-400 hover:text-gold-300 inline-flex items-center gap-1"
            >
              <X size={12} /> Clear filters
            </button>
          )}
        </div>
      )}

      {loadState === 'loading' && (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass p-3 flex items-center gap-3">
              <Skeleton width={40} height={40} rounded="lg" />
              <div className="flex-1 space-y-2">
                <Skeleton width="50%" height={14} />
                <Skeleton width="30%" height={12} />
              </div>
              <Skeleton width={80} height={20} />
            </div>
          ))}
        </div>
      )}

      {loadState === 'error' && (
        <ErrorState
          title="Couldn't load records"
          description={error ?? 'Please try again.'}
          onRetry={refresh}
          helpHref="/help#errors-data"
        />
      )}

      {loadState === 'ready' && records.length === 0 && (
        <EmptyState
          icon={<Receipt size={22} strokeWidth={1.75} />}
          title="No records yet"
          description="Record money movements — income, expenses, transfers, and adjustments."
          action={
            <Link to="/records/new">
              <Button leftIcon={<Plus size={16} strokeWidth={2} />}>Create your first record</Button>
            </Link>
          }
        />
      )}

      {loadState === 'ready' && records.length > 0 && filtered.length === 0 && (
        <EmptyState
          title="No records match these filters"
          description="Try clearing a filter or widening the date range."
          action={<Button variant="secondary" onClick={clearFilters}>Clear filters</Button>}
        />
      )}

      {loadState === 'ready' && filtered.length > 0 && (
        <>
          <div className="space-y-2">
            {visible.map((r) => (
              <RecordRow key={r.id} record={r} />
            ))}
          </div>
          {hasMore && (
            <div ref={sentinelRef} className="flex justify-center py-4">
              <div className="text-xs text-mute">Loading more…</div>
            </div>
          )}
          {!hasMore && filtered.length > 20 && (
            <div className="text-center py-4 text-xs text-mute">
              That's all {filtered.length} records.
            </div>
          )}
        </>
      )}
    </div>
  );
}