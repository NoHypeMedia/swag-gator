import { z } from 'zod'
import { TRPCError } from '@trpc/server'
import { eq, and, gte, desc } from 'drizzle-orm'
import { router, publicProcedure, protectedProcedure, staffProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { events } from '../db/schema.js'

export const eventsRouter = router({
  list: publicProcedure
    .input(z.object({
      marketId: z.number(),
      status: z.enum(['pending', 'approved', 'rejected']).optional().default('approved'),
      limit: z.number().min(1).max(100).optional().default(50),
      upcomingOnly: z.boolean().optional().default(true),
    }))
    .query(async ({ input }) => {
      const conditions = [
        eq(events.marketId, input.marketId),
        eq(events.status, input.status),
      ]

      if (input.upcomingOnly) {
        conditions.push(gte(events.startDate, new Date()))
      }

      return db
        .select()
        .from(events)
        .where(and(...conditions))
        .orderBy(events.startDate)
        .limit(input.limit)
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const [event] = await db
        .select()
        .from(events)
        .where(eq(events.id, input.id))
        .limit(1)

      if (!event) throw new TRPCError({ code: 'NOT_FOUND', message: 'Event not found.' })

      return event
    }),

  submit: publicProcedure
    .input(z.object({
      marketId: z.number(),
      title: z.string().min(1).max(255),
      description: z.string().optional(),
      startDate: z.date(),
      endDate: z.date().optional(),
      location: z.string().max(255).optional(),
      organizerName: z.string().max(255).optional(),
      organizerEmail: z.string().email().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      // Public submissions go to event_submissions, not directly to events
      // Staff can directly create approved events
      const [result] = await db.insert(events).values({
        marketId: input.marketId,
        title: input.title,
        description: input.description ?? null,
        startDate: input.startDate,
        endDate: input.endDate ?? null,
        location: input.location ?? null,
        organizerName: input.organizerName ?? null,
        organizerEmail: input.organizerEmail ?? null,
        status: 'pending',
        featured: false,
      })

      const id = (result as { insertId: number }).insertId
      const [event] = await db.select().from(events).where(eq(events.id, id)).limit(1)
      return event
    }),

  approve: staffProcedure
    .input(z.object({ id: z.number(), featured: z.boolean().optional().default(false) }))
    .mutation(async ({ input }) => {
      await db.update(events)
        .set({ status: 'approved', featured: input.featured })
        .where(eq(events.id, input.id))

      const [event] = await db.select().from(events).where(eq(events.id, input.id)).limit(1)
      return event
    }),

  reject: staffProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      await db.update(events)
        .set({ status: 'rejected' })
        .where(eq(events.id, input.id))

      const [event] = await db.select().from(events).where(eq(events.id, input.id)).limit(1)
      return event
    }),

  listPending: staffProcedure
    .input(z.object({ marketId: z.number().optional() }))
    .query(async ({ input }) => {
      const conditions = [eq(events.status, 'pending')]
      if (input.marketId) conditions.push(eq(events.marketId, input.marketId))

      return db
        .select()
        .from(events)
        .where(and(...conditions))
        .orderBy(desc(events.createdAt))
    }),
})
