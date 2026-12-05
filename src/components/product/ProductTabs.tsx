import { useId, useState, type KeyboardEvent } from 'react'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import type { ProductDetail } from '@/types/api'

const TABS = [
  { id: 'description', label: 'Description' },
  { id: 'specs', label: 'Specifications' },
  { id: 'box', label: "What's in the box" },
  { id: 'delivery', label: 'Delivery and returns' },
  { id: 'warranty', label: 'Warranty' },
] as const

type TabId = (typeof TABS)[number]['id']

export function ProductTabs({ product }: { product: ProductDetail }) {
  const uid = useId()
  const [active, setActive] = useState<TabId>('description')

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = TABS.findIndex((t) => t.id === active)
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % TABS.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + TABS.length) % TABS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = TABS.length - 1
    else return
    e.preventDefault()
    setActive(TABS[next].id)
    document.getElementById(`${uid}-tab-${TABS[next].id}`)?.focus()
  }

  return (
    <section aria-label="Product information" className="mt-16">
      <div
        role="tablist"
        aria-label="Product information"
        onKeyDown={onKeyDown}
        className="inline-flex max-w-full overflow-x-auto rounded-full border border-line bg-card p-1"
      >
        {TABS.map((tab) => {
          const on = tab.id === active
          return (
            <button
              key={tab.id}
              id={`${uid}-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${uid}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(tab.id)}
              className={[
                'shrink-0 rounded-full px-4 py-2 text-label-lg whitespace-nowrap transition duration-160 ease-standard',
                on ? 'bg-violet-container text-white' : 'text-muted hover:text-fg',
              ].join(' ')}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <motion.div
        key={active}
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${active}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
        className="mt-6"
      >
        {active === 'description' && <DescriptionPanel product={product} />}
        {active === 'specs' && <SpecsPanel product={product} />}
        {active === 'box' && <BoxPanel product={product} />}
        {active === 'delivery' && <DeliveryPanel />}
        {active === 'warranty' && <WarrantyPanel product={product} />}
      </motion.div>
    </section>
  )
}

function DescriptionPanel({ product }: { product: ProductDetail }) {
  return (
    <div className="space-y-6">
      {product.description_sections.map((s) => (
        <article key={s.title} className="rounded-xl border border-line bg-card p-6 sm:p-10">
          <p className="text-label-md uppercase text-primary">{s.eyebrow}</p>
          <h3 className="mt-2 max-w-2xl text-headline-lg">{s.title}</h3>
          <p className="mt-3 max-w-2xl text-body-lg text-muted">{s.body}</p>
        </article>
      ))}
      <ul className="grid gap-4 sm:grid-cols-3">
        {product.highlights.map((h) => (
          <li key={h.label} className="rounded-xl border border-line bg-card p-5">
            <p className="font-display text-headline-md text-primary">{h.value}</p>
            <p className="mt-1 text-title-md">{h.label}</p>
            <p className="mt-1 text-body-sm text-muted">{h.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SpecsPanel({ product }: { product: ProductDetail }) {
  return (
    <div className="space-y-4">
      {product.specs.map((group) => (
        <div key={group.group} className="overflow-hidden rounded-xl border border-line bg-card">
          <h3 className="border-b border-line bg-surface-2 px-5 py-3 text-title-md">{group.group}</h3>
          <dl>
            {group.items.map((item) => (
              <div key={item.key} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-4 border-b border-line px-5 py-3 text-body-md last:border-b-0">
                <dt className="text-muted">{item.key}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  )
}

function BoxPanel({ product }: { product: ProductDetail }) {
  return (
    <ul className="grid gap-3 rounded-xl border border-line bg-card p-6 sm:grid-cols-2">
      {product.in_the_box.map((item) => (
        <li key={item} className="flex items-center gap-3 text-body-md">
          <Check aria-hidden className="size-5 shrink-0 text-secondary" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function DeliveryPanel() {
  return (
    <div className="space-y-3 rounded-xl border border-line bg-card p-6 text-body-md">
      <p>
        <strong>Free delivery on every order.</strong> Orders arrive in 2 to 5 business days.
      </p>
      <p className="text-muted">
        You will get tracking updates by email, and you can follow your order at any time on the Track Order page.
      </p>
      <p className="text-muted">Returns and refund terms will be published here before launch.</p>
    </div>
  )
}

function WarrantyPanel({ product }: { product: ProductDetail }) {
  return (
    <div className="rounded-xl border border-line bg-card p-6 text-body-md">
      <p>
        <strong>{product.warranty}.</strong>
      </p>
      <p className="mt-2 text-muted">Full warranty terms will be published here before launch.</p>
    </div>
  )
}