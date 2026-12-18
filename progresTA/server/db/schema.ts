import { relations, sql } from 'drizzle-orm'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nama: text('nama').notNull(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['mahasiswa', 'admin'] }).notNull().default('mahasiswa'),
  createdAt: text('created_at').notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const rooms = sqliteTable('rooms', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nama: text('nama').notNull(),
  lokasi: text('lokasi').notNull(),
  kapasitas: integer('kapasitas').notNull(),
  fasilitas: text('fasilitas').notNull(),
  deskripsi: text('deskripsi').notNull(),
  createdAt: text('created_at').notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const reservations = sqliteTable('reservations', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').notNull().references(() => users.id),
  roomId: integer('room_id').notNull().references(() => rooms.id),
  tanggal: text('tanggal').notNull(),
  jamMulai: text('jam_mulai').notNull(),
  jamSelesai: text('jam_selesai').notNull(),
  keperluan: text('keperluan').notNull(),
  status: text('status', { enum: ['pending', 'approved', 'rejected', 'cancelled'] }).notNull().default('pending'),
  createdAt: text('created_at').notNull().default(sql`(CURRENT_TIMESTAMP)`),
})

export const usersRelations = relations(users, ({ many }) => ({ reservations: many(reservations) }))
export const roomsRelations = relations(rooms, ({ many }) => ({ reservations: many(reservations) }))
export const reservationsRelations = relations(reservations, ({ one }) => ({ user: one(users, { fields: [reservations.userId], references: [users.id] }), room: one(rooms, { fields: [reservations.roomId], references: [rooms.id] }) }))
