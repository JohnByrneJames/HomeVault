import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { PrismaClient } from '@prisma/client'

import authRoutes from './routes/auth'
import itemRoutes from './routes/items'
import uploadRoutes from './routes/upload'
import categoryRoutes from './routes/categories'
import roomRoutes from './routes/rooms'
import { serveStatic } from '@hono/node-server/serve-static'

const app = new Hono()

// Middleware
app.use('/*', cors())

// Serve static uploads folder
app.use('/uploads/*', serveStatic({ root: './' }))

// Health check route
app.get('/', (c) => {
    return c.json({ message: 'HomeVault API is running' })
})

// Register routes
app.route('/auth', authRoutes)
app.route('/items', itemRoutes)
app.route('/upload', uploadRoutes)
app.route('/categories', categoryRoutes)
app.route('/rooms', roomRoutes)

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000

console.log(`Server is running on http://localhost:${port}`)

serve({
    fetch: app.fetch,
    port
})
