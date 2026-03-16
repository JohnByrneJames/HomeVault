import { Hono } from 'hono'
import { authMiddleware } from '../middleware/auth'
import * as fs from 'fs'
import * as path from 'path'

const uploadRoutes = new Hono()

// Apply authentication
uploadRoutes.use('/*', authMiddleware)

uploadRoutes.post('/', async (c) => {
    try {
        const body = await c.req.parseBody()
        const file = body['file']

        if (!file || !(file instanceof File)) {
            return c.json({ error: 'No valid file uploaded. Field name must be "file".' }, 400)
        }

        const buffer = await file.arrayBuffer()
        // Clean filename to prevent weird characters
        const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
        const fileName = `${Date.now()}-${safeName}`

        // Use process.cwd() safely assuming server starts from backend/
        const uploadDir = path.join(process.cwd(), 'uploads')

        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true })
        }

        const filePath = path.join(uploadDir, fileName)
        fs.writeFileSync(filePath, Buffer.from(buffer))

        // Return the path that will be served statically
        return c.json({ url: `/uploads/${fileName}` }, 201)
    } catch (error) {
        console.error('Error uploading file:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

export default uploadRoutes
