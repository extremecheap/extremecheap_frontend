import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import type { Banner } from '@/types/api'
import { formatMoney } from '@/lib/format'
import { themeStyles } from '@/lib/theme'

export function BrandBanners({ banners }: { banners: Banner[] }) {
  if (banners.length === 0) return null

  return (
    <section aria-labelledby="brand-banners-heading">
      <h2 id="brand-banners-heading" className="sr-only">
        Popular brands for less
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {banners.map((banner) => (
          <li key={banner.id}>
            <BrandBanner banner={banner} />
          </li>
        ))}
      </ul>
      <p className="mt-3 text-body-sm text-subtle">
        Brand names belong to their owners. gadget website is an independent retailer and is not affiliated with these
        brands.
      </p>
    </section>
  )
}

function BrandBanner({ banner }: { banner: Banner }) {
  const t = themeStyles(banner.theme)

  return (
    <Link
      to={banner.cta.to}
      className="group relative flex h-full min-h-72 flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 transition duration-160 ease-standard hover:-translate-y-0.5 hover:shadow-lift"
      style={{ backgroundImage: t.background, color: t.text }}
    >
      {banner.image && (
        <img
          src={banner.image.url}
          alt=""
          aria-hidden
          loading="lazy"
          className="absolute -right-4 -bottom-4 size-44 object-contain opacity-90 transition duration-240 ease-standard group-hover:scale-105"
        />
      )}

      <div className="relative">
        {banner.eyebrow && (
          <p className="text-label-md uppercase" style={{ color: t.accent }}>
            {banner.eyebrow}
          </p>
        )}
        <h3 className="mt-2 text-headline-md">{banner.title}</h3>
        <p className="mt-2 max-w-52 text-body-md opacity-85">{banner.body}</p>
      </div>

      <div className="relative">
        {banner.from_price && (
          <p className="mb-3 text-body-sm opacity-85">
            From <span className="font-display text-title-lg tabular-nums">{formatMoney(banner.from_price)}</span>
          </p>
        )}
        <span
          className="inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-label-lg"
          style={{ backgroundColor: t.accent, color: t.buttonText }}
        >
          {banner.cta.label}
          <ArrowRight
            aria-hidden
            className="size-4 transition duration-160 ease-standard group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  )
}