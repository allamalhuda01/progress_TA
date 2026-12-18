import { Hono } from 'hono'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { users } from '../db/schema'
import { getDb } from '../db/client'
import { hashPassword, verifyPassword, publicUser } from '../utils/password'
import { createToken } from '../utils/token'
import { currentTimestamp } from '../utils/time'

const auth = new Hono<{ Bindings: Env }>()
const credentials = z.object({ email: z.string().email(), password: z.string().min(6) })
const registration = credentials.extend({ nama: z.string().trim().min(2).max(100) })

auth.post('/register', async c => {
  const parsed = registration.safeParse(await c.req.json().catch(() => null))
  if (!parsed.success) return c.json({ error: 'Nama, email, dan password minimal 6 karakter wajib diisi.' }, 400)
  const db = getDb(c.env)
  const email = parsed.data.email.toLowerCase()
  if (await db.select({ id: users.id }).from(users).where(eq(users.email, email)).get()) return c.json({ error: 'Email sudah terdaftar.' }, 409)
  const user = await db.insert(users).values({ nama: parsed.data.nama, email, passwordHash: await hashPassword(parsed.data.password), role: 'mahasiswa', createdAt: currentTimestamp() }).returning({ id: users.id, nama: users.nama, email: users.email, role: users.role }).get()
  return c.json({ user: publicUser(user) }, 201)
})

auth.post('/login', async c => {
  const parsed = credentials.safeParse(await c.req.json().catch(() => null))
  if (!parsed.success) return c.json({ error: 'Email atau password tidak valid.' }, 400)
  const user = await getDb(c.env).select().from(users).where(eq(users.email, parsed.data.email.toLowerCase())).get()
  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) return c.json({ error: 'Email atau password tidak sesuai.' }, 401)
  const safe = publicUser({ id: user.id, nama: user.nama, email: user.email, role: user.role })
  return c.json({ token: await createToken(safe as any, c.env), user: safe })
})

export default auth
