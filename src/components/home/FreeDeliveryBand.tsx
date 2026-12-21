import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight, Truck } from 'lucide-react'
import type { DeliveryInfo } from '@/types/api'

export function FreeDeliveryBand({ info }: { info: DeliveryInfo }) {
  return (
    <section
      aria-labelledby="delivery-heading"
      className="relative overflow-hidden rounded-xl bg-band px-6 py-12 text-white sm:px-12"
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(50% 120% at 88% 50%, color-mix(in srgb, var(--grad-from) 50%, transparent), transparent), radial-gradient(40% 80% at 100% 100%, color-mix(in srgb, var(--grad-to) 32%, transparent), transparent)',
        }}
      />

      <div className="relative grid items-center gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <h2 id="delivery-heading" className="text-display-md">
            {info.headline}
          </h2>
          <p className="mt-3 max-w-lg text-body-lg text-white/80">{info.subtext}</p>
          <Link
            to="/phones"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-label-lg text-ink transition duration-160 ease-standard hover:-translate-y-0.5 hover:shadow-lift active:scale-95"
          >
            Start shopping
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>

        {/* Decorative: a truck gently driving along a road */}
        <div aria-hidden className="relative h-32">
          <span className="absolute right-0 bottom-3 left-0 h-0.5 rounded-full bg-white/25" />
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute left-6 h-0.5 rounded-full bg-white/40"
              style={{ top: `${28 + i * 16}%`, width: `${28 - i * 6}%` }}
              animate={{ x: [0, 28, 0], opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.25 }}
            />
          ))}
          <motion.div
            className="absolute right-12 bottom-5"
            animate={{ x: [-16, 16, -16] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Truck className="size-20 text-white" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}