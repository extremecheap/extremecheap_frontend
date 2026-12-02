export default function ComingSoonPage({ title }: { title: string }) {
  return (
    <section className="mx-auto max-w-7xl px-8 py-16">
      <h1 className="text-display-md">{title}</h1>
      <p className="mt-2 text-body-lg text-muted">Coming soon.</p>
    </section>
  )
}