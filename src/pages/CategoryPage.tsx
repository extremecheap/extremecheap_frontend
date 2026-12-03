import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { ArrowDown } from 'lucide-react'
import { ProductExplorer } from '@/components/catalog/ProductExplorer'
import { catalogQueries } from '@/api/queries'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { EmptyState, ErrorState } from '@/components/ui/states'
import { BrandGrid, BrandGridSkeleton } from '@/components/catalog/BrandGrid'
import { CATEGORY_LABELS, isCategorySlug, type CategorySlug } from '@/lib/routes'
import { ProductGrid, ProductGridSkeleton } from '@/components/catalog/ProductGrid'
import { Component as NotFoundPage } from './NotFoundPage'

export function Component() {
  const { category } = useParams()
  if (!isCategorySlug(category)) return <NotFoundPage />
  return <CategoryView category={category} />
}

function CategoryView({ category }: { category: CategorySlug }) {
  const brands = useQuery(catalogQueries.categoryBrands(category))
  const categories = useQuery(catalogQueries.categories())

  const label = CATEGORY_LABELS[category]
  const info = categories.data?.find((c) => c.slug === category)

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label }]} />

      <header className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <h1 className="text-display-md">{label}</h1>
                    <p className="mt-2 text-body-lg text-muted">Choose your brand</p>
          <a
            href="#all-products"
            className="mt-3 inline-flex items-center gap-1.5 text-label-lg text-primary hover:underline"
          >
            Jump to all {label.toLowerCase()}
            <ArrowDown aria-hidden className="size-4" />
          </a>
        </div>
        {info && (
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-label-lg tabular-nums">
            <span aria-hidden className="size-2 rounded-full bg-electric-cyan" />
            {info.product_count} models
          </p>
        )}
      </header>

      <section aria-label={`${label} brands`} className="mt-8">
        {brands.isPending && <BrandGridSkeleton />}

        {brands.isError && (
          <ErrorState message={brands.error.message} onRetry={() => brands.refetch()} />
        )}

        {brands.data && brands.data.length === 0 && (
          <EmptyState
            title="No brands yet"
            message={`We are adding ${label.toLowerCase()} brands soon. Check back shortly.`}
            actionLabel="Back to home"
            actionTo="/"
          />
        )}

        {brands.data && brands.data.length > 0 && <BrandGrid brands={brands.data} category={category} />}
      </section>

      <PopularProducts category={category} label={label} />
                  <ProductExplorer
        category={category}
        title={`All ${label.toLowerCase()}`}
        noun={label.toLowerCase()}
        description="Browse every device across all brands, then narrow it down with filters."
      />
    </div>
  )
}

function PopularProducts({ category, label }: { category: CategorySlug; label: string }) {
  const { data, isPending, isError, error, refetch } = useQuery(
    catalogQueries.products({ category, sort: 'relevance', page_size: 4 }),
  )

  return (
    <section aria-labelledby="popular-heading" className="mt-16">
      <h2 id="popular-heading" className="text-headline-lg">
        Popular {label.toLowerCase()}
      </h2>
      <p className="mt-2 text-body-lg text-muted">
        Top-selling devices with free delivery in 2 to 5 business days.
      </p>

      <div className="mt-6">
        {isPending && <ProductGridSkeleton count={4} />}
        {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}
        {data && data.items.length > 0 && <ProductGrid products={data.items} />}
      </div>
    </section>
  )
}