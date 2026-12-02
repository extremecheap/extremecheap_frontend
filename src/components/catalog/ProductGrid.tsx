import { motion } from 'motion/react'
import type { ProductCard as ProductCardData } from '@/types/api'
import { ProductCard, ProductCardSkeleton } from './ProductCard'

const COLS = {
  four: 'grid-cols-2 lg:grid-cols-4',
  three: 'grid-cols-2 lg:grid-cols-3',
} as const

type Cols = keyof typeof COLS

export function ProductGrid({ products, cols = 'four' }: { products: ProductCardData[]; cols?: Cols }) {
  return (
    <ul className={`grid gap-3 sm:gap-4 ${COLS[cols]}`}>
      {products.map((product, i) => (
        <motion.li
          key={product.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: Math.min(i * 0.04, 0.4), ease: [0.2, 0, 0, 1] }}
        >
          <ProductCard product={product} />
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