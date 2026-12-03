import { useQuery } from '@tanstack/react-query'
import { Link, useParams, useSearchParams } from 'react-router'
import { isNotFound } from '@/api/client'
import { catalogQueries } from '@/api/queries'
import { BrandHeader, BrandHeaderSkeleton } from '@/components/catalog/BrandHeader'
import { ProductExplorer } from '@/components/catalog/ProductExplorer'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ErrorState } from '@/components/ui/states'
import { CATEGORY_LABELS, type CategorySlug } from '@/lib/routes'
import type { BrandDetail } from '@/types/api'
import { Component as NotFoundPage } from './NotFoundPage'

export function Component() {
  const { brandSlug } = useParams()
  if (!brandSlug) return <NotFoundPage />
  return <BrandOverview brandSlug={brandSlug} />
}

function BrandOverview({ brandSlug }: { brandSlug: string }) {
  const [sp] = useSearchParams()
  const brand = useQuery(catalogQueries.brand(brandSlug))

  if (brand.isError && isNotFound(brand.error)) return <NotFoundPage />

  // The active tab comes from ?category=, and only counts if the brand really sells there.
  const active: CategorySlug | undefined = brand.data?.categories.find((c) => c.slug === sp.get('category'))?.slug
  const count = active
    ? (brand.data?.categories.find((c) => c.slug === active)?.product_count ?? 0)
    : (brand.data?.product_count ?? 0)
  const noun = active ? CATEGORY_LABELS[active].toLowerCase() : 'products'

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Brands', to: '/brands' },
          { label: brand.data?.name ?? '…' },
        ]}
      />

      {brand.isPending && <BrandHeaderSkeleton />}
      {brand.isError && (
        <div className="mt-8">
          <ErrorState message={brand.error.message} onRetry={() => brand.refetch()} />
        </div>
      )}

      {brand.data && (
        <>
          <BrandHeader brand={brand.data} count={count} />
          <BrandTabs brand={brand.data} active={active} />
          <ProductExplorer
            category={active}
            fixedBrand={brandSlug}
            title={`${brand.data.name} ${noun}`}
            noun={noun}
            description={`Everything ${brand.data.name} in one place, with free delivery in 2 to 5 business days.`}
          />
        </>
      )}
    </div>
  )
}

function BrandTabs({ brand, active }: { brand: BrandDetail; active: CategorySlug | undefined }) {
  // A brand that sells in one category has nothing to switch between.
  if (brand.categories.length < 2) return null

  const tabs = [
    { key: undefined, label: 'All', count: brand.product_count, search: '' },
    ...brand.categories.map((c) => ({
      key: c.slug,
      label: c.name,
      count: c.product_count,
      search: `?category=${c.slug}`,
    })),
  ]

  return (
    <nav aria-label={`${brand.name} categories`} className="mt-4">
      <ul className="inline-flex rounded-full border border-line bg-card p-1">
        {tabs.map((tab) => {
          const on = tab.key === active
          return (
            <li key={tab.label}>
              {/* Links to a new search string, so the filters reset when you switch category. */}
              <Link
                to={{ search: tab.search }}
                preventScrollReset
                aria-current={on ? 'page' : undefined}
                className={[
                  'block rounded-full px-4 py-2 text-label-lg transition duration-160 ease-standard',
                  on ? 'bg-violet-container text-white' : 'text-muted hover:text-fg',
                ].join(' ')}
              >
                {tab.label} <span className="tabular-nums opacity-70">({tab.count})</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}