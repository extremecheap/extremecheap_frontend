import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { catalogQueries } from '@/api/queries'
import { Skeleton } from '@/components/ui/Skeleton'
import { ErrorState } from '@/components/ui/states'

export function CategoryTiles() {
  const { data, isPending, isError, error, refetch } = useQuery(catalogQueries.categories())

  return (
    <section aria-labelledby="categories-heading">
      <h2 id="categories-heading" className="sr-only">
        Shop by category
      </h2>

      {isPending && (
        <ul aria-busy="true" className="grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <li key={i}>
              <Skeleton className="h-40 rounded-xl" />
            </li>
          ))}
        </ul>
      )}

      {isError && <ErrorState message={error.message} onRetry={() => refetch()} />}

      {data && (
        <ul className="grid gap-4 md:grid-cols-3">
          {data.map((c) => (
            <li key={c.slug}>
              <Link
                to={`/${c.slug}`}
                className="group relative flex h-full items-center justify-between gap-4 overflow-hidden rounded-xl border border-line bg-card p-6 shadow-card transition duration-160 ease-standard hover:-translate-y-0.5 hover:border-primary hover:shadow-lift"
              >
                <div>
                  <h3 className="text-title-lg">{c.name}</h3>
                  <p className="mt-1 text-body-sm text-muted tabular-nums">{c.product_count} models</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-label-lg text-primary">
                    Shop now
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition duration-160 ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
                {c.image && (
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    className="size-28 shrink-0 object-contain transition duration-240 ease-standard group-hover:scale-105"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}