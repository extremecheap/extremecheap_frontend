import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { Facet } from '@/types/api'
import type { ProductFilters } from '@/hooks/useProductFilters'
import { FilterPanel } from './FilterPanel'

interface Props {
  open: boolean
  onClose: () => void
    hideBrand?: boolean
  resultCount: number
  facets: Facet[]
  priceRange: { min: number; max: number } | null
  filters: ProductFilters
}

export function MobileFilterSheet({ open, onClose, resultCount, facets, priceRange, filters, hideBrand = false }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label="Filters"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose() // click on the dark backdrop
      }}
      className="m-0 mt-auto max-h-[88dvh] w-full max-w-none overflow-hidden rounded-t-xl border-0 bg-card p-0 text-fg backdrop:bg-black/50 open:animate-sheet-up lg:hidden"
    >
      {open && (
        <div className="flex max-h-[88dvh] flex-col">
          <header className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="text-title-lg">Filters</h2>
            <button type="button" onClick={onClose} aria-label="Close filters" className="grid size-9 place-items-center rounded-full hover:bg-surface-2">
              <X aria-hidden className="size-5" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
                        <FilterPanel facets={facets} priceRange={priceRange} filters={filters} hideBrand={hideBrand} />
          </div>

          <footer className="flex gap-3 border-t border-line p-4">
            <button
              type="button"
              onClick={filters.actions.clearAll}
              disabled={filters.activeCount === 0}
              className="rounded-md border border-line px-4 py-3 text-label-lg disabled:opacity-40"
            >
              Clear all
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-md bg-violet-container px-4 py-3 text-label-lg text-white transition duration-160 ease-standard active:scale-95"
            >
              Show {resultCount} {resultCount === 1 ? 'result' : 'results'}
            </button>
          </footer>
        </div>
      )}
    </dialog>
  )
}