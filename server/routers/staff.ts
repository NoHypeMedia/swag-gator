import { z } from 'zod'
import { TRPCError } from '@trpc/server'
import { eq, and, desc } from 'drizzle-orm'
import { router, superAdminProcedure, staffProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { ltnUsers, staffPublications } from '../db/schema.js'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'

export const staffRouter = router({
  listStaff: staffProcedure.query(async () => {
    return db
      .select({
        id: ltnUsers.id,
        email: ltnUsers.email,
        role: ltnUsers.role,
        createdAt: ltnUsers.createdAt,
      })
      .from(ltnUsers)
      .where(eq(ltnUsers.role, 'staff'))
      .orderBy(desc(ltnUsers.createdAt))
  }),

  inviteStaff: superAdminProcedure
    .input(z.object({
      email: z.string().email(),
      marketIds: z.array(z.number()).optional().default([]),
    }))
    .mutation(async ({ input }) => {
      const email = input.email.toLowerCase()

      const [existing] = await db
        .select({ id: ltnUsers.id })
        .from(ltnUsers)
        .where(eq(ltnUsers.email, email))
        .limit(1)

      if (existing) {
        throw new TRPCError({ code: 'CONFLICT', message: 'A user with this email already exists.' })
      }

      // Create staff account with temp password — user must use set-password
      const tempPassword = crypto.randomBytes(16).toString('hex')
      const passwordHash = await bcrypt.hash(tempPassword, 12)

      const [result] = await db.insert(ltnUsers).values({
        email,
        passwordHash,
        role: 'staff',
      })

      const userId = (result as { insertId: number }).insertId

      if (input.marketIds.length > 0) {
        await db.insert(staffPublications).values(
          input.marketIds.map((marketId) => ({ userId, marketId, role: 'editor' as const })),
        )
      }

      // TODO: send invite email — log to console for now
      console.log(`[STAFF INVITE] Invited staff: ${email}`)

      return { success: true, userId }
    }),

  assignMarket: superAdminProcedure
    .input(z.object({
      userId: z.number(),
      marketId: z.number(),
      role: z.enum(['editor', 'viewer']).default('editor'),
    }))
    .mutation(async ({ input }) => {
      const [existing] = await db
        .select()
        .from(staffPublications)
        .where(and(
          eq(staffPublications.userId, input.userId),
          eq(staffPublications.marketId, input.marketId),
        ))
        .limit(1)

      if (existing) {
        await db.update(staffPublications)
          .set({ role: input.role })
          .where(eq(staffPublications.id, existing.id))
      } else {
        await db.insert(staffPublications).values({
          userId: input.userId,
          marketId: input.marketId,
          role: input.role,
        })
      }

      return { success: true }
    }),

  listAssignments: staffProcedure
    .input(z.object({ userId: z.number().optional() }))
    .query(async ({ input, ctx }) => {
      const targetUserId = input.userId ?? ctx.user.id
      return db
        .select()
        .from(staffPublications)
        .where(eq(staffPublications.userId, targetUserId))
    }),
})
