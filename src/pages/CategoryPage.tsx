import { useParams } from 'react-router'
import { CATEGORY_LABELS, isCategorySlug } from '@/lib/routes'
import { Component as NotFoundPage } from './NotFoundPage'

export function Component() {
  const { category } = useParams()
  if (!isCategorySlug(category)) return <NotFoundPage />

  return (
    <section className="mx-auto max-w-7xl px-8 py-16">
      <h1 className="text-display-md">{CATEGORY_LABELS[category]}</h1>
      <p className="mt-2 text-body-lg text-muted">Choose your brand</p>
    </section>
  )
}