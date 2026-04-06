import { z } from 'zod'
import { TRPCError } from '@trpc/server'
import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { router, publicProcedure, protectedProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { ltnUsers, passwordResetTokens } from '../db/schema.js'
import { signToken, setSessionCookie, clearSessionCookie } from '../middleware/auth.js'
import crypto from 'crypto'

export const authRouter = router({
  me: publicProcedure.query(({ ctx }) => {
    return ctx.user ?? null
  }),

  login: publicProcedure
    .input(z.object({
      email: z.string().email(),
      password: z.string().min(1),
    }))
    .mutation(async ({ input, ctx }) => {
      const [user] = await db
        .select()
        .from(ltnUsers)
        .where(eq(ltnUsers.email, input.email.toLowerCase()))
        .limit(1)

      if (!user) {
        throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Invalid email or password.' })
      }

      const valid = await bcrypt.compare(input.password, user.passwordHash)
      if (!valid) {
        throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Invalid email or password.' })
      }

      const authUser = { id: user.id, email: user.email, role: user.role }
      const token = signToken(authUser)
      setSessionCookie(ctx.res, token)

      return authUser
    }),

  register: publicProcedure
    .input(z.object({
      email: z.string().email(),
      password: z.string().min(8, 'Password must be at least 8 characters'),
    }))
    .mutation(async ({ input, ctx }) => {
      const email = input.email.toLowerCase()

      const [existing] = await db
        .select({ id: ltnUsers.id })
        .from(ltnUsers)
        .where(eq(ltnUsers.email, email))
        .limit(1)

      if (existing) {
        throw new TRPCError({ code: 'CONFLICT', message: 'An account with this email already exists.' })
      }

      const passwordHash = await bcrypt.hash(input.password, 12)

      const [result] = await db.insert(ltnUsers).values({
        email,
        passwordHash,
        role: 'business',
      })

      const userId = (result as { insertId: number }).insertId
      const authUser = { id: userId, email, role: 'business' as const }
      const token = signToken(authUser)
      setSessionCookie(ctx.res, token)

      return authUser
    }),

  logout: publicProcedure.mutation(({ ctx }) => {
    clearSessionCookie(ctx.res)
    return { success: true }
  }),

  forgotPassword: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input }) => {
      const email = input.email.toLowerCase()

      const [user] = await db
        .select({ id: ltnUsers.id })
        .from(ltnUsers)
        .where(eq(ltnUsers.email, email))
        .limit(1)

      // Always return success to prevent email enumeration
      if (!user) return { success: true }

      const token = crypto.randomBytes(32).toString('hex')
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000) // 1 hour

      await db.insert(passwordResetTokens).values({
        userId: user.id,
        token,
        expiresAt,
      })

      // TODO: send email — for now log to console
      console.log(`[PASSWORD RESET] token for ${email}: ${token}`)

      return { success: true }
    }),

  setPassword: publicProcedure
    .input(z.object({
      token: z.string(),
      password: z.string().min(8, 'Password must be at least 8 characters'),
    }))
    .mutation(async ({ input }) => {
      const [resetToken] = await db
        .select()
        .from(passwordResetTokens)
        .where(eq(passwordResetTokens.token, input.token))
        .limit(1)

      if (!resetToken || resetToken.usedAt || resetToken.expiresAt < new Date()) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'Invalid or expired reset token.' })
      }

      const passwordHash = await bcrypt.hash(input.password, 12)

      await Promise.all([
        db.update(ltnUsers)
          .set({ passwordHash })
          .where(eq(ltnUsers.id, resetToken.userId)),
        db.update(passwordResetTokens)
          .set({ usedAt: new Date() })
          .where(eq(passwordResetTokens.id, resetToken.id)),
      ])

      return { success: true }
    }),

  updatePassword: protectedProcedure
    .input(z.object({
      currentPassword: z.string(),
      newPassword: z.string().min(8),
    }))
    .mutation(async ({ input, ctx }) => {
      const [user] = await db
        .select()
        .from(ltnUsers)
        .where(eq(ltnUsers.id, ctx.user.id))
        .limit(1)

      if (!user) throw new TRPCError({ code: 'NOT_FOUND' })

      const valid = await bcrypt.compare(input.currentPassword, user.passwordHash)
      if (!valid) {
        throw new TRPCError({ code: 'UNAUTHORIZED', message: 'Current password is incorrect.' })
      }

      const passwordHash = await bcrypt.hash(input.newPassword, 12)
      await db.update(ltnUsers)
        .set({ passwordHash })
        .where(eq(ltnUsers.id, ctx.user.id))

      return { success: true }
    }),
})
