import { z } from 'zod'
import { TRPCError } from '@trpc/server'
import { eq, and, desc } from 'drizzle-orm'
import { router, protectedProcedure, staffProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { ltnBusinesses } from '../db/schema.js'

export const businessesRouter = router({
  list: protectedProcedure
    .input(z.object({
      marketId: z.number().optional(),
      status: z.enum(['pending', 'active', 'suspended']).optional(),
    }))
    .query(async ({ input, ctx }) => {
      const conditions = []

      // Non-staff users can only see their own businesses
      if (ctx.user.role === 'business') {
        conditions.push(eq(ltnBusinesses.userId, ctx.user.id))
      }

      if (input.marketId) conditions.push(eq(ltnBusinesses.marketId, input.marketId))
      if (input.status) conditions.push(eq(ltnBusinesses.status, input.status))

      if (conditions.length === 0) {
        return db.select().from(ltnBusinesses).orderBy(desc(ltnBusinesses.createdAt))
      }

      return db
        .select()
        .from(ltnBusinesses)
        .where(and(...conditions))
        .orderBy(desc(ltnBusinesses.createdAt))
    }),

  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input, ctx }) => {
      const [business] = await db
        .select()
        .from(ltnBusinesses)
        .where(eq(ltnBusinesses.id, input.id))
        .limit(1)

      if (!business) throw new TRPCError({ code: 'NOT_FOUND' })

      // Enforce ownership for non-staff
      if (ctx.user.role === 'business' && business.userId !== ctx.user.id) {
        throw new TRPCError({ code: 'FORBIDDEN' })
      }

      return business
    }),

  create: protectedProcedure
    .input(z.object({
      marketId: z.number(),
      name: z.string().min(1).max(255),
      description: z.string().optional(),
      website: z.string().url().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      category: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const [result] = await db.insert(ltnBusinesses).values({
        userId: ctx.user.id,
        marketId: input.marketId,
        name: input.name,
        description: input.description ?? null,
        website: input.website ?? null,
        phone: input.phone ?? null,
        address: input.address ?? null,
        category: input.category ?? null,
        logoUrl: null,
        status: 'pending',
      })

      const id = (result as { insertId: number }).insertId
      const [business] = await db.select().from(ltnBusinesses).where(eq(ltnBusinesses.id, id)).limit(1)
      return business
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).max(255).optional(),
      description: z.string().optional(),
      website: z.string().url().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      category: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      const [existing] = await db
        .select()
        .from(ltnBusinesses)
        .where(eq(ltnBusinesses.id, input.id))
        .limit(1)

      if (!existing) throw new TRPCError({ code: 'NOT_FOUND' })

      if (ctx.user.role === 'business' && existing.userId !== ctx.user.id) {
        throw new TRPCError({ code: 'FORBIDDEN' })
      }

      const { id, ...updates } = input
      await db.update(ltnBusinesses).set(updates).where(eq(ltnBusinesses.id, id))

      const [business] = await db.select().from(ltnBusinesses).where(eq(ltnBusinesses.id, id)).limit(1)
      return business
    }),

  approve: staffProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.update(ltnBusinesses)
        .set({ status: 'active' })
        .where(eq(ltnBusinesses.id, input.id))

      const [business] = await db.select().from(ltnBusinesses).where(eq(ltnBusinesses.id, input.id)).limit(1)
      return business
    }),
})
