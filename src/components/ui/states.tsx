import { Link } from 'react-router'
import { CircleAlert, PackageOpen } from 'lucide-react'

const primaryButton =
  'inline-block rounded-md bg-violet-container px-5 py-2.5 text-label-lg text-white ' +
  'transition duration-160 ease-standard hover:-translate-y-0.5 active:scale-95'

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-xl border border-line bg-card p-8 text-center"
    >
      <CircleAlert aria-hidden className="size-8 text-deal" />
      <h2 className="font-display text-title-lg">Something went wrong</h2>
      <p className="text-body-md text-muted">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className={primaryButton}>
          Try again
        </button>
      )}
    </div>
  )
}

export function EmptyState({
  title,
  message,
  actionLabel,
  actionTo,
  onAction,
}: {
  title: string
  message: string
  actionLabel?: string
  actionTo?: string
  onAction?: () => void
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-xl border border-line bg-card p-8 text-center">
      <PackageOpen aria-hidden className="size-8 text-subtle" />
      <h2 className="font-display text-title-lg">{title}</h2>
      <p className="text-body-md text-muted">{message}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className={primaryButton}>
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && (
        <button type="button" onClick={onAction} className={primaryButton}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}