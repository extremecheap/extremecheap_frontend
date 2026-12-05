import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { Clock, Search, ShieldCheck, Truck } from 'lucide-react'
import type { ProductCard } from '@/types/api'

const TRUST = [
  { Icon: Truck, text: 'Free delivery' },
  { Icon: Clock, text: 'Arrives in 2 to 5 days' },
  { Icon: ShieldCheck, text: 'Secure crypto payments' },
]

const POSITIONS = [
  { top: '2%', left: '16%' },
  { top: '30%', right: '0%' },
  { bottom: '0%', left: '4%' },
]
const SIZES = ['size-36', 'size-32', 'size-40']

const shopLink =
  'rounded-md border border-line bg-card px-5 py-3 text-label-lg transition duration-160 ease-standard hover:-translate-y-0.5 hover:border-primary active:scale-95'

export function Hero({ products, trending }: { products: ProductCard[]; trending: string[] }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden rounded-xl border border-line bg-card"
      style={{
        backgroundImage:
          'radial-gradient(60% 90% at 88% 10%, color-mix(in srgb, var(--grad-from) 22%, transparent), transparent), radial-gradient(50% 70% at 70% 100%, color-mix(in srgb, var(--grad-to) 16%, transparent), transparent)',
      }}
    >
      <div className="grid items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:py-12">
        <div>
          <h1 id="hero-heading" className="text-display-md">
            Premium gadgets. Unbelievable prices.
          </h1>
          <p className="mt-3 max-w-xl text-body-lg text-muted">
            Phones, laptops and gaming consoles from top brands, at prices that are hard to believe.
          </p>

          <form role="search" onSubmit={onSubmit} className="mt-6 flex max-w-xl gap-2">
            <label className="relative flex-1">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Samsung, iPhone, PS5, MacBook..."
                className="h-12 w-full rounded-md border border-line bg-bg pr-4 pl-11 text-body-md placeholder:text-subtle"
              />
              <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-subtle" />
            </label>
            <button
              type="submit"
              className="rounded-md bg-violet-container px-5 text-label-lg text-white transition duration-160 ease-standard hover:-translate-y-0.5 hover:shadow-lift active:scale-95"
            >
              Search
            </button>
          </form>

          {trending.length > 0 && (
            <p className="mt-3 flex flex-wrap items-center gap-2 text-label-md text-muted">
              Trending:
              {trending.map((term) => (
                <Link
                  key={term}
                  to={`/search?q=${encodeURIComponent(term)}`}
                  className="rounded-full border border-line bg-bg px-3 py-1 text-fg transition duration-160 ease-standard hover:border-primary active:scale-95"
                >
                  {term}
                </Link>
              ))}
            </p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/phones"
              className="rounded-md bg-violet-container px-5 py-3 text-label-lg text-white transition duration-160 ease-standard hover:-translate-y-0.5 hover:shadow-lift active:scale-95"
            >
              Shop Phones
            </Link>
            <Link to="/laptops" className={shopLink}>
              Shop Laptops
            </Link>
            <Link to="/consoles" className={shopLink}>
              Shop Consoles
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-label-lg">
            {TRUST.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon aria-hidden className="size-4 text-primary" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* Decorative: floating devices from different categories */}
        <div aria-hidden className="relative hidden h-72 lg:block">
          {products.slice(0, 3).map((p, i) => (
            <motion.div
              key={p.id}
              className="absolute rounded-xl border border-line bg-card/80 p-3 shadow-lift backdrop-blur"
              style={POSITIONS[i]}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
            >
              <img src={p.image.url} alt="" className={`${SIZES[i]} object-contain`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}