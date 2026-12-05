import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Share2, Truck } from 'lucide-react'
import type { ProductDetail, ProductVariant, StockStatus } from '@/types/api'
import { formatMoney } from '@/lib/format'
import { useInView } from '@/hooks/useInView'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { Stars } from '@/components/ui/Stars'

interface Props {
  product: ProductDetail
  selection: Record<string, string>
  variant: ProductVariant
  statusFor: (key: string, value: string) => StockStatus
  onSelect: (key: string, value: string) => void
}

const COINS = ['Bitcoin', 'Ethereum', 'USDT', 'USDC']

const STOCK_TEXT: Record<StockStatus, { label: string; dot: string; text: string }> = {
  in_stock: { label: 'In stock', dot: 'bg-electric-cyan', text: 'text-fg' },
  low_stock: { label: 'Only a few left', dot: 'bg-secondary', text: 'text-secondary' },
  out_of_stock: { label: 'Sold out', dot: 'bg-deal', text: 'text-deal' },
}

const primary =
  'rounded-md bg-violet-container px-6 py-3.5 text-label-lg text-white transition duration-160 ease-standard ' +
  'hover:-translate-y-0.5 hover:shadow-lift active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none'

export function BuyBox({ product, selection, variant, statusFor, onSelect }: Props) {
  const [quantity, setQuantity] = useState(1)
  const [notice, setNotice] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const { ref: actionsRef, inView } = useInView<HTMLDivElement>()

  const soldOut = variant.stock_status === 'out_of_stock'
  const max = Math.max(1, variant.max_per_order)
  const qty = Math.min(quantity, max)
  const compare = variant.compare_at_price
  const save = compare ? compare.amount - variant.price.amount : 0
  const percent = compare ? Math.round((save / compare.amount) * 100) : 0
  const stock = STOCK_TEXT[variant.stock_status]

  // TEMPORARY: replaced when the cart is built.
  function addToCart() {
    setNotice('The cart is not connected yet. This button is a placeholder.')
  }

  async function share() {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: product.full_name, url })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      /* cancelled, or clipboard blocked */
    }
  }

  return (
    <div className="rounded-xl border border-line bg-card p-5 shadow-card sm:p-8">
      <p className="text-label-md uppercase text-primary">{product.brand.name}</p>
      <h1 className="mt-1 text-headline-lg">{product.full_name}</h1>

      <a href="#reviews" className="mt-3 inline-flex items-center gap-2 text-body-sm hover:underline">
        <Stars value={product.rating.average} />
        <span className="font-semibold tabular-nums">{product.rating.average.toFixed(1)}</span>
        <span className="text-muted tabular-nums">({product.rating.count} reviews)</span>
      </a>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-y border-line py-5">
        <span className="font-display text-display-md tabular-nums">{formatMoney(variant.price)}</span>
        {compare && (
          <>
            <s className="text-body-lg text-subtle tabular-nums">
              <span className="sr-only">Was </span>
              {formatMoney(compare)}
            </s>
            <span className="rounded-full bg-coral px-2.5 py-1 text-label-md text-white tabular-nums">-{percent}%</span>
            <span className="text-label-lg text-deal tabular-nums">You save {formatMoney({ amount: save, currency: compare.currency })}</span>
          </>
        )}
      </div>

      <div className="mt-6 space-y-6">
        {product.options.map((option) => (
          <div key={option.key} role="group" aria-label={option.label}>
            <p className="mb-3 text-label-lg">
              <span className="text-muted">{option.label}:</span> {selection[option.key]}
            </p>
            <div className="flex flex-wrap gap-3 p-1">
              {option.values.map((v) => {
                const on = selection[option.key] === v.value
                const soldOutOption = statusFor(option.key, v.value) === 'out_of_stock'
                const name = soldOutOption ? `${v.value} (sold out)` : v.value

                return option.key === 'colour' ? (
                  <button
                    key={v.value}
                    type="button"
                    aria-label={name}
                    aria-pressed={on}
                    title={name}
                    onClick={() => onSelect(option.key, v.value)}
                    style={{ backgroundColor: v.swatch }}
                    className={[
                      'size-9 rounded-full border border-line transition duration-160 ease-standard active:scale-90',
                      on ? 'ring-2 ring-primary ring-offset-2 ring-offset-card' : 'hover:scale-110',
                      soldOutOption ? 'opacity-40' : '',
                    ].join(' ')}
                  />
                ) : (
                  <button
                    key={v.value}
                    type="button"
                    aria-pressed={on}
                    aria-label={name}
                    onClick={() => onSelect(option.key, v.value)}
                    className={[
                      'rounded-full border px-4 py-2 text-label-lg tabular-nums transition duration-160 ease-standard active:scale-95',
                      on ? 'border-primary bg-primary/10 text-primary' : 'border-line bg-card hover:border-primary',
                      soldOutOption ? 'line-through opacity-60' : '',
                    ].join(' ')}
                  >
                    {v.value}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <p role="status" className={`mt-6 flex items-center gap-2 text-label-lg ${stock.text}`}>
        <span aria-hidden className={`size-2 rounded-full ${stock.dot}`} />
        {stock.label}
      </p>

      <div ref={actionsRef} className="mt-4 flex flex-wrap items-center gap-3">
        <QuantityStepper value={qty} max={max} onChange={setQuantity} />
        <button type="button" disabled={soldOut} onClick={addToCart} className={`${primary} flex-1`}>
          {soldOut ? 'Sold out' : 'Add to cart'}
        </button>
        <button
          type="button"
          disabled={soldOut}
          onClick={addToCart}
          className="rounded-md border border-line bg-card px-6 py-3.5 text-label-lg transition duration-160 ease-standard hover:border-primary active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Buy now
        </button>
        <button
          type="button"
          onClick={share}
          aria-label="Share this product"
          className="grid size-12 place-items-center rounded-md border border-line bg-card transition duration-160 ease-standard hover:border-primary active:scale-95"
        >
          {copied ? <Check aria-hidden className="size-5 text-secondary" /> : <Share2 aria-hidden className="size-5" />}
        </button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-body-sm text-muted">
        {copied ? 'Link copied' : notice}
      </p>

      <div className="mt-4 space-y-3 border-t border-line pt-5 text-body-md">
        <p className="flex items-center gap-2">
          <Truck aria-hidden className="size-5 text-primary" />
          {product.delivery_note}
        </p>
        <p className="flex flex-wrap items-center gap-2 text-body-sm text-muted">
          Pay with crypto:
          {COINS.map((coin) => (
            <span key={coin} className="rounded-full border border-line px-2.5 py-0.5 text-label-md text-fg">
              {coin}
            </span>
          ))}
        </p>
      </div>

      {/* Mobile: price and Add to cart stay in reach once the main button scrolls away */}
      <AnimatePresence>
        {!inView && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-line bg-bg/90 px-4 py-3 backdrop-blur-md lg:hidden"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-label-md text-muted">{product.full_name}</p>
              <p className="font-display text-title-lg tabular-nums">{formatMoney(variant.price)}</p>
            </div>
            <button type="button" disabled={soldOut} onClick={addToCart} className={primary}>
              {soldOut ? 'Sold out' : 'Add to cart'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}