import { Link } from 'react-router-dom';
import { Plus, Wallet as WalletIcon } from 'lucide-react';
import { Button, EmptyState, ErrorState, Skeleton } from '@/ui';
import { useWallets } from '../hooks/useWallets';
import { useInfiniteRender } from '@/lib/hooks/useInfiniteRender';
import { ContextualNudge } from '@/features/tutorial';
import WalletCard from './WalletCard';

export default function WalletList() {
  const { wallets, loadState, error, refresh } = useWallets();
  const active = wallets.filter((w) => !w.archived);
  const { visible, hasMore, sentinelRef } = useInfiniteRender(active, 12);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold">Wallets</h1>
          <div className="flex items-center gap-1.5 text-sm text-dim mt-1">
            <span className="font-medium text-white">{active.length}</span>
            <WalletIcon size={14} strokeWidth={1.75} />
          </div>
        </div>
        <Link to="/wallets/new">
          <Button leftIcon={<Plus size={16} strokeWidth={2} />}>Add wallet</Button>
        </Link>
      </div>

      <ContextualNudge
        id="wallets-first-visit"
        message="Wallets hold the money you want to track. Start with the ones you use most — cash, a bank, or a digital wallet."
      />

      {loadState === 'loading' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="glass p-4 space-y-3">
              <Skeleton width={40} height={40} rounded="lg" />
              <Skeleton width="70%" height={14} />
              <Skeleton width="40%" height={20} />
            </div>
          ))}
        </div>
      )}

      {loadState === 'error' && (
        <ErrorState
          title="Couldn't load wallets"
          description={error ?? 'Please try again.'}
          onRetry={refresh}
          helpHref="/help#errors-data"
        />
      )}

      {loadState === 'ready' && active.length === 0 && (
        <EmptyState
          icon={<WalletIcon size={22} strokeWidth={1.75} />}
          title="No wallets yet"
          description="Wallets hold the money you want to track — cash, bank accounts, e-wallets, investments."
          action={
            <Link to="/wallets/new">
              <Button leftIcon={<Plus size={16} strokeWidth={2} />}>Create your first wallet</Button>
            </Link>
          }
        />
      )}

      {loadState === 'ready' && active.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visible.map((w) => (
              <WalletCard key={w.id} wallet={w} />
            ))}
          </div>
          {hasMore && (
            <div ref={sentinelRef} className="flex justify-center py-4">
              <div className="text-xs text-mute">Loading more…</div>
            </div>
          )}
        </>
      )}
    </div>
  );
}