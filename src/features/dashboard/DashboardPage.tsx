import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Wallet, SlidersHorizontal, X } from 'lucide-react';
import { Button, EmptyState, ErrorState, Skeleton, Tabs } from '@/ui';
import { useDashboardStats } from './hooks/useDashboardStats';
import { useWallets } from '@/features/wallets/hooks/useWallets';
import { DashboardNoticeBanner } from '@/features/notices';
import { DashboardChecklist, ExpertWelcomeDialog } from '@/features/tutorial';
import SummaryCards from './components/SummaryCards';
import RateCards from './components/RateCards';
import NetWorthChart from './components/NetWorthChart';
import CashflowChart from './components/CashflowChart';
import InvestmentDonut from './components/InvestmentDonut';
import RecentActivity from './components/RecentActivity';
import type { TimeRange } from './lib/stats';

type RateMode = 'month' | 'day' | 'year';

const RANGE_OPTIONS: { id: TimeRange; label: string }[] = [
  { id: 'month', label: 'This month' },
  { id: '3months', label: 'Last 3 months' },
  { id: '6months', label: 'Last 6 months' },
  { id: 'year', label: 'This year' },
];

const RATE_OPTIONS: { id: RateMode; label: string }[] = [
  { id: 'month', label: 'Monthly' },
  { id: 'day', label: 'Daily' },
  { id: 'year', label: 'Yearly' },
];

export default function DashboardPage() {
  const [range, setRange] = useState<TimeRange>('month');
  const [rateMode, setRateMode] = useState<RateMode>('month');
  const [showControls, setShowControls] = useState(false);
  const { stats, loading, error } = useDashboardStats(range);
  const { wallets } = useWallets();

  const currency = useMemo(
    () => wallets.find((w) => !w.archived)?.currency ?? 'USD',
    [wallets],
  );

  if (error) {
    return (
      <div className="p-4">
        <ErrorState
          title="Dashboard unavailable"
          description={error}
          onRetry={() => window.location.reload()}
          helpHref="/help#errors-data"
        />
      </div>
    );
  }

  const rangeLabel = RANGE_OPTIONS.find((o) => o.id === range)?.label ?? 'This month';

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-dim mt-1">Snapshot of your money.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-mute hidden sm:inline">{rangeLabel}</span>
          <Button
            variant={showControls ? 'secondary' : 'ghost'}
            size="sm"
            leftIcon={showControls ? <X size={14} /> : <SlidersHorizontal size={14} />}
            onClick={() => setShowControls((v) => !v)}
          >
            {showControls ? 'Close' : 'Controls'}
          </Button>
        </div>
      </div>

      {showControls && (
        <div className="glass-strong p-4 animate-slide-up space-y-4">
          <div>
            <p className="text-xs font-medium text-mute uppercase tracking-wide mb-2">Time range</p>
            <Tabs
              tabs={RANGE_OPTIONS.map((o) => ({ id: o.id, label: o.label }))}
              active={range}
              onChange={(id) => setRange(id as TimeRange)}
            />
          </div>
          <div>
            <p className="text-xs font-medium text-mute uppercase tracking-wide mb-2">Rate granularity</p>
            <Tabs
              tabs={RATE_OPTIONS.map((o) => ({ id: o.id, label: o.label }))}
              active={rateMode}
              onChange={(id) => setRateMode(id as RateMode)}
            />
          </div>
        </div>
      )}

      <DashboardNoticeBanner />
      <DashboardChecklist />
      <ExpertWelcomeDialog />

      {loading && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass p-4 space-y-2">
                <Skeleton width="40%" height={12} />
                <Skeleton width="70%" height={24} />
                <Skeleton width="30%" height={10} />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Skeleton width="100%" height={240} rounded="lg" />
            <Skeleton width="100%" height={240} rounded="lg" />
          </div>
        </>
      )}

      {!loading && stats && stats.walletsCount === 0 && (
        <EmptyState
          icon={<Wallet size={22} strokeWidth={1.75} />}
          title="No wallets yet"
          description="Create your first wallet to start tracking money."
          action={
            <Link to="/wallets/new">
              <Button leftIcon={<Plus size={16} strokeWidth={2} />}>Create wallet</Button>
            </Link>
          }
        />
      )}

      {!loading && stats && stats.walletsCount > 0 && (
        <>
          <SummaryCards stats={stats} currency={currency} />
          <RateCards
            rates={stats.rates}
            currency={currency}
            mode={rateMode}
            onModeChange={setRateMode}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <NetWorthChart data={stats.netWorth} currency={currency} />
            <CashflowChart data={stats.cashflow} currency={currency} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <RecentActivity />
            <InvestmentDonut wallets={wallets} currency={currency} />
          </div>
        </>
      )}
    </div>
  );
}