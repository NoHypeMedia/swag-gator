import { z } from 'zod'
import { TRPCError } from '@trpc/server'
import { eq, and, desc, like } from 'drizzle-orm'
import { router, staffProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { businesses } from '../db/schema.js'

export const crmRouter = router({
  listBusinesses: staffProcedure
    .input(z.object({
      marketId: z.number().optional(),
      search: z.string().optional(),
      limit: z.number().min(1).max(100).optional().default(50),
      offset: z.number().min(0).optional().default(0),
    }))
    .query(async ({ input }) => {
      const conditions = []
      if (input.marketId) conditions.push(eq(businesses.marketId, input.marketId))
      if (input.search) conditions.push(like(businesses.name, `%${input.search}%`))

      const query = db
        .select()
        .from(businesses)
        .orderBy(desc(businesses.createdAt))
        .limit(input.limit)
        .offset(input.offset)

      if (conditions.length > 0) {
        return query.where(and(...conditions))
      }

      return query
    }),

  getById: staffProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const [business] = await db
        .select()
        .from(businesses)
        .where(eq(businesses.id, input.id))
        .limit(1)

      if (!business) throw new TRPCError({ code: 'NOT_FOUND' })
      return business
    }),

  create: staffProcedure
    .input(z.object({
      marketId: z.number(),
      name: z.string().min(1).max(255),
      contactName: z.string().optional(),
      contactEmail: z.string().email().optional(),
      contactPhone: z.string().optional(),
      notes: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const [result] = await db.insert(businesses).values({
        marketId: input.marketId,
        name: input.name,
        contactName: input.contactName ?? null,
        contactEmail: input.contactEmail ?? null,
        contactPhone: input.contactPhone ?? null,
        notes: input.notes ?? null,
        ghlContactId: null,
      })

      const id = (result as { insertId: number }).insertId
      const [business] = await db.select().from(businesses).where(eq(businesses.id, id)).limit(1)
      return business
    }),

  update: staffProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).max(255).optional(),
      contactName: z.string().optional(),
      contactEmail: z.string().email().optional(),
      contactPhone: z.string().optional(),
      notes: z.string().optional(),
      ghlContactId: z.string().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...updates } = input
      await db.update(businesses).set(updates).where(eq(businesses.id, id))

      const [business] = await db.select().from(businesses).where(eq(businesses.id, id)).limit(1)
      if (!business) throw new TRPCError({ code: 'NOT_FOUND' })
      return business
    }),
})
