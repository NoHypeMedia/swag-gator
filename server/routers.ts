import { router } from './trpc.js'
import { authRouter } from './routers/auth.js'
import { marketsRouter } from './routers/markets.js'
import { eventsRouter } from './routers/events.js'
import { spotlightsRouter } from './routers/spotlights.js'
import { businessesRouter } from './routers/businesses.js'
import { adSlotsRouter } from './routers/adSlots.js'
import { staffRouter } from './routers/staff.js'
import { adminRouter } from './routers/admin.js'
import { dashboardRouter } from './routers/dashboard.js'
import { crmRouter } from './routers/crm.js'

export const appRouter = router({
  auth: authRouter,
  markets: marketsRouter,
  events: eventsRouter,
  spotlights: spotlightsRouter,
  businesses: businessesRouter,
  adSlots: adSlotsRouter,
  staff: staffRouter,
  admin: adminRouter,
  dashboard: dashboardRouter,
  crm: crmRouter,
})

export type AppRouter = typeof appRouter
