import { ChevronDown, LayoutGrid, List, SlidersHorizontal } from 'lucide-react'
import type { ProductSort } from '@/types/api'
import type { ProductFilters } from '@/hooks/useProductFilters'
import { SORT_OPTIONS } from '@/lib/productSort'

interface Props {
  shown: number
  total: number
  noun: string
  filters: ProductFilters
  onOpenFilters: () => void
}

export function ProductToolbar({ shown, total, noun, filters, onOpenFilters }: Props) {
  const { sort, view, activeCount, actions } = filters

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 shadow-card">
      <p role="status" className="mr-auto text-body-md text-muted">
        Showing <strong className="text-fg tabular-nums">{shown}</strong> of{' '}
        <strong className="text-fg tabular-nums">{total}</strong> {noun}
      </p>

      <button
        type="button"
        onClick={onOpenFilters}
        className="inline-flex h-10 items-center gap-2 rounded-md border border-line px-3 text-label-lg transition duration-160 ease-standard hover:border-primary active:scale-95 lg:hidden"
      >
        <SlidersHorizontal aria-hidden className="size-4" />
        Filters
        {activeCount > 0 && (
          <span className="grid size-5 place-items-center rounded-full bg-violet-container text-label-sm text-white">
            {activeCount}
          </span>
        )}
      </button>

      <label className="flex items-center gap-2 text-label-md text-muted">
        Sort:
        <span className="relative">
          <select
            value={sort}
            onChange={(e) => actions.setSort(e.target.value as ProductSort)}
            className="h-10 cursor-pointer appearance-none rounded-md border border-line bg-card pr-9 pl-3 text-label-lg text-fg"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-subtle" />
        </span>
      </label>

      <div role="group" aria-label="Layout" className="flex rounded-md border border-line p-0.5">
        {(
          [
            { value: 'grid', label: 'Grid view', Icon: LayoutGrid },
            { value: 'list', label: 'List view', Icon: List },
          ] as const
        ).map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            aria-label={label}
            aria-pressed={view === value}
            onClick={() => actions.setView(value)}
            className={`grid size-9 place-items-center rounded-sm transition duration-160 ease-standard ${
              view === value ? 'bg-surface-3 text-fg' : 'text-subtle hover:text-fg'
            }`}
          >
            <Icon aria-hidden className="size-4" />
          </button>
        ))}
      </div>
    </div>
  )
}
