import { Context, Next } from 'hono'
import { verify } from 'hono/jwt'

export const authMiddleware = async (c: Context, next: Next) => {
    const authHeader = c.req.header('Authorization')

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return c.json({ error: 'Unauthorized - Missing or invalid token' }, 401)
    }

    const token = authHeader.split(' ')[1]

    try {
        const decodedPayload = await verify(token, process.env.JWT_SECRET || 'secret', 'HS256')
        // Attach the user ID to the context so subsequent routes can access it
        c.set('jwtPayload', decodedPayload)
        await next()
    } catch (_error) {
        return c.json({ error: 'Unauthorized - Invalid token' }, 401)
    }
}
