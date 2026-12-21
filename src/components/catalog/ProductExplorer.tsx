import { useState } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { catalogQueries } from '@/api/queries'
import { useProductFilters } from '@/hooks/useProductFilters'
import type { CategorySlug } from '@/lib/routes'
import { EmptyState, ErrorState } from '@/components/ui/states'
import { ProductGrid, ProductGridSkeleton } from './ProductGrid'
import { FilterSidebar, FilterSkeleton } from './filters/FilterPanel'
import { ActiveFilters } from './filters/ActiveFilters'
import { ProductToolbar } from './filters/ProductToolbar'
import { MobileFilterSheet } from './filters/MobileFilterSheet'

interface Props {
  category?: CategorySlug
  /** On a brand page the brand is fixed, so the Brand filter is hidden. */
  fixedBrand?: string
  title: string
  noun: string
  description?: string
}

export function ProductExplorer({
  category,
  fixedBrand,
  title,
  noun,
  description = 'Browse every device, then narrow it down with filters.',
}: Props) {
  const filters = useProductFilters({ category, fixedBrand })
  const [sheetOpen, setSheetOpen] = useState(false)
  const hideBrand = Boolean(fixedBrand)

  const { data, isPending, isError, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage, isPlaceholderData } =
    useInfiniteQuery(catalogQueries.productsInfinite(filters.query))

  const first = data?.pages[0]
  const items = data?.pages.flatMap((page) => page.items) ?? []
  const total = first?.total ?? 0
  const facets = first?.facets ?? []
  const priceRange = first?.price_range ?? null

  return (
    <section id="all-products" aria-labelledby="all-products-heading" className="mt-16 scroll-mt-28">
      <h2 id="all-products-heading" className="text-headline-lg">
        {title}
      </h2>
      <p className="mt-2 text-body-lg text-muted">{description}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside
          aria-label="Filters"
                    className="scrollbar-styled hidden lg:sticky lg:top-28 lg:block lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto"
        >
          {first ? (
            <FilterSidebar facets={facets} priceRange={priceRange} filters={filters} hideBrand={hideBrand} />
          ) : (
            <FilterSkeleton />
          )}
        </aside>

        <div className="min-w-0">
          <ProductToolbar
            shown={items.length}
            total={total}
            noun={noun}
            filters={filters}
            onOpenFilters={() => setSheetOpen(true)}
          />
          <ActiveFilters filters={filters} facets={facets} hideBrand={hideBrand} />

          <div
            aria-busy={isPlaceholderData}
            className={`mt-4 transition-opacity duration-160 ease-standard ${isPlaceholderData ? 'opacity-60' : ''}`}
          >
            {isPending && <ProductGridSkeleton count={6} cols="three" />}

            {isError && !data && <ErrorState message={error.message} onRetry={() => refetch()} />}

            {data && items.length === 0 && (
              <EmptyState
                title="No matches"
                message="Nothing fits those filters. Try removing one or two."
                actionLabel={filters.activeCount > 0 ? 'Clear all filters' : undefined}
                onAction={filters.activeCount > 0 ? filters.actions.clearAll : undefined}
              />
            )}

            {items.length > 0 && (
              <ProductGrid products={items} cols="three" layout={filters.view === 'list' ? 'row' : 'grid'} />
            )}
          </div>

          {hasNextPage && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="rounded-md border border-line bg-card px-8 py-3 text-label-lg transition duration-160 ease-standard hover:-translate-y-0.5 hover:border-primary active:scale-95 disabled:opacity-60"
              >
                {isFetchingNextPage ? 'Loading…' : `Load more (${total - items.length} left)`}
              </button>
            </div>
          )}
        </div>
      </div>

      <MobileFilterSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        resultCount={total}
        facets={facets}
        priceRange={priceRange}
        filters={filters}
        hideBrand={hideBrand}
      />
    </section>
  )
}