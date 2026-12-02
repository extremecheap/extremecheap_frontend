import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { catalogQueries } from '@/api/queries'
import { CATEGORY_LABELS, isCategorySlug, type CategorySlug } from '@/lib/routes'
import { Component as NotFoundPage } from './NotFoundPage'

export function Component() {
  const { category } = useParams()
  if (!isCategorySlug(category)) return <NotFoundPage />
  return <CategoryBrands category={category} />
}

function CategoryBrands({ category }: { category: CategorySlug }) {
  const { data, isPending, isError, error, refetch } = useQuery(catalogQueries.categoryBrands(category))

  return (
    <section className="mx-auto max-w-7xl px-8 py-16">
      <h1 className="text-display-md">{CATEGORY_LABELS[category]}</h1>
      <p className="mt-2 text-body-lg text-muted">Choose your brand</p>

      <div className="mt-8">
        {isPending && <p className="text-muted">Loading brands…</p>}

        {isError && (
          <div role="alert" className="rounded-lg border border-line bg-card p-4">
            <p>{error.message}</p>
            <button onClick={() => refetch()} className="mt-2 text-label-lg text-primary">
              Try again
            </button>
          </div>
        )}

        {data && data.length === 0 && <p className="text-muted">No brands yet.</p>}

        {data && data.length > 0 && (
          <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((brand, i) => (
              <li key={brand.slug} className="rounded-lg border border-line bg-card px-4 py-3">
                {i + 1}. {brand.name}
                {brand.note && <span className="text-subtle"> ({brand.note})</span>}
                <span className="text-muted"> · {brand.product_count} models</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}