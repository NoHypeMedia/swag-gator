import { initTRPC, TRPCError } from '@trpc/server'
import superjson from 'superjson'
import type { Context } from './middleware/auth.js'

export type { Context }

const t = initTRPC.context<Context>().create({
  transformer: superjson,
  errorFormatter({ shape }) {
    return shape
  },
})

export const router = t.router
export const middleware = t.middleware

// Public — no auth required
export const publicProcedure = t.procedure

// Any authenticated user
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'You must be logged in.' })
  }
  return next({ ctx: { ...ctx, user: ctx.user } })
})

// Staff or superadmin
export const staffProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'You must be logged in.' })
  }
  if (ctx.user.role !== 'staff' && ctx.user.role !== 'superadmin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Staff access required.' })
  }
  return next({ ctx: { ...ctx, user: ctx.user } })
})

// Superadmin only
export const superAdminProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ code: 'UNAUTHORIZED', message: 'You must be logged in.' })
  }
  if (ctx.user.role !== 'superadmin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Superadmin access required.' })
  }
  return next({ ctx: { ...ctx, user: ctx.user } })
})
