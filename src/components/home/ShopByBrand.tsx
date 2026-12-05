import { useId, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { catalogQueries } from '@/api/queries'
import { BrandLogo } from '@/components/catalog/BrandLogo'
import { PillTabs, tabDomId, type PillTab } from '@/components/ui/PillTabs'
import { Skeleton } from '@/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/components/ui/states'
import type { CategorySlug } from '@/lib/routes'
import type { Brand } from '@/types/api'

type TabId = 'all' | CategorySlug

const TABS: PillTab<TabId>[] = [
  { id: 'all', label: 'All' },
  { id: 'phones', label: 'Phones' },
  { id: 'laptops', label: 'Laptops' },
  { id: 'consoles', label: 'Consoles' },
]

const LIMIT = 12
const GRID = 'grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 md:grid-cols-6'

export function ShopByBrand() {
  const panelId = useId()
  const [tab, setTab] = useState<TabId>('all')
  const [expanded, setExpanded] = useState(false)

  const category = tab === 'all' ? undefined : tab
  const { data, isPending, isError, error, refetch } = useQuery(catalogQueries.brands(category))
  const visible = data ? (expanded ? data : data.slice(0, LIMIT)) : []

  return (
    <section aria-labelledby="brands-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="brands-heading" className="text-headline-lg">
          Shop by brand
        </h2>
        <PillTabs
          tabs={TABS}
          value={tab}
          onChange={(id) => {
            setTab(id)
            setExpanded(false)
          }}
          panelId={panelId}
          label="Brands by category"
        />
      </div>

      <div role="tabpanel" id={panelId} aria-labelledby={tabDomId(panelId, tab)} className="mt-6">
        {isPending && (
          <ul aria-busy="true" aria-label="Loading brands" className={GRID}>
            {Array.from({ length: LIMIT }, (_, i) => (
              <li key={i}>
                <Skeleton className="h-36 rounded-xl" />
              </li>
            ))}
          </ul>
        )}

        {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}

        {data && data.length === 0 && (
          <EmptyState title="No brands yet" message="We are adding brands soon. Check back shortly." />
        )}

        {visible.length > 0 && (
          <ul className={GRID}>
            {visible.map((brand) => (
              <li key={brand.slug}>
                <BrandTile brand={brand} to={category ? `/${category}/${brand.slug}` : `/brands/${brand.slug}`} />
              </li>
            ))}
          </ul>
        )}

        {data && data.length > LIMIT && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="rounded-md border border-line bg-card px-6 py-3 text-label-lg transition duration-160 ease-standard hover:-translate-y-0.5 hover:border-primary active:scale-95"
            >
              {expanded ? 'Show fewer brands' : `Show all ${data.length} brands`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function BrandTile({ brand, to }: { brand: Brand; to: string }) {
  return (
    <Link
      to={to}
      className="flex h-full flex-col items-center gap-2 rounded-xl border border-line bg-card px-3 py-5 text-center shadow-card transition duration-160 ease-standard hover:-translate-y-0.5 hover:border-primary hover:shadow-lift active:translate-y-0"
    >
      <BrandLogo brand={brand} />
      <span className="text-title-md">{brand.name}</span>
      <span className="text-body-sm text-muted tabular-nums">{brand.product_count} models</span>
    </Link>
  )
}