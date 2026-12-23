import { Hono } from 'hono'
import { and, eq, ne, lt, gt } from 'drizzle-orm'
import { z } from 'zod'
import { reservations, rooms, users } from '../db/schema'
import { getDb } from '../db/client'
import { requireAuth, requireRole } from '../middleware/auth'
import { currentTimestamp } from '../utils/time'

const api = new Hono<{ Bindings: Env; Variables: { user: any } }>()
const serialize = (row: any, user?: any) => row ? ({ ...row, user_id: row.userId, room_id: row.roomId, jam_mulai: row.jamMulai, jam_selesai: row.jamSelesai, ...(user ? { user } : {}) }) : row
const serializeMany = (rows: any[]) => rows.map(row => serialize(row.reservation, row.user))
const reservationWithUser = { reservation: reservations, user: { id: users.id, nama: users.nama, email: users.email } } as const
const listReservations = (db: ReturnType<typeof getDb>, userId?: number) => {
  const query = db.select(reservationWithUser).from(reservations).innerJoin(users, eq(reservations.userId, users.id))
  return userId === undefined ? query.all() : query.where(eq(reservations.userId, userId)).all()
}
const input = z.object({ room_id: z.coerce.number().int().positive(), tanggal: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), jam_mulai: z.string().regex(/^\d{2}:\d{2}$/), jam_selesai: z.string().regex(/^\d{2}:\d{2}$/), keperluan: z.string().trim().min(1).max(500) }).refine(v => v.jam_selesai > v.jam_mulai, { message: 'Jam selesai harus lebih besar.' })
api.use('*', requireAuth)
api.get('/', async c => { const db = getDb(c.env); const user = c.get('user'); const rows = user.role === 'admin' ? await listReservations(db) : await listReservations(db, user.id); return c.json({ reservations: serializeMany(rows) }) })
api.post('/', requireRole('mahasiswa'), async c => { const parsed = input.safeParse(await c.req.json().catch(() => null)); if (!parsed.success) return c.json({ error: parsed.error.issues[0]?.message || 'Data reservasi tidak valid.' }, 400); const db = getDb(c.env); if (!await db.select({ id: rooms.id }).from(rooms).where(eq(rooms.id, parsed.data.room_id)).get()) return c.json({ error: 'Ruangan tidak ditemukan.' }, 404); const reservation = await db.insert(reservations).values({ userId: c.get('user').id, roomId: parsed.data.room_id, tanggal: parsed.data.tanggal, jamMulai: parsed.data.jam_mulai, jamSelesai: parsed.data.jam_selesai, keperluan: parsed.data.keperluan, createdAt: currentTimestamp() }).returning().get(); return c.json({ reservation: serialize(reservation) }, 201) })
api.patch('/:id/cancel', requireRole('mahasiswa'), async c => { const db = getDb(c.env); const reservation = await db.update(reservations).set({ status: 'cancelled' }).where(and(eq(reservations.id, Number(c.req.param('id'))), eq(reservations.userId, c.get('user').id), eq(reservations.status, 'pending'))).returning().get(); return reservation ? c.json({ reservation }) : c.json({ error: 'Reservasi tidak ditemukan atau tidak dapat dibatalkan.' }, 404) })
api.patch('/:id/approve', requireRole('admin'), async c => { const db = getDb(c.env); const target = await db.select().from(reservations).where(and(eq(reservations.id, Number(c.req.param('id'))), eq(reservations.status, 'pending'))).get(); if (!target) return c.json({ error: 'Reservasi pending tidak ditemukan.' }, 404); const conflict = await db.select({ id: reservations.id }).from(reservations).where(and(eq(reservations.roomId, target.roomId), eq(reservations.tanggal, target.tanggal), eq(reservations.status, 'approved'), ne(reservations.id, target.id), lt(reservations.jamMulai, target.jamSelesai), gt(reservations.jamSelesai, target.jamMulai))).get(); if (conflict) return c.json({ error: 'Jadwal bertabrakan. Status tetap pending.' }, 409); return c.json({ reservation: await db.update(reservations).set({ status: 'approved' }).where(eq(reservations.id, target.id)).returning().get() }) })
api.patch('/:id/reject', requireRole('admin'), async c => { const reservation = await getDb(c.env).update(reservations).set({ status: 'rejected' }).where(and(eq(reservations.id, Number(c.req.param('id'))), eq(reservations.status, 'pending'))).returning().get(); return reservation ? c.json({ reservation }) : c.json({ error: 'Reservasi pending tidak ditemukan.' }, 404) })
export default api
