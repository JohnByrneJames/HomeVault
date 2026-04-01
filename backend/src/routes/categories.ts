import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client'
import { authMiddleware } from '../middleware/auth'

const categoryRoutes = new Hono()
const prisma = new PrismaClient()

// Apply authentication to all category routes
categoryRoutes.use('/*', authMiddleware)

// Get all categories for user
categoryRoutes.get('/', async (c) => {
    try {
        const payload = c.get('jwtPayload') as { sub: string }
        const categories = await prisma.category.findMany({
            where: { userId: payload.sub },
            orderBy: { name: 'asc' }
        })
        return c.json(categories)
    } catch (error) {
        console.error('Error fetching categories:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

// Create a new category
categoryRoutes.post('/', async (c) => {
    try {
        const payload = c.get('jwtPayload') as { sub: string }
        const { name } = await c.req.json()

        if (!name) return c.json({ error: 'Name is required' }, 400)

        const category = await prisma.category.create({
            data: { name, userId: payload.sub }
        })
        return c.json(category, 201)
    } catch (error) {
        console.error('Error creating category:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

export default categoryRoutes
