import { useState, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { Heart, Moon, Package, Search, ShoppingBag, Sun, Zap } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { useTheme } from '@/hooks/useTheme'
import { iconButtonClass } from '@/lib/styles'

const NAV = [
  { to: '/phones', label: 'Phones' },
  { to: '/laptops', label: 'Laptops' },
  { to: '/consoles', label: 'Gaming Consoles' },
  { to: '/deals', label: 'Deals', accent: true },
]

function navClass(accent?: boolean) {
  return ({ isActive }: { isActive: boolean }) =>
    [
      'relative py-2 text-label-lg whitespace-nowrap transition-colors duration-160 ease-standard',
      accent ? 'text-deal' : isActive ? 'text-primary' : 'text-muted hover:text-fg',
      isActive ? 'after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:bg-current' : '',
    ].join(' ')
}

export function Header() {
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  function onSearch(e: FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-6 px-4 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-md bg-brand-gradient text-white">
            <Zap aria-hidden className="size-5" />
          </span>
          <span className="font-display text-title-lg">gadget website</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={navClass(n.accent)}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <form role="search" onSubmit={onSearch} className="ml-auto hidden max-w-md flex-1 md:block">
          <label className="relative block">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Samsung, Apple, Xiaomi, PS5..."
              className="h-11 w-full rounded-md border border-line bg-card pr-11 pl-4 text-body-md placeholder:text-subtle"
            />
            <Search aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-subtle" />
          </label>
        </form>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <Link to="/track-order" className="mr-1 hidden items-center gap-1.5 text-label-lg text-muted hover:text-fg xl:flex">
            <Package aria-hidden className="size-4" />
            Track Order
          </Link>
          <Link to="/search" aria-label="Search" className={`${iconButtonClass} md:hidden`}>
            <Search aria-hidden className="size-4" />
          </Link>
          <Link to="/wishlist" aria-label="Wishlist" className={iconButtonClass}>
            <Heart aria-hidden className="size-4" />
          </Link>
          <Link to="/cart" aria-label="Cart" className={iconButtonClass}>
            <ShoppingBag aria-hidden className="size-4" />
          </Link>
          <IconButton label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle}>
            {theme === 'dark' ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
          </IconButton>
        </div>
      </div>

      {/* Mobile and tablet: scrollable nav row (a full menu drawer comes later) */}
      <nav aria-label="Main mobile" className="flex gap-6 overflow-x-auto border-t border-line px-4 sm:px-8 lg:hidden">
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} className={navClass(n.accent)}>
            {n.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}