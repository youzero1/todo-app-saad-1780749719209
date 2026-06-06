import { FilterType } from '@/types';
import clsx from 'clsx';

type TodoFooterProps = {
  activeCount: number;
  completedCount: number;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFooter({
  activeCount,
  completedCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: TodoFooterProps) {
  return (
    <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 bg-gray-50/50">
      <span className="text-xs text-gray-400">
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </span>

      <div className="flex items-center gap-1">
        {FILTERS.map(f => (
          <button
            key={f.value}
            type="button"
            onClick={() => onFilterChange(f.value)}
            className={clsx(
              'px-3 py-1 rounded-lg text-xs font-medium transition-all',
              filter === f.value
                ? 'bg-brand text-white shadow-sm'
                : 'text-gray-400 hover:text-brand'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className={clsx(
          'text-xs transition-all',
          completedCount > 0
            ? 'text-gray-400 hover:text-red-400'
            : 'text-gray-200 cursor-not-allowed'
        )}
      >
        Clear completed
      </button>
    </div>
  );
}
