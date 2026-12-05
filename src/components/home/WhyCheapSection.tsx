import { motion } from 'motion/react'
import { ArrowRight, Globe, Package, PiggyBank } from 'lucide-react'
import type { WhyCheap } from '@/types/api'

const ICONS = [Package, Globe, PiggyBank]

export function WhyCheapSection({ info }: { info: WhyCheap }) {
  return (
    <section aria-labelledby="why-cheap-heading" className="rounded-xl border border-line bg-card p-6 sm:p-10">
      <h2 id="why-cheap-heading" className="text-display-md">
        {info.headline}
      </h2>
      <p className="mt-3 max-w-2xl text-body-lg text-muted">{info.subtext}</p>

      <div className="mt-8 space-y-4">
        <Chain label={info.typical.label} steps={info.typical.steps} />
        <Chain label={info.ours.label} steps={info.ours.steps} ours />
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {info.benefits.map((b, i) => {
          const Icon = ICONS[i % ICONS.length]
          return (
            <li key={b.title} className="rounded-lg border border-line bg-bg p-5">
              <span aria-hidden className="grid size-10 place-items-center rounded-md bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-title-md">{b.title}</h3>
              <p className="mt-1 text-body-sm text-muted">{b.text}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Chain({ label, steps, ours = false }: { label: string; steps: string[]; ours?: boolean }) {
  return (
    <div className={`rounded-lg border p-5 ${ours ? 'border-primary bg-primary/5' : 'border-line bg-bg'}`}>
      <p className={`text-label-md uppercase ${ours ? 'text-primary' : 'text-muted'}`}>{label}</p>
      <ol className="mt-3 flex flex-wrap items-center gap-2">
        {steps.map((step, i) => (
          <motion.li
            key={step}
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.24, delay: i * 0.08, ease: [0.2, 0, 0, 1] }}
          >
            <span
              className={`rounded-full px-4 py-2 text-label-lg ${
                ours ? 'bg-violet-container text-white' : 'border border-line bg-card'
              }`}
            >
              {step}
            </span>
            {i < steps.length - 1 && <ArrowRight aria-hidden className="size-4 text-subtle" />}
          </motion.li>
        ))}
      </ol>
    </div>
  )
}