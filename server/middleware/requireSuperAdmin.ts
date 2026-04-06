import { TRPCError } from '@trpc/server'
import type { Context } from './auth.js'

export function requireSuperAdmin(ctx: Context): asserts ctx is Context & { user: NonNullable<Context['user']> } {
  if (!ctx.user) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Authentication required.' })
  }
  if (ctx.user.role !== 'superadmin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Superadmin access required.' })
  }
}
