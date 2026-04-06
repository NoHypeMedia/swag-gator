import { z } from 'zod'
import { TRPCError } from '@trpc/server'
import { eq, and } from 'drizzle-orm'
import { router, publicProcedure, staffProcedure, superAdminProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { markets } from '../db/schema.js'

export const marketsRouter = router({
  list: publicProcedure
    .input(z.object({ activeOnly: z.boolean().optional().default(true) }).optional())
    .query(async ({ input }) => {
      const activeOnly = input?.activeOnly ?? true
      if (activeOnly) {
        return db.select().from(markets).where(eq(markets.isActive, true))
      }
      return db.select().from(markets)
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const [market] = await db
        .select()
        .from(markets)
        .where(eq(markets.slug, input.slug))
        .limit(1)

      if (!market) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Market not found.' })
      }

      return market
    }),

  getByStateAndTown: publicProcedure
    .input(z.object({ state: z.string(), town: z.string() }))
    .query(async ({ input }) => {
      const [market] = await db
        .select()
        .from(markets)
        .where(and(
          eq(markets.state, input.state.toLowerCase()),
          eq(markets.town, input.town.toLowerCase()),
        ))
        .limit(1)

      if (!market) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Market not found.' })
      }

      return market
    }),

  create: superAdminProcedure
    .input(z.object({
      name: z.string().min(1),
      state: z.string().min(1),
      town: z.string().min(1),
      slug: z.string().min(1),
      isActive: z.boolean().optional().default(true),
    }))
    .mutation(async ({ input }) => {
      const [result] = await db.insert(markets).values({
        name: input.name,
        state: input.state.toLowerCase(),
        town: input.town.toLowerCase(),
        slug: input.slug.toLowerCase(),
        isActive: input.isActive,
      })

      const id = (result as { insertId: number }).insertId
      const [market] = await db.select().from(markets).where(eq(markets.id, id)).limit(1)
      return market
    }),

  update: superAdminProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...updates } = input
      await db.update(markets).set(updates).where(eq(markets.id, id))
      const [market] = await db.select().from(markets).where(eq(markets.id, id)).limit(1)
      return market
    }),
})
