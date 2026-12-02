import { Link } from 'react-router'
import { Zap } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Categories',
    links: [
      { to: '/phones', label: 'Phones' },
      { to: '/laptops', label: 'Laptops' },
      { to: '/consoles', label: 'Gaming Consoles' },
      { to: '/deals', label: 'Flash Deals' },
    ],
  },
  {
    title: 'Support',
    links: [
      { to: '/track-order', label: 'Track Order' },
      { to: '/delivery', label: 'Free 2–5 Day Delivery' },
      { to: '/crypto-guide', label: 'Crypto Checkout Guide' },
      { to: '/warranty', label: 'Global Warranty' },
    ],
  },
]

const COINS = ['BTC', 'ETH', 'USDT', 'USDC']

export function Footer() {
  return (
    <footer className="bg-band text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-8 py-16 md:grid-cols-[2fr_1fr_1fr_1.4fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-md bg-brand-gradient">
              <Zap aria-hidden className="size-5" />
            </span>
            <span className="font-display text-title-lg">gadget website</span>
          </Link>
          <p className="mt-4 max-w-xs text-body-sm text-white/70">
            Unbelievable Gadgets. Unbeatable Prices. Free international delivery in 2 to 5 business days.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="text-title-md">{col.title}</h2>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-body-sm text-white/70 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="text-title-md">Accepted crypto</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {COINS.map((c) => (
              <li key={c} className="rounded-sm bg-white/10 px-2.5 py-1 text-label-md">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-8 py-6 text-body-sm text-white/60">
          <p>© {new Date().getFullYear()} gadget website. All rights reserved.</p>
          <p>International marketplace · Ships worldwide</p>
        </div>
      </div>
    </footer>
  )
}