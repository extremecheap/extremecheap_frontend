import { X } from 'lucide-react'
import type { Facet } from '@/types/api'
import type { ProductFilters } from '@/hooks/useProductFilters'
import { formatMoney } from '@/lib/format'

interface Chip {
  id: string
  label: string
  remove: () => void
}

export function ActiveFilters({ filters, facets, hideBrand = false }: { filters: ProductFilters; facets: Facet[]; hideBrand?: boolean }) {
  const { selected, actions, activeCount } = filters
  if (activeCount === 0) return null

  const brandLabel = (slug: string) =>
    facets.find((f) => f.key === 'brand')?.options.find((o) => o.value === slug)?.label ?? slug

  const chips: Chip[] = []

  if (!hideBrand) {
    for (const slug of selected.brands) {
      chips.push({ id: `brand-${slug}`, label: brandLabel(slug), remove: () => actions.toggleBrand(slug) })
    }
  }
  if (selected.maxPrice) {
    chips.push({
      id: 'max',
      label: `Up to ${formatMoney({ amount: selected.maxPrice * 100, currency: 'USD' })}`,
      remove: () => actions.setMaxPrice(undefined),
    })
  }
  if (selected.onSale) chips.push({ id: 'sale', label: 'On sale', remove: () => actions.setOnSale(false) })
  if (selected.inStock) chips.push({ id: 'stock', label: 'In stock', remove: () => actions.setInStock(false) })
  if (selected.rating) {
    chips.push({ id: 'rating', label: `${selected.rating.toFixed(1)}★ & up`, remove: () => actions.setRating(undefined) })
  }
  for (const [key, values] of Object.entries(selected.attrs)) {
    for (const value of values) {
      chips.push({
        id: `${key}-${value}`,
        label: key === 'ram' ? `${value} RAM` : value,
        remove: () => actions.toggleAttr(key, value),
      })
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="text-label-md text-muted">Active filters:</span>
      <ul aria-label="Active filters" className="contents">
        {chips.map((chip) => (
          <li key={chip.id}>
            <button
              type="button"
              onClick={chip.remove}
              aria-label={`Remove filter: ${chip.label}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-label-md transition duration-160 ease-standard hover:border-primary active:scale-95"
            >
              {chip.label}
              <X aria-hidden className="size-3.5" />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={actions.clearAll} className="text-label-md text-primary">
        Clear all
      </button>
    </div>
  )
}