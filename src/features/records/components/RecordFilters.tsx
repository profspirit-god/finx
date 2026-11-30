import type { CashflowClass } from '@/types/record';
import { RECORD_CLASS_LABELS } from '@/types/record';
import { Input, Select } from '@/ui';
import type { Wallet } from '@/types/wallet';
import { useUIDensity } from '@/features/settings/components/AppearanceSection';

export type FilterState = {
  class: CashflowClass | 'all';
  walletId: string | 'all';
  from: string;
  to: string;
  search: string;
};

const CLASS_OPTIONS: { value: CashflowClass | 'all'; label: string }[] = [
  { value: 'all', label: 'All classes' },
  { value: 'income', label: RECORD_CLASS_LABELS.income },
  { value: 'expense', label: RECORD_CLASS_LABELS.expense },
  { value: 'transfer', label: RECORD_CLASS_LABELS.transfer },
  { value: 'adjustment', label: RECORD_CLASS_LABELS.adjustment },
];

export default function RecordFilters({
  filters,
  wallets,
  onChange,
}: {
  filters: FilterState;
  wallets: Wallet[];
  onChange: (next: FilterState) => void;
}) {
  const density = useUIDensity();
  const showLabels = density !== 'minimal';

  const walletOptions = [
    { value: 'all', label: 'All wallets' },
    ...wallets.filter((w) => !w.archived).map((w) => ({ value: w.id, label: w.name })),
  ];

  return (
    <div className="glass p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
      <Input
        label={showLabels ? 'Search' : undefined}
        placeholder="Counterparty or note"
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
      />
      <Select
        label={showLabels ? 'Class' : undefined}
        value={filters.class}
        onChange={(e) => onChange({ ...filters, class: e.target.value as CashflowClass | 'all' })}
        options={CLASS_OPTIONS}
      />
      <Select
        label={showLabels ? 'Wallet' : undefined}
        value={filters.walletId}
        onChange={(e) => onChange({ ...filters, walletId: e.target.value })}
        options={walletOptions}
      />
      <Input
        label={showLabels ? 'From' : undefined}
        type="date"
        value={filters.from}
        onChange={(e) => onChange({ ...filters, from: e.target.value })}
      />
      <Input
        label={showLabels ? 'To' : undefined}
        type="date"
        value={filters.to}
        onChange={(e) => onChange({ ...filters, to: e.target.value })}
      />
    </div>
  );
}