import { Link } from 'react-router'
import { Star, Truck } from 'lucide-react'
import type { ProductCard as ProductCardData } from '@/types/api'
import { formatMoney } from '@/lib/format'
import { Skeleton } from '@/components/ui/Skeleton'


export type CardLayout = 'grid' | 'row'

export function ProductCard({ product, layout = 'grid', delivery = false, }: { product: ProductCardData; layout?: CardLayout, delivery?: boolean }) {
  const { slug, name, brand, image, hover_image, price, compare_at_price, discount, rating, in_stock, low_stock } =
    product
  const row = layout === 'row'

  return (
    <article
      className={[
        'group relative flex h-full flex-col rounded-xl border border-line bg-card p-3 shadow-card sm:p-4',
        row ? 'sm:flex-row sm:gap-5' : '',
        'transition duration-160 ease-standard',
        'hover:-translate-y-0.5 hover:border-primary hover:shadow-lift',
        'has-focus-visible:ring-2 has-focus-visible:ring-primary',
      ].join(' ')}
    >
      <div
        className={[
          'relative aspect-square overflow-hidden rounded-lg bg-surface-2',
          row ? 'sm:w-56 sm:shrink-0' : '',
          in_stock ? '' : 'grayscale',
        ].join(' ')}
      >
        <img
          src={image.url}
          alt={image.alt}
          loading="lazy"
          className={`absolute inset-0 size-full object-contain p-4 transition-opacity duration-240 ease-standard ${
            hover_image ? 'group-hover:opacity-0' : ''
          }`}
        />
        {hover_image && (
          <img
            src={hover_image.url}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 size-full object-contain p-4 opacity-0 transition-opacity duration-240 ease-standard group-hover:opacity-100"
          />
        )}
        {discount && (
          <span className="absolute top-3 left-3 rounded-full bg-coral px-2.5 py-1 text-label-md text-white tabular-nums">
            -{discount.percent}%
          </span>
        )}
        {!in_stock && (
          <span className="absolute right-3 bottom-3 rounded-full bg-surface-3 px-2.5 py-1 text-label-md text-fg">
            Sold out
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${row ? 'mt-4 sm:mt-0' : 'mt-4'}`}>
        <p className="text-label-md uppercase text-subtle">{brand.name}</p>

        <h3 className={`mt-1 line-clamp-2 text-title-md ${row ? '' : 'min-h-12'}`}>
          <Link to={`/product/${slug}`} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none">
            {name}
          </Link>
        </h3>

        <p className="mt-1 flex items-center gap-1 text-body-sm">
          <Star aria-hidden className="size-3.5 fill-current text-primary" />
          <span className="font-semibold tabular-nums">{rating.average.toFixed(1)}</span>
          <span className="text-muted tabular-nums">({rating.count})</span>
          <span className="sr-only">
            Rated {rating.average.toFixed(1)} out of 5 from {rating.count} reviews
          </span>
        </p>

        {low_stock && <p className="mt-1 text-label-md text-secondary">Only a few left</p>}

                {delivery && (
          <p className="mt-1 flex items-center gap-1.5 text-label-md text-muted">
            <Truck aria-hidden className="size-3.5 text-primary" />
            Free delivery
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 border-t border-line pt-4">
          <span className="font-display text-title-lg font-bold tabular-nums">{formatMoney(price)}</span>
          {compare_at_price && (
            <s className="text-body-sm text-subtle tabular-nums">
              <span className="sr-only">Was </span>
              {formatMoney(compare_at_price)}
            </s>
          )}
        </div>
      </div>
    </article>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-xl border border-line bg-card p-3 sm:p-4">
      <Skeleton className="aspect-square rounded-lg" />
      <Skeleton className="mt-4 h-3 w-16" />
      <Skeleton className="mt-2 h-5 w-full" />
      <Skeleton className="mt-2 h-4 w-24" />
      <Skeleton className="mt-4 h-7 w-28" />
    </div>
  )
}