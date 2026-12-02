import { Link, useParams } from 'react-router'
import { CATEGORY_LABELS, isCategorySlug } from '@/lib/routes'
import { Component as NotFoundPage } from './NotFoundPage'

export function Component() {
  const { category, brandSlug } = useParams()
  if (!isCategorySlug(category) || !brandSlug) return <NotFoundPage />

  return (
    <section className="mx-auto max-w-7xl px-8 py-16">
      <p className="text-body-sm text-muted">
        <Link to="/" className="hover:text-fg">Home</Link> /{' '}
        <Link to={`/${category}`} className="hover:text-fg">{CATEGORY_LABELS[category]}</Link> / {brandSlug}
      </p>
      <h1 className="mt-4 text-display-md capitalize">{brandSlug}</h1>
    </section>
  )
}