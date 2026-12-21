import { useId, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { catalogQueries } from '@/api/queries'
import { ProductGrid, ProductGridSkeleton } from '@/components/catalog/ProductGrid'
import { PillTabs, tabDomId, type PillTab } from '@/components/ui/PillTabs'
import { ErrorState } from '@/components/ui/states'
import type { CategorySlug } from '@/lib/routes'
import type { ProductCard } from '@/types/api'

type TabId = 'all' | CategorySlug

const TABS: PillTab<TabId>[] = [
  { id: 'all', label: 'All' },
  { id: 'phones', label: 'Phones' },
  { id: 'laptops', label: 'Laptops' },
  { id: 'consoles', label: 'Consoles' },
]

export function FeaturedGadgets({ featured }: { featured: ProductCard[] }) {
  const panelId = useId()
  const [tab, setTab] = useState<TabId>('all')

  const category = tab === 'all' ? undefined : tab
  // "All" uses the curated list from /home. Category tabs ask the product list for the top sellers.
  const list = useQuery({
    ...catalogQueries.products({ category, sort: 'relevance', page_size: 8 }),
    enabled: category !== undefined,
  })

  const items = category ? list.data?.items : featured

  return (
    <section aria-labelledby="featured-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="featured-heading" className="text-headline-lg">
          Featured gadgets
        </h2>
        <PillTabs tabs={TABS} value={tab} onChange={setTab} panelId={panelId} label="Featured gadgets by category" />
      </div>

      <div role="tabpanel" id={panelId} aria-labelledby={tabDomId(panelId, tab)} className="mt-6">
        {category && list.isPending && <ProductGridSkeleton count={8} />}
        {category && list.isError && <ErrorState message={list.error.message} onRetry={() => list.refetch()} />}
        {items && items.length > 0 && <ProductGrid key={tab} products={items} delivery />}
      </div>

      {category && (
        <div className="mt-6 flex justify-center">
          <Link
            to={`/${category}`}
            className="inline-flex items-center gap-2 rounded-md border border-line bg-card px-6 py-3 text-label-lg transition duration-160 ease-standard hover:-translate-y-0.5 hover:border-primary active:scale-95"
          >
            View all {TABS.find((t) => t.id === tab)?.label.toLowerCase()}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      )}
    </section>
  )
}