import { motion } from 'motion/react'
import type { Brand } from '@/types/api'
import type { CategorySlug } from '@/lib/routes'
import { Skeleton } from '@/components/ui/Skeleton'
import { BrandCard } from './BrandCard'

const GRID = 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6'

export function BrandGrid({ brands, category }: { brands: Brand[]; category: CategorySlug }) {
  // Categories with only a few brands (consoles) get bigger, centred cards.
  const large = brands.length <= 3

  return (
    <ul className={large ? 'mx-auto grid max-w-4xl gap-4 sm:grid-cols-3' : GRID}>
      {brands.map((brand, i) => (
        <motion.li
          key={brand.slug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: Math.min(i * 0.03, 0.45), ease: [0.2, 0, 0, 1] }}
        >
          <BrandCard brand={brand} category={category} size={large ? 'lg' : 'md'} />
        </motion.li>
      ))}
    </ul>
  )
}

export function BrandGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <ul aria-busy="true" aria-label="Loading brands" className={GRID}>
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="flex flex-col items-center gap-3 rounded-xl border border-line bg-card px-4 py-6">
          <Skeleton className="size-14 rounded-lg" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-3 w-14" />
        </li>
      ))}
    </ul>
  )
}