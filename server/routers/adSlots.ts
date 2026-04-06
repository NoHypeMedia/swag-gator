import { z } from 'zod'
import { TRPCError } from '@trpc/server'
import { eq, and, desc } from 'drizzle-orm'
import { router, protectedProcedure, staffProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { adSlots } from '../db/schema.js'

export const adSlotsRouter = router({
  list: staffProcedure
    .input(z.object({
      marketId: z.number().optional(),
      status: z.enum(['active', 'inactive', 'expired']).optional(),
    }))
    .query(async ({ input }) => {
      const conditions = []
      if (input.marketId) conditions.push(eq(adSlots.marketId, input.marketId))
      if (input.status) conditions.push(eq(adSlots.status, input.status))

      if (conditions.length === 0) {
        return db.select().from(adSlots).orderBy(desc(adSlots.createdAt))
      }

      return db
        .select()
        .from(adSlots)
        .where(and(...conditions))
        .orderBy(desc(adSlots.createdAt))
    }),

  create: staffProcedure
    .input(z.object({
      marketId: z.number(),
      businessId: z.number().optional(),
      slotType: z.string().min(1),
      startDate: z.date(),
      endDate: z.date(),
      price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid price format'),
    }))
    .mutation(async ({ input }) => {
      // Stripe payment processing — NOT YET IMPLEMENTED
      const [result] = await db.insert(adSlots).values({
        marketId: input.marketId,
        businessId: input.businessId ?? null,
        slotType: input.slotType,
        startDate: input.startDate,
        endDate: input.endDate,
        price: input.price,
        status: 'inactive',
        stripePaymentId: null,
      })

      const id = (result as { insertId: number }).insertId
      const [slot] = await db.select().from(adSlots).where(eq(adSlots.id, id)).limit(1)
      return slot
    }),

  update: staffProcedure
    .input(z.object({
      id: z.number(),
      status: z.enum(['active', 'inactive', 'expired']).optional(),
      businessId: z.number().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...updates } = input
      await db.update(adSlots).set(updates).where(eq(adSlots.id, id))

      const [slot] = await db.select().from(adSlots).where(eq(adSlots.id, id)).limit(1)
      if (!slot) throw new TRPCError({ code: 'NOT_FOUND' })
      return slot
    }),
})
