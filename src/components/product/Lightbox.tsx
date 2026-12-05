import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ProductImage } from '@/types/api'

interface Props {
  images: ProductImage[]
  index: number
  open: boolean
  onClose: () => void
  onChange: (index: number) => void
}

const roundButton =
  'grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition duration-160 ease-standard hover:bg-white/25 active:scale-90'

export function Lightbox({ images, index, open, onClose, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const count = images.length
  const current = images[Math.min(index, count - 1)]

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  const go = (delta: number) => onChange((index + delta + count) % count)

  return (
    <dialog
      ref={ref}
      aria-label="Product images"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 text-white backdrop:bg-black/90"
    >
      {open && current && (
        <div
          className="flex h-full flex-col gap-4 p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose() // click outside the picture
          }}
        >
          <div className="flex items-center justify-between">
            <p aria-live="polite" className="text-label-lg tabular-nums">
              {index + 1} / {count}
            </p>
            <button type="button" onClick={onClose} aria-label="Close image viewer" className={roundButton}>
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose()
            }}
          >
            {count > 1 && (
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${roundButton} absolute left-0 z-10`}>
                <ChevronLeft aria-hidden className="size-5" />
              </button>
            )}
            <div className="aspect-square h-[min(70dvh,88vw)] rounded-xl bg-white">
              <img src={current.url} alt={current.alt} className="size-full object-contain p-6" />
            </div>
            {count > 1 && (
              <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${roundButton} absolute right-0 z-10`}>
                <ChevronRight aria-hidden className="size-5" />
              </button>
            )}
          </div>

          <ul className="flex justify-center gap-2 overflow-x-auto pb-1">
            {images.map((img, i) => (
              <li key={img.id}>
                <button
                  type="button"
                  onClick={() => onChange(i)}
                  aria-label={`Show image ${i + 1} of ${count}`}
                  aria-current={i === index}
                  className={`size-14 shrink-0 overflow-hidden rounded-md bg-white transition duration-160 ease-standard ${
                    i === index ? 'ring-2 ring-white' : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt="" className="size-full object-contain p-1" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  )
}