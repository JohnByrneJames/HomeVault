import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client'
import { authMiddleware } from '../middleware/auth'

const roomRoutes = new Hono()
const prisma = new PrismaClient()

// Apply authentication to all room routes
roomRoutes.use('/*', authMiddleware)

// Get all rooms for user
roomRoutes.get('/', async (c) => {
    try {
        const payload = c.get('jwtPayload') as { sub: string }
        const rooms = await prisma.room.findMany({
            where: { userId: payload.sub },
            orderBy: { name: 'asc' }
        })
        return c.json(rooms)
    } catch (error) {
        console.error('Error fetching rooms:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

// Create a new room
roomRoutes.post('/', async (c) => {
    try {
        const payload = c.get('jwtPayload') as { sub: string }
        const { name } = await c.req.json()

        if (!name) return c.json({ error: 'Name is required' }, 400)

        const room = await prisma.room.create({
            data: { name, userId: payload.sub }
        })
        return c.json(room, 201)
    } catch (error) {
        console.error('Error creating room:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

export default roomRoutes
