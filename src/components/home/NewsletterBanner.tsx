import { useId, useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { subscribeNewsletter } from '@/api/newsletter'

export function NewsletterBanner() {
  const inputId = useId()
  const [email, setEmail] = useState('')
  const subscribe = useMutation({ mutationFn: subscribeNewsletter })

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!subscribe.isPending) subscribe.mutate(email.trim())
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative overflow-hidden rounded-xl bg-band px-6 py-12 text-white sm:px-12"
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(45% 100% at 0% 100%, color-mix(in srgb, var(--grad-from) 45%, transparent), transparent), radial-gradient(35% 80% at 100% 0%, color-mix(in srgb, var(--grad-to) 28%, transparent), transparent)',
        }}
      />

      <div className="relative grid items-center gap-8 md:grid-cols-2">
        <div>
          <h2 id="newsletter-heading" className="text-display-md">
            Get deals before everyone else
          </h2>
          <p className="mt-3 max-w-md text-body-lg text-white/80">
            Price drops, new arrivals and launch news, straight to your inbox.
          </p>
        </div>

        <div>
          {subscribe.isSuccess ? (
            <motion.div
              role="status"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
              className="flex items-start gap-4 rounded-lg bg-white/10 p-5"
            >
              <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink">
                <Check className="size-5" />
              </span>
              <div>
                <p className="text-title-md">Almost there!</p>
                <p className="mt-1 text-body-md text-white/80">Check your inbox and confirm your email to finish signing up.</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <label htmlFor={inputId} className="sr-only">
                Email address
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id={inputId}
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={subscribe.isError}
                  aria-describedby={subscribe.isError ? `${inputId}-error` : undefined}
                  placeholder="you@example.com"
                  className="h-12 flex-1 rounded-md border border-white/20 bg-white/10 px-4 text-body-md text-white placeholder:text-white/50"
                />
                <button
                  type="submit"
                  disabled={subscribe.isPending}
                  className="h-12 rounded-md bg-white px-6 text-label-lg text-ink transition duration-160 ease-standard hover:-translate-y-0.5 hover:shadow-lift active:scale-95 disabled:opacity-60"
                  
                >
                  {subscribe.isPending ? 'Subscribing…' : 'Subscribe'}
                </button>
              </div>
              {subscribe.isError && (
                <p id={`${inputId}-error`} role="alert" className="mt-2 text-label-md text-[#ffb2ba]">
                  {subscribe.error.message}
                </p>
              )}
              <p className="mt-3 text-body-sm text-white/60">No spam. Unsubscribe any time.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}