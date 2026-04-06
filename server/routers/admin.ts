import { z } from 'zod'
import { eq } from 'drizzle-orm'
import { router, superAdminProcedure } from '../trpc.js'
import { db } from '../db/index.js'
import { markets } from '../db/schema.js'
import { slugify } from '../../shared/utils.js'

export const adminRouter = router({
  listPublications: superAdminProcedure.query(async () => {
    return db.select().from(markets).orderBy(markets.state, markets.town)
  }),

  createPublication: superAdminProcedure
    .input(z.object({
      name: z.string().min(1).max(255),
      state: z.string().min(1).max(100),
      town: z.string().min(1).max(100),
      isActive: z.boolean().optional().default(false),
    }))
    .mutation(async ({ input }) => {
      const slug = `${slugify(input.state)}-${slugify(input.town)}`

      const [result] = await db.insert(markets).values({
        name: input.name,
        state: input.state.toLowerCase(),
        town: input.town.toLowerCase(),
        slug,
        isActive: input.isActive,
      })

      const id = (result as { insertId: number }).insertId
      const [market] = await db.select().from(markets).where(eq(markets.id, id)).limit(1)
      return market
    }),

  updatePublication: superAdminProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).max(255).optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ input }) => {
      const { id, ...updates } = input
      await db.update(markets).set(updates).where(eq(markets.id, id))

      const [market] = await db.select().from(markets).where(eq(markets.id, id)).limit(1)
      return market
    }),

  getPublication: superAdminProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const [market] = await db
        .select()
        .from(markets)
        .where(eq(markets.id, input.id))
        .limit(1)
      return market ?? null
    }),
})
