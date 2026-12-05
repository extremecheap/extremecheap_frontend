import type { KeyboardEvent } from 'react'

export interface PillTab<T extends string> {
  id: T
  label: string
}

interface Props<T extends string> {
  tabs: PillTab<T>[]
  value: T
  onChange: (id: T) => void
  /** The id of the tab panel. The panel needs role="tabpanel", this id, and aria-labelledby={tabDomId(panelId, value)}. */
  panelId: string
  label: string
}

export const tabDomId = (panelId: string, id: string) => `${panelId}-tab-${id}`

export function PillTabs<T extends string>({ tabs, value, onChange, panelId, label }: Props<T>) {
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const i = tabs.findIndex((t) => t.id === value)
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    else return
    e.preventDefault()
    onChange(tabs[next].id)
    document.getElementById(tabDomId(panelId, tabs[next].id))?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="inline-flex max-w-full overflow-x-auto rounded-full border border-line bg-card p-1"
    >
      {tabs.map((tab) => {
        const on = tab.id === value
        return (
          <button
            key={tab.id}
            id={tabDomId(panelId, tab.id)}
            role="tab"
            type="button"
            aria-selected={on}
            aria-controls={panelId}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={[
              'shrink-0 rounded-full px-4 py-2 text-label-lg whitespace-nowrap transition duration-160 ease-standard',
              on ? 'bg-violet-container text-white' : 'text-muted hover:text-fg',
            ].join(' ')}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}