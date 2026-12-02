import { useState } from 'react'

export default function App() {
  const [dark, setDark] = useState(false)

  function toggle() {
    document.documentElement.classList.toggle('dark', !dark)
    setDark(!dark)
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-8 py-16">
      <header className="flex items-center justify-between">
        <h1 className="text-display-md">gadget website</h1>
        <button
          onClick={toggle}
          className="rounded-full border border-line bg-card px-4 py-2 text-label-lg"
        >
          {dark ? 'Light' : 'Dark'} mode
        </button>
      </header>

      <p className="max-w-xl text-body-lg text-muted">
        Unbelievable Gadgets. Unbeatable Prices.
      </p>

      <article className="w-80 rounded-xl border border-line bg-card p-5 shadow-card transition duration-160 ease-standard hover:-translate-y-0.5 hover:shadow-lift">
        <span className="rounded-full bg-coral px-2.5 py-1 text-label-md text-white">-18%</span>
        <div className="my-4 h-40 rounded-lg bg-surface-2" />
        <p className="text-label-md uppercase text-subtle">Samsung</p>
        <h2 className="text-title-lg">Galaxy S25 Ultra 512GB</h2>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <span className="font-display text-headline-md tabular-nums">
            $1,059 <s className="text-body-sm font-normal text-subtle">$1,299</s>
          </span>
          <button className="rounded-md bg-brand-gradient px-4 py-2 text-label-lg text-white">
            Quick Add
          </button>
        </div>
      </article>
    </main>
  )
}