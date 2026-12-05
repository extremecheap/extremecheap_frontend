import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { isNotFound } from '@/api/client'
import { catalogQueries } from '@/api/queries'
import { ProductGrid, ProductGridSkeleton } from '@/components/catalog/ProductGrid'
import { BuyBox } from '@/components/product/BuyBox'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductTabs } from '@/components/product/ProductTabs'
import { ReviewsSection } from '@/components/product/ReviewsSection'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Skeleton } from '@/components/ui/Skeleton'
import { ErrorState } from '@/components/ui/states'
import { useVariantSelection } from '@/hooks/useVariantSelection'
import { CATEGORY_LABELS } from '@/lib/routes'
import type { ProductDetail } from '@/types/api'
import { Component as NotFoundPage } from './NotFoundPage'

export function Component() {
  const { slug } = useParams()
  if (!slug) return <NotFoundPage />
  return <ProductView slug={slug} />
}

function ProductView({ slug }: { slug: string }) {
  const { data, isPending, isError, error, refetch } = useQuery(catalogQueries.product(slug))

  if (isError && isNotFound(error)) return <NotFoundPage />

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-28 sm:px-8 lg:pb-8">
      {isPending && <ProductSkeleton />}
      {isError && !data && <ErrorState message={error.message} onRetry={() => refetch()} />}
      {data && <ProductContent product={data} />}
    </div>
  )
}

function ProductContent({ product }: { product: ProductDetail }) {
  const { selection, variant, select, statusFor } = useVariantSelection(product)

  // Images belong to a colour. Products with one colour just show that colour's images.
  const colour = selection.colour ?? variant.attributes.colour
  const shown = product.images.filter((img) => img.colour === null || img.colour === colour)
  const images = shown.length > 0 ? shown : product.images

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: CATEGORY_LABELS[product.category_slug], to: `/${product.category_slug}` },
          { label: product.brand.name, to: `/${product.category_slug}/${product.brand.slug}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProductGallery images={images} resetKey={colour ?? 'default'} />
        </div>
        <BuyBox product={product} selection={selection} variant={variant} statusFor={statusFor} onSelect={select} />
      </div>

      <ProductTabs product={product} />
      <ReviewsSection slug={product.slug} rating={product.rating} />
      <SimilarProducts slug={product.slug} />
    </>
  )
}

function SimilarProducts({ slug }: { slug: string }) {
  const { data, isPending } = useQuery(catalogQueries.related(slug))

  return (
    <section aria-labelledby="similar-heading" className="mt-16">
      <h2 id="similar-heading" className="text-headline-lg">
        Similar products
      </h2>
      <div className="mt-6">
        {isPending && <ProductGridSkeleton count={4} />}
        {data && data.length > 0 && <ProductGrid products={data} />}
      </div>
    </section>
  )
}

function ProductSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading product">
      <Skeleton className="h-4 w-64" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Skeleton className="aspect-square rounded-xl" />
        <div className="space-y-4 rounded-xl border border-line bg-card p-8">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-12 w-56" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </div>
  )
}