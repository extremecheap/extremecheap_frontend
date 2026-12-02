import type { Brand } from '@/types/api'

type Size = 'md' | 'lg'

// Short names like HP and HTC show in full, longer names show their first letter.
function initials(name: string) {
  return name.length <= 3 ? name.toUpperCase() : name.charAt(0).toUpperCase()
}

export function BrandLogo({ brand, size = 'md' }: { brand: Brand; size?: Size }) {
  const box = size === 'lg' ? 'size-20' : 'size-14'

  // Real logos plug in through logo_url with no layout change.
  if (brand.logo_url) {
    return <img src={brand.logo_url} alt="" loading="lazy" className={`${box} object-contain`} />
  }

  return (
    <span
      aria-hidden
      className={`grid ${box} place-items-center rounded-lg bg-surface-2 font-display text-fg ${
        size === 'lg' ? 'text-headline-md' : 'text-title-lg'
      }`}
    >
      {initials(brand.name)}
    </span>
  )
}