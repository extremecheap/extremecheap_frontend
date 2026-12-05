import { Star } from 'lucide-react'

export function Stars({ value, className = 'size-4' }: { value: number; className?: string }) {
  const filled = Math.round(value)
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden className={`${className} ${n <= filled ? 'fill-current text-primary' : 'text-line'}`} />
      ))}
    </span>
  )
}