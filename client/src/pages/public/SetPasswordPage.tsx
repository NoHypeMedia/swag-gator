import { useLocation, useSearch } from 'wouter'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { trpc } from '@/lib/trpc'

const schema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

type FormData = z.infer<typeof schema>

export function SetPasswordPage() {
  const [, setLocation] = useLocation()
  const search = useSearch()
  const token = new URLSearchParams(search).get('token') ?? ''

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const setPassword = trpc.auth.setPassword.useMutation({
    onSuccess: () => setLocation('/login'),
    onError: (err) => setError('root', { message: err.message }),
  })

  if (!token) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-sm py-16 px-4 text-center">
          <p className="text-red-600 font-medium">Invalid or missing reset token.</p>
        </div>
      </PublicLayout>
    )
  }

  return (
    <PublicLayout>
      <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4">
        <div className="w-full max-w-sm space-y-8">
          <div>
            <h1 className="font-serif text-3xl font-bold text-[var(--brand-navy)]">Set new password</h1>
            <p className="mt-2 text-sm text-gray-500">Choose a strong password for your account.</p>
          </div>

          <form onSubmit={handleSubmit((d) => setPassword.mutate({ token, password: d.password }))} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="password">New password</Label>
              <Input id="password" type="password" placeholder="Min. 8 characters" {...register('password')} />
              {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword">Confirm new password</Label>
              <Input id="confirmPassword" type="password" placeholder="••••••••" {...register('confirmPassword')} />
              {errors.confirmPassword && <p className="text-xs text-red-600">{errors.confirmPassword.message}</p>}
            </div>
            {errors.root && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{errors.root.message}</p>
            )}
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Saving…' : 'Set password'}
            </Button>
          </form>
        </div>
      </div>
    </PublicLayout>
  )
}
