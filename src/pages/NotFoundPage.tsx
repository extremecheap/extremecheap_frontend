import { Link } from 'react-router'

export function Component() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24 text-center">
      <p className="text-label-lg text-primary">404</p>
      <h1 className="mt-2 text-display-md">We could not find that page</h1>
      <Link to="/" className="mt-8 inline-block rounded-md bg-violet-container px-5 py-3 text-label-lg text-white">
        Back to home
      </Link>
    </section>
  )
}