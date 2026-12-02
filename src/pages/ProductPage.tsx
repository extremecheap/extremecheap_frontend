import { useParams } from 'react-router'

export function Component() {
  const { slug } = useParams()
  return (
    <section className="mx-auto max-w-7xl px-8 py-16">
      <h1 className="text-display-md">Product: {slug}</h1>
    </section>
  )
}