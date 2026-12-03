import type { BrandDetail } from '@/types/api'
import { Skeleton } from '@/components/ui/Skeleton'
import { BrandLogo } from './BrandLogo'

export function BrandHeader({ brand, count }: { brand: BrandDetail; count: number }) {
  return (
    <header className="mt-6 flex flex-wrap items-start gap-5 border-b border-line pb-6">
      <div className="rounded-xl border border-line bg-card p-3 shadow-card">
        <BrandLogo brand={brand} size="lg" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-display-md">{brand.name}</h1>
          <span className="rounded-full bg-surface-2 px-3 py-1 text-label-md tabular-nums">
            {count} {count === 1 ? 'model' : 'models'}
          </span>
        </div>
        {brand.note && <p className="mt-1 text-body-sm text-subtle">{brand.note}</p>}
        <p className="mt-2 max-w-2xl text-body-lg text-muted">{brand.description}</p>
      </div>
    </header>
  )
}

export function BrandHeaderSkeleton() {
  return (
    <div aria-busy="true" className="mt-6 flex items-start gap-5 border-b border-line pb-6">
      <Skeleton className="size-[6.5rem] rounded-xl" />
      <div className="flex-1 space-y-3">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-5 w-full max-w-md" />
      </div>
    </div>
  )
}