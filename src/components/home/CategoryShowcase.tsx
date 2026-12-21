import { useId, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { catalogQueries } from '@/api/queries'
import { ProductGrid, ProductGridSkeleton } from '@/components/catalog/ProductGrid'
import { PillTabs, tabDomId, type PillTab } from '@/components/ui/PillTabs'
import { EmptyState, ErrorState } from '@/components/ui/states'
import type { Category } from '@/types/api'

/** One block per category, each with its own subcategory chips. */
export function CategoryShowcases() {
  const { data } = useQuery(catalogQueries.categories())
  if (!data) return null

  return (
    <>
      {data.map((category) => (
        <CategoryShowcase key={category.slug} category={category} />
      ))}
    </>
  )
}

function CategoryShowcase({ category }: { category: Category }) {
  const panelId = useId()
  const [sub, setSub] = useState('all')

  const tabs: PillTab<string>[] = [
    { id: 'all', label: 'All' },
    ...category.subcategories.map((s) => ({ id: s.slug, label: s.label })),
  ]

  const { data, isPending, isError, error, refetch } = useQuery(
    catalogQueries.products({
      category: category.slug,
      subcategory: sub === 'all' ? undefined : sub,
      sort: 'relevance',
      page_size: 4,
    }),
  )

  return (
    <section aria-labelledby={`${panelId}-heading`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id={`${panelId}-heading`} className="text-headline-lg">
          {category.name}
        </h2>
        <Link
          to={`/${category.slug}`}
          className="inline-flex items-center gap-1.5 text-label-lg text-primary hover:underline"
        >
          See all {category.product_count}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>

      {tabs.length > 1 && (
        <div className="mt-4">
          <PillTabs tabs={tabs} value={sub} onChange={setSub} panelId={panelId} label={`${category.name} types`} />
        </div>
      )}

      <div role="tabpanel" id={panelId} aria-labelledby={tabDomId(panelId, sub)} className="mt-6">
        {isPending && <ProductGridSkeleton count={4} />}
        {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}
        {data && data.items.length === 0 && (
          <EmptyState title="Nothing here yet" message="We are adding more products soon." />
        )}
        {data && data.items.length > 0 && <ProductGrid key={sub} products={data.items} delivery />}
      </div>
    </section>
  )
}