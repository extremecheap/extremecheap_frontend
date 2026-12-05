import { useQuery } from '@tanstack/react-query'
import { catalogQueries } from '@/api/queries'
import { CategoryTiles } from '@/components/home/CategoryTiles'
import { FeaturedGadgets } from '@/components/home/FeaturedGadgets'
import { Hero } from '@/components/home/Hero'
import { HotNow, HotNowSkeleton } from '@/components/home/HotNow'
import { ProductGridSkeleton } from '@/components/catalog/ProductGrid'
import { ErrorState } from '@/components/ui/states'

export function Component() {
  const { data, isPending, isError, error, refetch } = useQuery(catalogQueries.home())

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-8 sm:px-8">
      <Hero products={data?.featured ?? []} trending={data?.trending_searches ?? []} />

      {isPending && <HotNowSkeleton />}
      {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}
      {data && <HotNow slides={data.hot_now} />}

      <CategoryTiles />

      {isPending && <ProductGridSkeleton count={8} />}
      {data && <FeaturedGadgets featured={data.featured} />}
    </div>
  )
}