import { z } from 'zod'
import { TRPCError } from '@trpc/server'
import { eq, and, desc, lte } from 'drizzle-orm'
import { router, publicProcedure, protectedProcedure, staffProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { spotlights } from '../db/schema.js'

export const spotlightsRouter = router({
  list: publicProcedure
    .input(z.object({
      marketId: z.number(),
      status: z.enum(['pending', 'approved', 'rejected']).optional().default('approved'),
      limit: z.number().min(1).max(50).optional().default(10),
    }))
    .query(async ({ input }) => {
      return db
        .select()
        .from(spotlights)
        .where(and(
          eq(spotlights.marketId, input.marketId),
          eq(spotlights.status, input.status),
        ))
        .orderBy(desc(spotlights.publishAt))
        .limit(input.limit)
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const [spotlight] = await db
        .select()
        .from(spotlights)
        .where(eq(spotlights.id, input.id))
        .limit(1)

      if (!spotlight) throw new TRPCError({ code: 'NOT_FOUND', message: 'Spotlight not found.' })

      return spotlight
    }),

  submit: protectedProcedure
    .input(z.object({
      marketId: z.number(),
      businessId: z.number().optional(),
      title: z.string().min(1).max(255),
      body: z.string().min(1),
      imageUrl: z.string().url().optional(),
      ctaText: z.string().max(100).optional(),
      ctaUrl: z.string().url().optional(),
    }))
    .mutation(async ({ input }) => {
      const [result] = await db.insert(spotlights).values({
        marketId: input.marketId,
        businessId: input.businessId ?? null,
        title: input.title,
        body: input.body,
        imageUrl: input.imageUrl ?? null,
        ctaText: input.ctaText ?? null,
        ctaUrl: input.ctaUrl ?? null,
        status: 'pending',
        publishAt: null,
      })

      const id = (result as { insertId: number }).insertId
      const [spotlight] = await db.select().from(spotlights).where(eq(spotlights.id, id)).limit(1)
      return spotlight
    }),

  approve: staffProcedure
    .input(z.object({
      id: z.number(),
      publishAt: z.date().optional(),
    }))
    .mutation(async ({ input }) => {
      await db.update(spotlights)
        .set({ status: 'approved', publishAt: input.publishAt ?? new Date() })
        .where(eq(spotlights.id, input.id))

      const [spotlight] = await db.select().from(spotlights).where(eq(spotlights.id, input.id)).limit(1)
      return spotlight
    }),

  reject: staffProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.update(spotlights)
        .set({ status: 'rejected' })
        .where(eq(spotlights.id, input.id))

      const [spotlight] = await db.select().from(spotlights).where(eq(spotlights.id, input.id)).limit(1)
      return spotlight
    }),

  listPending: staffProcedure
    .input(z.object({ marketId: z.number().optional() }))
    .query(async ({ input }) => {
      const conditions = [eq(spotlights.status, 'pending')]
      if (input.marketId) conditions.push(eq(spotlights.marketId, input.marketId))

      return db
        .select()
        .from(spotlights)
        .where(and(...conditions))
        .orderBy(desc(spotlights.createdAt))
    }),
})
