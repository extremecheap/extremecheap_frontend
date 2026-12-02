import { Link } from 'react-router'
import type { Brand } from '@/types/api'
import type { CategorySlug } from '@/lib/routes'
import { BrandLogo } from './BrandLogo'

interface Props {
  brand: Brand
  category: CategorySlug
  size?: 'md' | 'lg'
}

export function BrandCard({ brand, category, size = 'md' }: Props) {
  const large = size === 'lg'

  return (
    <Link
      to={`/${category}/${brand.slug}`}
      className={[
        'flex h-full flex-col items-center rounded-full border border-line bg-card text-center shadow-card',
        'transition duration-160 ease-standard',
        'hover:-translate-y-0.5 hover:border-primary hover:shadow-lift active:translate-y-0',
        large ? 'gap-4 px-6 py-10' : 'gap-3 px-4 py-6',
      ].join(' ')}
    >
      <BrandLogo brand={brand} size={size} />
      <span>
        <span className={`block ${large ? 'font-display text-title-lg' : 'text-title-md'}`}>{brand.name}</span>
        {brand.note && <span className="block text-body-sm text-subtle">{brand.note}</span>}
        <span className="mt-0.5 block text-body-sm text-muted tabular-nums">{brand.product_count} models</span>
      </span>
    </Link>
  )
}