import { ArrowLeftRight, Globe, Landmark, PiggyBank } from 'lucide-react'
import type { CryptoInfo } from '@/types/api'

const ICONS = [Landmark, ArrowLeftRight, Globe, PiggyBank]

export function CryptoSection({ info }: { info: CryptoInfo }) {
  return (
    <section
      aria-labelledby="crypto-heading"
      className="relative overflow-hidden rounded-xl border border-line bg-card p-6 sm:p-10"
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(45% 70% at 0% 0%, color-mix(in srgb, var(--grad-from) 14%, transparent), transparent), radial-gradient(40% 60% at 100% 100%, color-mix(in srgb, var(--grad-to) 12%, transparent), transparent)',
        }}
      />

      <div className="relative">
        <h2 id="crypto-heading" className="text-display-md">
          {info.headline}
        </h2>
        <p className="mt-3 max-w-2xl text-body-lg text-muted">{info.subtext}</p>

        <ul aria-label="Accepted cryptocurrencies" className="mt-5 flex flex-wrap gap-2">
          {info.accepted_assets.map((coin) => (
            <li
              key={coin}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3.5 py-1.5 text-label-lg"
            >
              <span aria-hidden className="grid size-5 place-items-center rounded-full bg-violet-container text-label-sm text-white">
                {coin.charAt(0)}
              </span>
              {coin}
            </li>
          ))}
        </ul>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {info.points.map((point, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <li key={point.title} className="rounded-lg border border-line bg-bg p-5">
                <span aria-hidden className="grid size-10 place-items-center rounded-md bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-title-md">{point.title}</h3>
                <p className="mt-1 text-body-sm text-muted">{point.text}</p>
              </li>
            )
          })}
        </ul>

        <h3 className="mt-10 text-title-lg">How it works</h3>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {info.steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden
                className="grid size-9 shrink-0 place-items-center rounded-full bg-violet-container font-display text-title-md text-white"
              >
                {i + 1}
              </span>
              <div>
                <p className="text-title-md">{step.title}</p>
                <p className="mt-1 text-body-sm text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}