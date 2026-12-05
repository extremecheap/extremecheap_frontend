import { useRef, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const arrow =
  'absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-card/95 shadow-card backdrop-blur ' +
  'transition duration-160 ease-standard hover:border-primary active:scale-90 sm:grid'

/** A sideways scrolling row. Children must be <li> items with a fixed width and "snap-start shrink-0". */
export function ScrollRow({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null)
  const reduced = useReducedMotion()

  function scroll(direction: 1 | -1) {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className="relative">
      <button type="button" onClick={() => scroll(-1)} aria-label={`Scroll ${label} left`} className={`${arrow} -left-3`}>
        <ChevronLeft aria-hidden className="size-5" />
      </button>
      <ul
        ref={ref}
        aria-label={label}
                className="scrollbar-styled -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pt-2 pb-6"
      >
        {children}
      </ul>
      <button type="button" onClick={() => scroll(1)} aria-label={`Scroll ${label} right`} className={`${arrow} -right-3`}>
        <ChevronRight aria-hidden className="size-5" />
      </button>
    </div>
  )
}