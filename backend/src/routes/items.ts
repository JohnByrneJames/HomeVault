import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client'
import { authMiddleware } from '../middleware/auth'

const itemRoutes = new Hono()
const prisma = new PrismaClient()

// Apply authentication to all item routes
itemRoutes.use('/*', authMiddleware)

// Get all items for the authenticated user
itemRoutes.get('/', async (c) => {
    try {
        const payload = c.get('jwtPayload') as { sub: string }
        const userId = payload.sub

        const items = await prisma.item.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            include: { category: true, room: true }
        })

        return c.json(items)
    } catch (error) {
        console.error('Error fetching items:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

// Create a new item
itemRoutes.post('/', async (c) => {
    try {
        const payload = c.get('jwtPayload') as { sub: string }
        const userId = payload.sub

        const body = await c.req.json()
        const {
            name, price, notes, serialNumber, purchaseDate,
            purchaseLocation, warrantyExpiry, condition,
            imageUrl, estimatedValue, categoryId, roomId
        } = body

        if (!name || price === undefined) {
            return c.json({ error: 'Name and price are required' }, 400)
        }

        const safeDate = (d: string | Date | null | undefined) => d ? new Date(d) : undefined;

        const newItem = await prisma.item.create({
            data: {
                name,
                price: parseFloat(price.toString()),
                notes,
                serialNumber,
                purchaseDate: safeDate(purchaseDate),
                purchaseLocation,
                warrantyExpiry: safeDate(warrantyExpiry),
                condition,
                imageUrl,
                estimatedValue: estimatedValue ? parseFloat(estimatedValue.toString()) : undefined,
                categoryId: categoryId || undefined,
                roomId: roomId || undefined,
                userId
            },
            include: { category: true, room: true } // Return populated relationship
        })

        return c.json(newItem, 201)
    } catch (error) {
        console.error('Error creating item:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

// Update an existing item
itemRoutes.put('/:id', async (c) => {
    try {
        const payload = c.get('jwtPayload') as { sub: string }
        const userId = payload.sub
        const itemId = c.req.param('id')

        const body = await c.req.json()
        const {
            name, price, notes, serialNumber, purchaseDate,
            purchaseLocation, warrantyExpiry, condition,
            imageUrl, estimatedValue, categoryId, roomId
        } = body

        // Ensure item belongs to user before updating
        const existingItem = await prisma.item.findUnique({
            where: { id: itemId }
        })

        if (!existingItem) {
            return c.json({ error: 'Item not found' }, 404)
        }

        if (existingItem.userId !== userId) {
            return c.json({ error: 'Unauthorized' }, 403)
        }

        const safeDate = (d: string | Date | null | undefined) => d ? new Date(d) : undefined;

        const updatedItem = await prisma.item.update({
            where: { id: itemId },
            data: {
                name: name !== undefined ? name : undefined,
                price: price !== undefined ? parseFloat(price.toString()) : undefined,
                notes: notes !== undefined ? notes : undefined,
                serialNumber: serialNumber !== undefined ? serialNumber : undefined,
                purchaseDate: purchaseDate !== undefined ? safeDate(purchaseDate) : undefined,
                purchaseLocation: purchaseLocation !== undefined ? purchaseLocation : undefined,
                warrantyExpiry: warrantyExpiry !== undefined ? safeDate(warrantyExpiry) : undefined,
                condition: condition !== undefined ? condition : undefined,
                imageUrl: imageUrl !== undefined ? imageUrl : undefined,
                estimatedValue: estimatedValue !== undefined ? parseFloat(estimatedValue.toString()) : undefined,
                categoryId: categoryId !== undefined ? (categoryId || null) : undefined,
                roomId: roomId !== undefined ? (roomId || null) : undefined
            },
            include: { category: true, room: true }
        })

        return c.json(updatedItem)
    } catch (error) {
        console.error('Error updating item:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

// Delete an item
itemRoutes.delete('/:id', async (c) => {
    try {
        const payload = c.get('jwtPayload') as { sub: string }
        const userId = payload.sub
        const itemId = c.req.param('id')

        // Ensure item belongs to user before deleting
        const existingItem = await prisma.item.findUnique({
            where: { id: itemId }
        })

        if (!existingItem) {
            return c.json({ error: 'Item not found' }, 404)
        }

        if (existingItem.userId !== userId) {
            return c.json({ error: 'Unauthorized' }, 403)
        }

        await prisma.item.delete({
            where: { id: itemId }
        })

        return c.json({ success: true, message: 'Item deleted' })
    } catch (error) {
        console.error('Error deleting item:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

export default itemRoutes
