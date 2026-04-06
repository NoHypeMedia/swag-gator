import { z } from 'zod'
import { eq, and, desc } from 'drizzle-orm'
import { router, protectedProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { ltnBusinesses, events, spotlights } from '../db/schema.js'

export const dashboardRouter = router({
  myBusinesses: protectedProcedure.query(async ({ ctx }) => {
    return db
      .select()
      .from(ltnBusinesses)
      .where(eq(ltnBusinesses.userId, ctx.user.id))
      .orderBy(desc(ltnBusinesses.createdAt))
  }),

  mySubmissions: protectedProcedure
    .input(z.object({
      type: z.enum(['events', 'spotlights', 'all']).optional().default('all'),
    }))
    .query(async ({ input, ctx }) => {
      const result: { events: typeof events.$inferSelect[]; spotlights: typeof spotlights.$inferSelect[] } = {
        events: [],
        spotlights: [],
      }

      if (input.type === 'events' || input.type === 'all') {
        result.events = await db
          .select()
          .from(events)
          .where(eq(events.organizerEmail, ''))  // placeholder — real impl ties to userId
          .orderBy(desc(events.createdAt))
          .limit(20)
      }

      if (input.type === 'spotlights' || input.type === 'all') {
        // Get spotlights linked to user's businesses
        const businesses = await db
          .select({ id: ltnBusinesses.id })
          .from(ltnBusinesses)
          .where(eq(ltnBusinesses.userId, ctx.user.id))

        if (businesses.length > 0) {
          const businessIds = businesses.map((b) => b.id)
          result.spotlights = await db
            .select()
            .from(spotlights)
            .where(eq(spotlights.businessId, businessIds[0])) // simplified for scaffold
            .orderBy(desc(spotlights.createdAt))
            .limit(20)
        }
      }

      return result
    }),

  overview: protectedProcedure.query(async ({ ctx }) => {
    const myBusinesses = await db
      .select({ id: ltnBusinesses.id, name: ltnBusinesses.name, status: ltnBusinesses.status, marketId: ltnBusinesses.marketId })
      .from(ltnBusinesses)
      .where(eq(ltnBusinesses.userId, ctx.user.id))
      .orderBy(desc(ltnBusinesses.createdAt))

    return {
      businesses: myBusinesses,
      user: ctx.user,
    }
  }),
})
