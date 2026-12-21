import { BadgeCheck } from 'lucide-react'
import { ScrollRow } from '@/components/ui/ScrollRow'
import { Stars } from '@/components/ui/Stars'
import type { HomeReview } from '@/types/api'

export function HomeReviews({ reviews }: { reviews: HomeReview[] }) {
  if (reviews.length === 0) return null

  return (
    <section aria-labelledby="home-reviews-heading">
      <h2 id="home-reviews-heading" className="text-headline-lg">
        What customers say
      </h2>
      <div className="mt-4">
        <ScrollRow label="Customer reviews">
          {reviews.map((r) => (
            <li key={r.id} className="w-80 shrink-0 snap-start">
              <article className="flex h-full flex-col rounded-xl border border-line bg-card p-5 shadow-card">
                <Stars value={r.rating} />
                <h3 className="mt-3 text-title-md">{r.title}</h3>
                <p className="mt-2 flex-1 text-body-md text-muted">{r.body}</p>
                <div className="mt-4 border-t border-line pt-3 text-body-sm">
                  <p>
                    <strong>{r.author}</strong> <span className="text-muted">· {r.location}</span>
                  </p>
                  <p className="mt-1 text-muted">Bought: {r.product_name}</p>
                  {r.verified && (
                    <p className="mt-1 inline-flex items-center gap-1 text-secondary">
                      <BadgeCheck aria-hidden className="size-4" />
                      Verified buyer
                    </p>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ScrollRow>
      </div>
    </section>
  )
}