import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Flame, Pause, Play } from 'lucide-react'
import type { HotSlide, HotTheme } from '@/types/api'
import { formatMoney } from '@/lib/format'
import { Skeleton } from '@/components/ui/Skeleton'

const SLIDE_MS = 6000
const HEX = /^#[0-9a-f]{6}$/i
const safe = (value: string, fallback: string) => (HEX.test(value) ? value : fallback)

/** Theme values come from the backend, so only valid hex colours are used. */
function themeStyles(t: HotTheme) {
  const stops = t.gradient.filter((c) => HEX.test(c))
  return {
    background: `linear-gradient(120deg, ${(stops.length >= 2 ? stops : ['#0b0b10', '#2a2a36']).join(', ')})`,
    text: safe(t.text_color, '#ffffff'),
    accent: safe(t.accent, '#ffffff'),
    buttonText: safe(t.button_text, '#0b0b10'),
  }
}

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -48 }),
}

const control =
  'grid size-10 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition duration-160 ease-standard hover:bg-black/55 active:scale-90'

export function HotNow({ slides }: { slides: HotSlide[] }) {
  const reduced = useReducedMotion()
  const [state, setState] = useState({ index: 0, dir: 1 })
  const [userPaused, setUserPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const count = slides.length
  if (count === 0) return null

  const index = Math.min(state.index, count - 1)
  const slide = slides[index]
  const playing = !reduced && !userPaused && count > 1
  const halted = hovered || focused

  const next = () => setState((s) => ({ index: (s.index + 1) % count, dir: 1 }))
  const prev = () => setState((s) => ({ index: (s.index - 1 + count) % count, dir: -1 }))
  const jump = (i: number) => setState((s) => ({ index: i, dir: i >= s.index ? 1 : -1 }))

  // The progress line under the active title drives autoplay: when its animation ends, go to the next slide.
  const progressStyle = playing
    ? { animation: `progress ${SLIDE_MS}ms linear forwards`, animationPlayState: halted ? ('paused' as const) : ('running' as const) }
    : { transform: 'scaleX(1)' }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Hot right now"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
      }}
    >
      <h2 className="flex items-center gap-2 text-headline-lg">
        <Flame aria-hidden className="size-7 text-coral" />
        Hot right now
      </h2>

      <div className="relative mt-6 h-[38rem] overflow-hidden rounded-xl sm:h-[34rem] lg:h-[32.5rem]">
        <AnimatePresence initial={false} custom={state.dir}>
          <SlideView
            key={slide.id}
            slide={slide}
            label={`${index + 1} of ${count}`}
            dir={state.dir}
            live={!playing || halted}
            onSwipe={(offset) => {
              if (offset < -60) next()
              else if (offset > 60) prev()
            }}
          />
        </AnimatePresence>

        {count > 1 && (
          <div className="absolute right-4 bottom-4 z-10 flex gap-2">
            <button type="button" onClick={prev} aria-label="Previous slide" className={control}>
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? 'Start automatic slide show' : 'Pause automatic slide show'}
              className={control}
            >
              {userPaused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
            </button>
            <button type="button" onClick={next} aria-label="Next slide" className={control}>
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        )}
      </div>

      {count > 1 && (
        <ul className="mt-4 grid auto-cols-fr grid-flow-col gap-2 sm:gap-4">
          {slides.map((s, i) => {
            const on = i === index
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => jump(i)}
                  aria-label={`Show slide ${i + 1}: ${s.title}`}
                  aria-current={on}
                  className="group block w-full py-2 text-left"
                >
                  <span className="relative block h-0.5 overflow-hidden rounded-full bg-line">
                    {on && (
                      <span
                        key={index}
                        className="absolute inset-0 origin-left bg-primary"
                        style={progressStyle}
                        onAnimationEnd={playing ? next : undefined}
                      />
                    )}
                  </span>
                  <span
                    className={`mt-2 hidden truncate text-label-md transition-colors duration-160 ease-standard md:block ${
                      on ? 'text-fg' : 'text-muted group-hover:text-fg'
                    }`}
                  >
                    {s.title}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

function SlideView({
  slide,
  label,
  dir,
  live,
  onSwipe,
}: {
  slide: HotSlide
  label: string
  dir: number
  live: boolean
  onSwipe: (offsetX: number) => void
}) {
  const t = themeStyles(slide.theme)
  const { product } = slide
  const percent = product?.discount?.percent

  return (
    <motion.div
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      aria-live={live ? 'polite' : 'off'}
      custom={dir}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={(_, info) => onSwipe(info.offset.x)}
      className="absolute inset-0 grid touch-pan-y grid-rows-[auto_minmax(0,1fr)] gap-4 p-6 sm:p-10 md:grid-cols-2 md:grid-rows-1"
      style={{ backgroundImage: t.background, color: t.text }}
    >
      <div className="flex flex-col items-start justify-center">
        <p
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-label-md uppercase"
          style={{ backgroundColor: `${t.accent}26`, color: t.accent }}
        >
          <Flame aria-hidden className="size-3.5" />
          {slide.badge}
        </p>

        <h3 className="mt-4 text-display-md">{slide.title}</h3>
        <p className="mt-2 max-w-md text-body-lg opacity-85">{slide.tagline}</p>

        {slide.highlights.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {slide.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full px-3 py-1 text-label-md"
                style={{ backgroundColor: `color-mix(in srgb, ${t.text} 14%, transparent)` }}
              >
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          {product && (
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-display text-headline-md tabular-nums">{formatMoney(product.price)}</span>
              {product.compare_at_price && (
                <s className="text-body-md tabular-nums opacity-70">
                  <span className="sr-only">Was </span>
                  {formatMoney(product.compare_at_price)}
                </s>
              )}
              {percent ? (
                <span className="rounded-full bg-coral px-2.5 py-0.5 text-label-md text-white tabular-nums">-{percent}%</span>
              ) : null}
            </p>
          )}
          <Link
            to={slide.cta.to}
            className="rounded-md px-6 py-3 text-label-lg transition duration-160 ease-standard hover:-translate-y-0.5 hover:shadow-lift active:scale-95"
            style={{ backgroundColor: t.accent, color: t.buttonText }}
          >
            {slide.cta.label}
          </Link>
        </div>
      </div>

      <div className="relative min-h-0">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ backgroundImage: `radial-gradient(circle at 50% 50%, ${t.accent}55 0%, transparent 62%)` }}
        />
        <img
          src={slide.image.url}
          alt=""
          draggable={false}
          className="absolute inset-0 size-full object-contain drop-shadow-2xl select-none"
        />
      </div>
    </motion.div>
  )
}

export function HotNowSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading hot products">
      <Skeleton className="h-9 w-56" />
      <Skeleton className="mt-6 h-[38rem] rounded-xl sm:h-[34rem] lg:h-[32.5rem]" />
    </div>
  )
}