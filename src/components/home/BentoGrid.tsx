import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import type { BentoTile } from '@/types/api'
import { themeStyles } from '@/lib/theme'

const CELL = { lg: 'col-span-2 row-span-2', wide: 'col-span-2', sm: '' } as const
const TITLE = { lg: 'text-headline-lg', wide: 'text-headline-md', sm: 'text-title-md' } as const
const PICTURE = { lg: 'size-56', wide: 'size-32', sm: 'size-20' } as const

export function BentoGrid({ tiles }: { tiles: BentoTile[] }) {
  if (tiles.length === 0) return null

  return (
    <section aria-labelledby="bento-heading">
      <h2 id="bento-heading" className="text-headline-lg">
        Shop by need and budget
      </h2>
      <ul className="mt-6 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[10rem] md:grid-cols-4">
        {tiles.map((tile, i) => (
          <motion.li
            key={tile.id}
            className={CELL[tile.size]}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.24, delay: i * 0.05, ease: [0.2, 0, 0, 1] }}
          >
            <BentoTileLink tile={tile} />
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

function BentoTileLink({ tile }: { tile: BentoTile }) {
  const t = themeStyles(tile.theme)
  const { size } = tile

  return (
    <Link
      to={tile.to}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl p-4 transition duration-160 ease-standard hover:-translate-y-0.5 hover:shadow-lift sm:p-5"
      style={{ backgroundImage: t.background, color: t.text }}
    >
      <img
        src={tile.image.url}
        alt=""
        aria-hidden
        loading="lazy"
        className={`absolute -right-2 -bottom-2 ${PICTURE[size]} object-contain opacity-90 transition duration-240 ease-standard group-hover:scale-105`}
      />
      <div className="relative max-w-[70%]">
        <h3 className={TITLE[size]}>{tile.title}</h3>
        <p className="mt-1 text-body-sm opacity-85 tabular-nums">{tile.subtitle}</p>
      </div>
      <span
        aria-hidden
        className="relative grid size-9 place-items-center rounded-full"
        style={{ backgroundColor: t.accent, color: t.buttonText }}
      >
        <ArrowUpRight className="size-4 transition duration-160 ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  )
}