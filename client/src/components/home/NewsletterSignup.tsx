import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
})

type FormData = z.infer<typeof schema>

export function NewsletterSignup() {
  const [submitted, setSubmitted] = useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  function onSubmit(data: FormData) {
    // TODO: wire up to Beehiiv API — log to console for now
    console.log('[NEWSLETTER SIGNUP]', data.email)
    setSubmitted(true)
  }

  return (
    <section className="py-16 bg-white border-t border-gray-200">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand-mist)]">
          <Mail className="h-6 w-6 text-[var(--brand-blue)]" />
        </div>

        {submitted ? (
          <div className="space-y-3">
            <CheckCircle className="mx-auto h-10 w-10 text-emerald-500" />
            <h2 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">You're on the list!</h2>
            <p className="text-gray-500 text-sm">Thanks for signing up. We'll keep you posted on new markets and news.</p>
          </div>
        ) : (
          <>
            <h2 className="font-serif text-3xl font-bold text-[var(--brand-navy)]">
              Stay in the know
            </h2>
            <p className="mt-3 text-gray-500">
              Get updates when new communities launch and be the first to subscribe to your town's newsletter.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-sm mx-auto"
            >
              <div className="flex-1 space-y-1 text-left">
                <Label htmlFor="nl-email" className="sr-only">Email address</Label>
                <Input
                  id="nl-email"
                  type="email"
                  placeholder="your@email.com"
                  {...register('email')}
                />
                {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
              </div>
              <Button type="submit" variant="primary" disabled={isSubmitting} className="shrink-0">
                {isSubmitting ? 'Subscribing…' : 'Subscribe'}
              </Button>
            </form>
            <p className="mt-3 text-xs text-gray-400">No spam. Unsubscribe any time.</p>
          </>
        )}
      </div>
    </section>
  )
}
