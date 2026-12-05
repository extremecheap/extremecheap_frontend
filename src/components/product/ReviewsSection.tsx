import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'motion/react'
import { BadgeCheck } from 'lucide-react'
import { catalogQueries } from '@/api/queries'
import { ErrorState } from '@/components/ui/states'
import { Skeleton } from '@/components/ui/Skeleton'
import { Stars } from '@/components/ui/Stars'
import type { RatingSummary } from '@/types/api'

const STARS = ['5', '4', '3', '2', '1'] as const

export function ReviewsSection({ slug, rating }: { slug: string; rating: RatingSummary }) {
  const [pageSize, setPageSize] = useState(4)
  const { data, isPending, isError, error, refetch, isPlaceholderData } = useQuery(catalogQueries.reviews(slug, pageSize))

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="mt-16 scroll-mt-28">
      <h2 id="reviews-heading" className="text-headline-lg">
        Customer reviews
      </h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div className="self-start rounded-xl border border-line bg-card p-6 shadow-card">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-display-md tabular-nums">{rating.average.toFixed(1)}</span>
            <span className="text-body-md text-muted">out of 5</span>
          </p>
          <div className="mt-2">
            <Stars value={rating.average} className="size-5" />
          </div>
          <p className="mt-1 text-body-sm text-muted tabular-nums">{rating.count} reviews</p>

          <ul className="mt-5 space-y-2">
            {STARS.map((star) => {
              const pct = rating.count ? Math.round((rating.breakdown[star] / rating.count) * 100) : 0
              return (
                <li key={star} className="flex items-center gap-3 text-body-sm">
                  <span className="w-6 tabular-nums">{star}★</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-3">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
                      className="block h-full rounded-full bg-brand-gradient"
                    />
                  </span>
                  <span className="w-10 text-right text-muted tabular-nums">{pct}%</span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="min-w-0">
          {isPending && (
            <div aria-busy="true" className="space-y-4">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} className="h-32 rounded-xl" />
              ))}
            </div>
          )}

          {isError && !data && <ErrorState message={error.message} onRetry={() => refetch()} />}

          {data && (
            <>
              <ul className={`space-y-4 transition-opacity duration-160 ease-standard ${isPlaceholderData ? 'opacity-60' : ''}`}>
                {data.items.map((review) => (
                  <li key={review.id} className="rounded-xl border border-line bg-card p-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <Stars value={review.rating} />
                      <h3 className="text-title-md">{review.title}</h3>
                    </div>
                    <p className="mt-2 text-body-md text-muted">{review.body}</p>
                    <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line pt-3 text-body-sm">
                      <strong>{review.author}</strong>
                      <span className="text-muted">
                        {review.location} ·{' '}
                        {new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      {review.verified && (
                        <span className="inline-flex items-center gap-1 text-secondary">
                          <BadgeCheck aria-hidden className="size-4" />
                          Verified buyer
                        </span>
                      )}
                    </p>
                  </li>
                ))}
              </ul>

              {data.has_more && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setPageSize((n) => n + 4)}
                    disabled={isPlaceholderData}
                    className="rounded-md border border-line bg-card px-8 py-3 text-label-lg transition duration-160 ease-standard hover:-translate-y-0.5 hover:border-primary active:scale-95 disabled:opacity-60"
                  >
                    {isPlaceholderData ? 'Loading…' : 'Show more reviews'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}