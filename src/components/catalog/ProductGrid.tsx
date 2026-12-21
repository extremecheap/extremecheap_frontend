import { motion } from 'motion/react'
import type { ProductCard as ProductCardData } from '@/types/api'
import { ProductCard, ProductCardSkeleton } from './ProductCard'

const COLS = {
  four: 'grid-cols-2 lg:grid-cols-4',
  three: 'grid-cols-2 xl:grid-cols-3',
  one: 'grid-cols-1',
} as const

type Cols = keyof typeof COLS

interface GridProps {
  products: ProductCardData[]
  cols?: 'four' | 'three'
  delivery?: boolean
  layout?: 'grid' | 'row'
}

export function ProductGrid({ products, cols = 'four', layout = 'grid', delivery = false }: GridProps) {
  const columns = layout === 'row' ? COLS.one : COLS[cols]

  return (
    <ul className={`grid gap-3 sm:gap-4 ${columns}`}>
      {products.map((product, i) => (
        <motion.li
          key={product.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          // Only the first screenful staggers; items added by "Load more" appear almost together.
          transition={{ duration: 0.24, delay: Math.min((i % 12) * 0.04, 0.4), ease: [0.2, 0, 0, 1] }}
        >
          <ProductCard product={product} layout={layout} delivery={delivery}/>
        </motion.li>
      ))}
    </ul>
  )
}

export function ProductGridSkeleton({ count = 4, cols = 'four' }: { count?: number; cols?: Cols }) {
  return (
    <ul aria-busy="true" aria-label="Loading products" className={`grid gap-3 sm:gap-4 ${COLS[cols]}`}>
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <ProductCardSkeleton />
        </li>
      ))}
    </ul>
  )
}