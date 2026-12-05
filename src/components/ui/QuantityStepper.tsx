import { Minus, Plus } from 'lucide-react'

interface Props {
  value: number
  max: number
  onChange: (value: number) => void
  min?: number
}

const button =
  'grid size-11 place-items-center transition duration-160 ease-standard hover:bg-surface-3 active:scale-90 disabled:opacity-40 disabled:hover:bg-transparent'

export function QuantityStepper({ value, max, onChange, min = 1 }: Props) {
  return (
    <div role="group" aria-label="Quantity" className="inline-flex items-center overflow-hidden rounded-md border border-line bg-surface-2">
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)} className={button}>
        <Minus aria-hidden className="size-4" />
      </button>
      <span aria-live="polite" className="w-10 text-center text-label-lg tabular-nums">
        {value}
      </span>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)} className={button}>
        <Plus aria-hidden className="size-4" />
      </button>
    </div>
  )
}