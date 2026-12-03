import { useId, useState, type ReactNode } from 'react'
import type { Facet } from '@/types/api'
import type { ProductFilters } from '@/hooks/useProductFilters'
import { Skeleton } from '@/components/ui/Skeleton'
import { PriceSlider } from './PriceSlider'

interface PanelProps {
  facets: Facet[]
  priceRange: { min: number; max: number } | null
  filters: ProductFilters
  hideBrand?: boolean
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={title} className="border-t border-line pt-5 first:border-t-0 first:pt-0">
      <h4 className="mb-3 text-title-md">{title}</h4>
      {children}
    </div>
  )
}

function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between py-1.5 text-body-md">
      {label}
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 accent-electric-violet"
      />
    </label>
  )
}

const RATINGS: { value: number | undefined; label: string }[] = [
  { value: undefined, label: 'Any rating' },
  { value: 4.5, label: '4.5★ & up' },
  { value: 4, label: '4.0★ & up' },
]

const BRANDS_SHOWN = 6

export function FilterPanel({ facets, priceRange, filters, hideBrand = false }: PanelProps) {
  const { selected, actions } = filters
  const [showAllBrands, setShowAllBrands] = useState(false)
  const ratingName = useId() // radio groups need unique names (the desktop and mobile panels can both exist)

  const brandFacet = hideBrand ? undefined : facets.find((f) => f.key === 'brand')
  const attrFacets = facets.filter((f) => f.key !== 'brand')

  return (
    <div className="space-y-5">
      {priceRange && priceRange.max > priceRange.min && (
        <Group title="Max price">
          <PriceSlider
            key={`${selected.maxPrice ?? 'any'}-${priceRange.min}-${priceRange.max}`}
            range={priceRange}
            value={selected.maxPrice}
            onCommit={actions.setMaxPrice}
          />
        </Group>
      )}

      {brandFacet && brandFacet.options.length > 0 && (
        <Group title="Brand">
          <div>
            {brandFacet.options
              .filter((o, i) => showAllBrands || i < BRANDS_SHOWN || selected.brands.includes(o.value))
              .map((o) => (
                <label key={o.value} className="flex cursor-pointer items-center gap-3 py-1.5 text-body-md">
                  <input
                    type="checkbox"
                    checked={selected.brands.includes(o.value)}
                    onChange={() => actions.toggleBrand(o.value)}
                    className="size-4 shrink-0 accent-electric-violet"
                  />
                  <span className="flex-1">{o.label}</span>
                  <span className="text-body-sm text-muted tabular-nums">{o.count}</span>
                </label>
              ))}
          </div>
          {brandFacet.options.length > BRANDS_SHOWN && (
            <button
              type="button"
              onClick={() => setShowAllBrands((v) => !v)}
              className="mt-2 text-label-md text-primary"
            >
              {showAllBrands ? 'Show fewer' : `Show all ${brandFacet.options.length}`}
            </button>
          )}
        </Group>
      )}

      <Group title="Availability">
        <ToggleRow label="On sale only" checked={selected.onSale} onChange={actions.setOnSale} />
        <ToggleRow label="In stock" checked={selected.inStock} onChange={actions.setInStock} />
      </Group>

      <Group title="Rating">
        {RATINGS.map((r) => (
          <label key={r.label} className="flex cursor-pointer items-center gap-3 py-1.5 text-body-md">
            <input
              type="radio"
              name={ratingName}
              checked={selected.rating === r.value}
              onChange={() => actions.setRating(r.value)}
              className="size-4 accent-electric-violet"
            />
            {r.label}
          </label>
        ))}
      </Group>

      {attrFacets
        .filter((f) => f.options.length > 0)
        .map((facet) => (
          <Group key={facet.key} title={facet.label}>
            {facet.key === 'colour' ? (
              <div className="flex flex-wrap gap-3 p-1">
                {facet.options.map((o) => {
                  const on = selected.attrs[facet.key]?.includes(o.value) ?? false
                  return (
                    <button
                      key={o.value}
                      type="button"
                      aria-label={o.label}
                      aria-pressed={on}
                      title={`${o.label} (${o.count})`}
                      onClick={() => actions.toggleAttr(facet.key, o.value)}
                      style={{ backgroundColor: o.swatch }}
                      className={[
                        'size-8 rounded-full border border-line transition duration-160 ease-standard active:scale-90',
                        on ? 'ring-2 ring-primary ring-offset-2 ring-offset-card' : 'hover:scale-110',
                      ].join(' ')}
                    />
                  )
                })}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {facet.options.map((o) => {
                  const on = selected.attrs[facet.key]?.includes(o.value) ?? false
                  return (
                    <button
                      key={o.value}
                      type="button"
                      aria-pressed={on}
                      title={`${o.count} available`}
                      onClick={() => actions.toggleAttr(facet.key, o.value)}
                      className={[
                        'rounded-full border px-3.5 py-1.5 text-label-md tabular-nums transition duration-160 ease-standard active:scale-95',
                        on ? 'border-primary bg-primary/10 text-primary' : 'border-line bg-card hover:border-primary',
                      ].join(' ')}
                    >
                      {o.label}
                    </button>
                  )
                })}
              </div>
            )}
          </Group>
        ))}
    </div>
  )
}

/** Desktop wrapper: the card with its header and Clear all. */
export function FilterSidebar(props: PanelProps) {
  const { activeCount, actions } = props.filters
  return (
    <div className="rounded-xl border border-line bg-card p-5 shadow-card">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-title-lg">Filters</h3>
        {activeCount > 0 && (
          <button type="button" onClick={actions.clearAll} className="text-label-md text-primary">
            Clear all
          </button>
        )}
      </div>
      <FilterPanel {...props} />
    </div>
  )
}

export function FilterSkeleton() {
  return (
    <div aria-hidden className="space-y-6 rounded-xl border border-line bg-card p-5 shadow-card">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      ))}
    </div>
  )
}