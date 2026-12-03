import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { catalogQueries } from '@/api/queries'
import { CATEGORY_LABELS, type CategorySlug } from '@/lib/routes'

function pillClass(active: boolean) {
  return [
    'block shrink-0 rounded-full border px-3.5 py-1.5 text-label-md whitespace-nowrap',
    'transition duration-160 ease-standard active:scale-95',
    active ? 'border-primary bg-primary/10 text-primary' : 'border-line bg-card hover:border-primary',
  ].join(' ')
}

export function BrandSwitcher({ category, current }: { category: CategorySlug; current: string }) {
  const { data } = useQuery(catalogQueries.categoryBrands(category))
  if (!data) return null

  return (
    <nav
      aria-label={`Other ${CATEGORY_LABELS[category]} brands`}
      className="-mx-4 mt-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
    >
      <ul className="flex gap-2 pb-2">
        <li>
          <Link to={`/${category}`} className={pillClass(false)}>
            All brands
          </Link>
        </li>
        {data.map((brand) => (
          <li key={brand.slug}>
            <Link
              to={`/${category}/${brand.slug}`}
              aria-current={brand.slug === current ? 'page' : undefined}
              className={pillClass(brand.slug === current)}
            >
              {brand.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}