import type { MiddlewareHandler } from 'hono'
import { readToken, type SessionUser } from '../utils/token'

export const requireAuth: MiddlewareHandler<{ Bindings: Env; Variables: { user: SessionUser } }> = async (c, next) => {
  const header = c.req.header('Authorization')
  if (!header?.startsWith('Bearer ')) return c.json({ error: 'Token autentikasi diperlukan.' }, 401)

  let user: SessionUser
  try {
    user = await readToken(header.slice(7), c.env)
  } catch {
    return c.json({ error: 'Token tidak valid atau sudah kedaluwarsa.' }, 401)
  }

  c.set('user', user)
  return next()
}

export const requireRole = (role: 'mahasiswa' | 'admin'): MiddlewareHandler<{ Bindings: Env; Variables: { user: SessionUser } }> => async (c, next) => {
  if (c.get('user')?.role !== role) return c.json({ error: 'Akses ditolak.' }, 403)
  await next()
}

declare global { interface Env { DB: D1Database; JWT_SECRET?: string } }
