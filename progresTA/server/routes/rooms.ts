import { Hono } from 'hono'
import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { rooms } from '../db/schema'
import { getDb } from '../db/client'
import { requireAuth, requireRole } from '../middleware/auth'
import { currentTimestamp } from '../utils/time'

const roomsApi = new Hono<{ Bindings: Env; Variables: { user: any } }>()
const roomInput = z.object({ nama: z.string().trim().min(1), lokasi: z.string().trim().min(1), kapasitas: z.coerce.number().int().positive(), fasilitas: z.string().trim().min(1), deskripsi: z.string().trim().default('') })
roomsApi.use('*', requireAuth)
roomsApi.get('/', async c => c.json({ rooms: await getDb(c.env).select().from(rooms).all() }))
roomsApi.get('/:id', async c => { const room = await getDb(c.env).select().from(rooms).where(eq(rooms.id, Number(c.req.param('id')))).get(); return room ? c.json({ room }) : c.json({ error: 'Ruangan tidak ditemukan.' }, 404) })
roomsApi.post('/', requireRole('admin'), async c => { const parsed = roomInput.safeParse(await c.req.json().catch(() => null)); if (!parsed.success) return c.json({ error: 'Data ruangan tidak valid.' }, 400); return c.json({ room: await getDb(c.env).insert(rooms).values({ ...parsed.data, createdAt: currentTimestamp() }).returning().get() }, 201) })
roomsApi.put('/:id', requireRole('admin'), async c => { const parsed = roomInput.safeParse(await c.req.json().catch(() => null)); if (!parsed.success) return c.json({ error: 'Data ruangan tidak valid.' }, 400); const room = await getDb(c.env).update(rooms).set(parsed.data).where(eq(rooms.id, Number(c.req.param('id')))).returning().get(); return room ? c.json({ room }) : c.json({ error: 'Ruangan tidak ditemukan.' }, 404) })
roomsApi.delete('/:id', requireRole('admin'), async c => { await getDb(c.env).delete(rooms).where(eq(rooms.id, Number(c.req.param('id')))); return c.json({ message: 'Ruangan dihapus.' }) })
export default roomsApi
