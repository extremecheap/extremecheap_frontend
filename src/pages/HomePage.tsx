import { useQuery } from '@tanstack/react-query'
import { catalogQueries } from '@/api/queries'
import { ProductGridSkeleton } from '@/components/catalog/ProductGrid'
import { BrandBanners } from '@/components/home/BrandBanners'
import { CategoryShowcases } from '@/components/home/CategoryShowcase'
import { CategoryTiles } from '@/components/home/CategoryTiles'
import { CryptoSection } from '@/components/home/CryptoSection'
import { FeaturedGadgets } from '@/components/home/FeaturedGadgets'
import { FreeDeliveryBand } from '@/components/home/FreeDeliveryBand'
import { Hero } from '@/components/home/Hero'
import { HotNow, HotNowSkeleton } from '@/components/home/HotNow'
import { BannersSkeleton, PromoBanners } from '@/components/home/PromoBanners'
import { ShopByBrand } from '@/components/home/ShopByBrand'
import { BentoGrid } from '@/components/home/BentoGrid'
import { HomeReviews } from '@/components/home/HomeReviews'
import { NewsletterBanner } from '@/components/home/NewsletterBanner'
import { WhyCheapSection } from '@/components/home/WhyCheapSection'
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

      {isPending && <BannersSkeleton count={2} className="lg:grid-cols-2" />}
      {data && <PromoBanners banners={data.promo_banners} />}

      <ShopByBrand />

      <CategoryShowcases />

      {isPending && <BannersSkeleton count={4} className="sm:grid-cols-2 xl:grid-cols-4" />}
      {data && <BrandBanners banners={data.brand_banners} />}

            {data && <FreeDeliveryBand info={data.delivery} />}
      {data && <CryptoSection info={data.crypto_info} />}

      {data && <BentoGrid tiles={data.bento} />}
      {data && <WhyCheapSection info={data.why_cheap} />}
      {data && <HomeReviews reviews={data.reviews} />}

      <NewsletterBanner />
    </div>
  )
}