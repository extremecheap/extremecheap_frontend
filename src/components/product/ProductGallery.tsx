import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import type { ProductImage } from '@/types/api'
import { Lightbox } from './Lightbox'

interface Props {
  images: ProductImage[]
  /** When this changes (for example a new colour), the gallery goes back to the first image. */
  resetKey: string
}

const arrow =
  'absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-card/90 shadow-card backdrop-blur ' +
  'transition duration-160 ease-standard hover:border-primary active:scale-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100'

export function ProductGallery({ images, resetKey }: Props) {
  const [index, setIndex] = useState(0)
  const [lastKey, setLastKey] = useState(resetKey)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)

  // Reset during render (the React-approved way, no effect needed).
  if (lastKey !== resetKey) {
    setLastKey(resetKey)
    setIndex(0)
  }

  const count = images.length
  const safeIndex = Math.min(index, count - 1)
  const current = images[safeIndex]
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count)

  if (!current) return null

  return (
    <div className="flex flex-col gap-3 lg:flex-row">
      <div className="group relative order-1 min-w-0 flex-1 lg:order-2">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-line bg-surface-2">
          <motion.div
            className="absolute inset-0 cursor-zoom-in touch-pan-y"
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1)
              else if (info.offset.x > 60) go(-1)
            }}
            onTap={() => setLightboxOpen(true)}
            onPointerMove={(e) => {
              if (e.pointerType !== 'mouse' || e.buttons) return
              const box = e.currentTarget.getBoundingClientRect()
              setZoom({ x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height })
            }}
            onPointerLeave={() => setZoom(null)}
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={current.id}
                src={current.url}
                alt={current.alt}
                draggable={false}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: zoom ? 2 : 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                style={{ originX: zoom?.x ?? 0.5, originY: zoom?.y ?? 0.5 }}
                className="absolute inset-0 size-full object-contain p-8 select-none"
              />
            </AnimatePresence>
          </motion.div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="View larger"
            className="absolute top-3 right-3 z-10 grid size-10 place-items-center rounded-full border border-line bg-card/90 backdrop-blur transition duration-160 ease-standard hover:border-primary active:scale-90"
          >
            <Expand aria-hidden className="size-4" />
          </button>

          {count > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${arrow} left-3`}>
                <ChevronLeft aria-hidden className="size-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${arrow} right-3`}>
                <ChevronRight aria-hidden className="size-5" />
              </button>
              <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-card/90 px-3 py-1 text-label-md tabular-nums backdrop-blur">
                {safeIndex + 1} / {count}
              </p>
            </>
          )}
        </div>
        <p className="mt-2 hidden text-center text-body-sm text-muted sm:block">Hover to zoom, click to enlarge</p>
      </div>

      <ul aria-label="Product images" className="order-2 flex gap-3 overflow-x-auto pb-1 lg:order-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {images.map((img, i) => (
          <li key={img.id} className="shrink-0">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1} of ${count}`}
              aria-current={i === safeIndex}
              className={`block size-16 overflow-hidden rounded-lg border bg-surface-2 transition duration-160 ease-standard sm:size-20 ${
                i === safeIndex ? 'border-primary ring-1 ring-primary' : 'border-line opacity-70 hover:opacity-100'
              }`}
            >
              <img src={img.url} alt="" loading="lazy" className="size-full object-contain p-1.5" />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox images={images} index={safeIndex} open={lightboxOpen} onClose={() => setLightboxOpen(false)} onChange={setIndex} />
    </div>
  )
}