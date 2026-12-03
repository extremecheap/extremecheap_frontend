import { useState } from 'react'
import { formatMoney } from '@/lib/format'

interface Props {
  range: { min: number; max: number } // cents
  value: number | undefined // dollars
  onCommit: (dollars: number | undefined) => void
}

export function PriceSlider({ range, value, onCommit }: Props) {
  const lo = Math.floor(range.min / 100)
  const hi = Math.ceil(range.max / 100)
  const current = Math.min(value ?? hi, hi)
  const [draft, setDraft] = useState(current)

  function commit() {
    if (draft === current) return
    onCommit(draft >= hi ? undefined : draft)
  }

  return (
    <div>
      <p className="mb-3 text-label-lg tabular-nums text-primary">
        Up to {formatMoney({ amount: draft * 100, currency: 'USD' })}
      </p>
      <input
        type="range"
        aria-label="Maximum price"
        min={lo}
        max={hi}
        step={1}
        value={draft}
        onChange={(e) => setDraft(Number(e.target.value))}
        onPointerUp={commit}
        onKeyUp={commit}
        onBlur={commit}
        className="h-2 w-full cursor-pointer accent-electric-violet"
      />
      <div className="mt-2 flex justify-between text-body-sm text-muted tabular-nums">
        <span>{formatMoney({ amount: lo * 100, currency: 'USD' })}</span>
        <span>{formatMoney({ amount: hi * 100, currency: 'USD' })}</span>
      </div>
    </div>
  )
}