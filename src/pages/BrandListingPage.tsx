import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { isNotFound } from '@/api/client'
import { catalogQueries } from '@/api/queries'
import { BrandHeader, BrandHeaderSkeleton } from '@/components/catalog/BrandHeader'
import { BrandSwitcher } from '@/components/catalog/BrandSwitcher'
import { ProductExplorer } from '@/components/catalog/ProductExplorer'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { ErrorState } from '@/components/ui/states'
import { CATEGORY_LABELS, isCategorySlug, type CategorySlug } from '@/lib/routes'
import { Component as NotFoundPage } from './NotFoundPage'

export function Component() {
  const { category, brandSlug } = useParams()
  if (!isCategorySlug(category) || !brandSlug) return <NotFoundPage />
  return <BrandInCategory category={category} brandSlug={brandSlug} />
}

function BrandInCategory({ category, brandSlug }: { category: CategorySlug; brandSlug: string }) {
  const brand = useQuery(catalogQueries.brand(brandSlug))
  const label = CATEGORY_LABELS[category]
  const noun = label.toLowerCase()

  if (brand.isError && isNotFound(brand.error)) return <NotFoundPage />

  const inCategory = brand.data?.categories.find((c) => c.slug === category)
  // The brand exists but does not sell in this category (for example /phones/hp).
  if (brand.data && !inCategory) return <NotFoundPage />

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label, to: `/${category}` },
          { label: brand.data?.name ?? '…' },
        ]}
      />

      {brand.isPending && <BrandHeaderSkeleton />}
      {brand.isError && (
        <div className="mt-8">
          <ErrorState message={brand.error.message} onRetry={() => brand.refetch()} />
        </div>
      )}

      {brand.data && inCategory && (
        <>
          <BrandHeader brand={brand.data} count={inCategory.product_count} />
          <BrandSwitcher category={category} current={brandSlug} />
          <ProductExplorer
            category={category}
            fixedBrand={brandSlug}
            title={`${brand.data.name} ${noun}`}
            noun={noun}
            description={`Every ${brand.data.name} ${noun.replace(/s$/, '')} we stock, with free delivery in 2 to 5 business days.`}
          />
        </>
      )}
    </div>
  )
}