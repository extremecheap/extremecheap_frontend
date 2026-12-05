import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight, Truck } from 'lucide-react'
import type { Banner } from '@/types/api'
import { formatMoney } from '@/lib/format'
import { themeStyles } from '@/lib/theme'
import { Skeleton } from '@/components/ui/Skeleton'

export function PromoBanners({ banners }: { banners: Banner[] }) {
  if (banners.length === 0) return null
  return (
    <section aria-label="Offers" className="grid gap-4 lg:grid-cols-2">
      {banners.map((banner) => (
        <PromoBanner key={banner.id} banner={banner} />
      ))}
    </section>
  )
}

function PromoBanner({ banner }: { banner: Banner }) {
  const t = themeStyles(banner.theme)
  const { product } = banner
  const was = product?.compare_at_price ?? null
  const saving = was && product ? was.amount - product.price.amount : 0

  return (
    <article
      className="relative flex min-h-72 flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 sm:p-8"
      style={{ backgroundImage: t.background, color: t.text }}
    >
      {banner.icon === 'truck' && (
        <motion.div
          aria-hidden
          className="absolute top-6 right-6 opacity-25"
          animate={{ x: [0, -16, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Truck className="size-32" />
        </motion.div>
      )}

      <div className="relative max-w-md">
        {banner.eyebrow && (
          <p className="text-label-md uppercase" style={{ color: t.accent }}>
            {banner.eyebrow}
          </p>
        )}
        <h2 className="mt-2 text-headline-lg">{banner.title}</h2>
        <p className="mt-2 text-body-lg opacity-85">{banner.body}</p>
      </div>

      {product && was && (
        <div
          className="relative flex max-w-lg items-center gap-4 rounded-lg p-3 backdrop-blur"
          style={{ backgroundColor: `color-mix(in srgb, ${t.text} 12%, transparent)` }}
        >
          <img src={product.image.url} alt="" className="size-16 shrink-0 object-contain" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-label-lg">{product.name}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2 tabular-nums">
              <s className="text-body-sm opacity-70">
                <span className="sr-only">Usual price </span>
                {formatMoney(was)}
              </s>
              <span className="font-display text-title-lg">{formatMoney(product.price)}</span>
            </p>
          </div>
          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-label-md tabular-nums"
            style={{ backgroundColor: t.accent, color: t.buttonText }}
          >
            Save {formatMoney({ amount: saving, currency: was.currency })}
          </span>
        </div>
      )}

      <Link
        to={banner.cta.to}
        className="relative inline-flex w-fit items-center gap-2 rounded-md px-6 py-3 text-label-lg transition duration-160 ease-standard hover:-translate-y-0.5 hover:shadow-lift active:scale-95"
        style={{ backgroundColor: t.accent, color: t.buttonText }}
      >
        {banner.cta.label}
        <ArrowRight aria-hidden className="size-4" />
      </Link>
    </article>
  )
}

export function BannersSkeleton({ count, className }: { count: number; className: string }) {
  return (
    <div aria-busy="true" aria-label="Loading offers" className={`grid gap-4 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className="h-72 rounded-xl" />
      ))}
    </div>
  )
}