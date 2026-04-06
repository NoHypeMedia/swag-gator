import 'dotenv/config'
import express from 'express'
import cookieParser from 'cookie-parser'
import { createExpressMiddleware } from '@trpc/server/adapters/express'
import { appRouter } from './routers.js'
import { createContext } from './middleware/auth.js'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()

app.use(cookieParser())
app.use(express.json())

// tRPC API
app.use(
  '/trpc',
  createExpressMiddleware({
    router: appRouter,
    createContext,
  }),
)

// Serve Vite build in production
if (process.env.NODE_ENV === 'production') {
  const clientDist = path.resolve(__dirname, '../client')
  app.use(express.static(clientDist))
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'))
  })
}

const PORT = Number(process.env.PORT ?? 3001)

app.listen(PORT, () => {
  console.log(`[server] Listening on http://localhost:${PORT}`)
  console.log(`[server] tRPC available at http://localhost:${PORT}/trpc`)
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[server] Vite dev server expected at http://localhost:5173`)
  }
})
