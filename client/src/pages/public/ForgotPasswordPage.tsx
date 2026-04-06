import { useState } from 'react'
import { Link } from 'wouter'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { trpc } from '@/lib/trpc'
import { CheckCircle } from 'lucide-react'

const schema = z.object({ email: z.string().email('Enter a valid email address') })
type FormData = z.infer<typeof schema>

export function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const forgotPassword = trpc.auth.forgotPassword.useMutation({
    onSuccess: () => setSent(true),
  })

  if (sent) {
    return (
      <PublicLayout>
        <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4">
          <div className="text-center max-w-sm space-y-4">
            <CheckCircle className="mx-auto h-12 w-12 text-emerald-500" />
            <h1 className="font-serif text-2xl font-bold text-[var(--brand-navy)]">Check your email</h1>
            <p className="text-gray-600 text-sm">If an account exists for that email, we've sent password reset instructions.</p>
            <Link href="/login" className="text-[var(--brand-blue)] hover:underline text-sm">Back to sign in</Link>
          </div>
        </div>
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4">
        <div className="w-full max-w-sm space-y-8">
          <div>
            <h1 className="font-serif text-3xl font-bold text-[var(--brand-navy)]">Forgot password</h1>
            <p className="mt-2 text-sm text-gray-500">Enter your email and we'll send a reset link.</p>
          </div>

          <form onSubmit={handleSubmit((d) => forgotPassword.mutate(d))} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
              {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send reset link'}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500">
            <Link href="/login" className="text-[var(--brand-blue)] hover:underline">Back to sign in</Link>
          </p>
        </div>
      </div>
    </PublicLayout>
  )
}
