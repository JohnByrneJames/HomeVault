import { Hono } from 'hono'
import { PrismaClient } from '@prisma/client'
import { sign } from 'hono/jwt'
import * as bcrypt from 'bcrypt'

const authRoutes = new Hono()
const prisma = new PrismaClient()

authRoutes.post('/register', async (c) => {
    try {
        const body = await c.req.json()
        const { email, password } = body

        if (!email || !password) {
            return c.json({ error: 'Email and password are required' }, 400)
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return c.json({ error: 'User already exists' }, 400)
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create user
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword
            }
        })

        // Generate JWT
        const payload = {
            sub: user.id,
            exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7 // 7 days
        }
        const token = await sign(payload, process.env.JWT_SECRET || 'secret')

        return c.json({
            user: { id: user.id, email: user.email },
            token
        }, 201)

    } catch (error) {
        console.error('Registration error:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

authRoutes.post('/login', async (c) => {
    try {
        const body = await c.req.json()
        const { email, password } = body

        if (!email || !password) {
            return c.json({ error: 'Email and password are required' }, 400)
        }

        // Find user
        const user = await prisma.user.findUnique({
            where: { email }
        })

        if (!user) {
            return c.json({ error: 'Invalid credentials' }, 401)
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return c.json({ error: 'Invalid credentials' }, 401)
        }

        // Generate JWT
        const payload = {
            sub: user.id,
            exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7 // 7 days
        }
        const token = await sign(payload, process.env.JWT_SECRET || 'secret')

        return c.json({
            user: { id: user.id, email: user.email },
            token
        }, 200)

    } catch (error) {
        console.error('Login error:', error)
        return c.json({ error: 'Internal server error' }, 500)
    }
})

export default authRoutes
