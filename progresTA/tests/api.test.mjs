import { after, before, describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdirSync, rmSync } from 'node:fs'
import { spawn, spawnSync } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'

const project = new URL('..', import.meta.url).pathname.replace(/\/$/, '')
const persist = '/tmp/bookspace-api-test-20261218'
const port = 8797
const base = `http://127.0.0.1:${port}`
const env = { ...process.env, CI: '1' }
let worker
let studentToken
let secondStudentToken
let adminToken
let roomId
let ownReservationId

function run(command, args) {
  const result = spawnSync(command, args, { cwd: project, env, encoding: 'utf8' })
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed:\n${result.stdout}\n${result.stderr}`)
  return result.stdout
}

async function request(path, options = {}) {
  const response = await fetch(`${base}${path}`, {
    ...options,
    headers: { ...(options.body ? { 'content-type': 'application/json' } : {}), ...(options.token ? { authorization: `Bearer ${options.token}` } : {}), ...(options.headers || {}) },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })
  const text = await response.text()
  let data
  try { data = text ? JSON.parse(text) : null } catch { data = text }
  return { status: response.status, data }
}

async function waitForWorker() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const result = await request('/api/health')
      if (result.status === 200) return
    } catch {}
    await delay(250)
  }
  throw new Error('Worker lokal tidak siap tepat waktu.')
}

before(async () => {
  rmSync(persist, { recursive: true, force: true })
  mkdirSync(persist, { recursive: true })
  run('pnpm', ['exec', 'wrangler', 'd1', 'migrations', 'apply', 'bookspace-db', '--local', '--persist-to', persist, '--force'])
  run('pnpm', ['exec', 'wrangler', 'd1', 'execute', 'bookspace-db', '--local', '--persist-to', persist, '--file=./drizzle/seed.sql'])
  worker = spawn('pnpm', ['exec', 'wrangler', 'dev', '--local', '--port', String(port), '--persist-to', persist, '--var', 'JWT_SECRET:test-only-bookspace-secret'], { cwd: project, env, stdio: ['ignore', 'pipe', 'pipe'] })
  await waitForWorker()
})

after(() => {
  if (worker && !worker.killed) worker.kill('SIGTERM')
  rmSync(persist, { recursive: true, force: true })
})

describe('BookSpace API pada D1 temporary', () => {
  it('health check dan akses tanpa autentikasi', async () => {
    assert.deepEqual((await request('/api/health')).data, { ok: true, service: 'bookspace-api' })
    assert.equal((await request('/api/rooms')).status, 401)
    assert.equal((await request('/api/reservations')).status, 401)
  })

  it('registrasi, duplikat, validasi, login, dan role publik', async () => {
    const registration = await request('/api/auth/register', { method: 'POST', body: { nama: 'Mahasiswa Test', email: 'student@test.local', password: 'student123' } })
    assert.equal(registration.status, 201)
    assert.equal(registration.data.user.role, 'mahasiswa')
    const duplicate = await request('/api/auth/register', { method: 'POST', body: { nama: 'Duplikat', email: 'STUDENT@test.local', password: 'student123' } })
    assert.equal(duplicate.status, 409)
    assert.equal((await request('/api/auth/register', { method: 'POST', body: { email: 'bad' } })).status, 400)
    const login = await request('/api/auth/login', { method: 'POST', body: { email: 'student@test.local', password: 'student123' } })
    assert.equal(login.status, 200)
    assert.equal(login.data.user.role, 'mahasiswa')
    assert.ok(login.data.token)
    studentToken = login.data.token
    assert.equal((await request('/api/auth/login', { method: 'POST', body: { email: 'student@test.local', password: 'wrong123' } })).status, 401)
    const attemptAdmin = await request('/api/auth/register', { method: 'POST', body: { nama: 'Attempt Admin', email: 'admin-attempt@test.local', password: 'admin123', role: 'admin' } })
    assert.equal(attemptAdmin.data.user.role, 'mahasiswa')
    const admin = await request('/api/auth/login', { method: 'POST', body: { email: 'admin@bookspace.test', password: 'admin123' } })
    assert.equal(admin.status, 200)
    assert.equal(admin.data.user.role, 'admin')
    adminToken = admin.data.token
    assert.equal((await request('/api/rooms', { token: 'not-a-jwt' })).status, 401)
  })

  it('ruangan dan pembatasan hak admin', async () => {
    const list = await request('/api/rooms', { token: studentToken })
    assert.equal(list.status, 200)
    assert.equal(list.data.rooms.length, 3)
    assert.equal((await request('/api/rooms', { token: studentToken, method: 'POST', body: { nama: 'Forbidden', lokasi: 'X', kapasitas: 1, fasilitas: 'X', deskripsi: '' } })).status, 403)
    assert.equal((await request('/api/rooms/1', { token: studentToken })).status, 200)
    const created = await request('/api/rooms', { token: adminToken, method: 'POST', body: { nama: 'Room Test', lokasi: 'Gedung Test', kapasitas: 10, fasilitas: 'Wi-Fi', deskripsi: 'Automated test' } })
    assert.equal(created.status, 201)
    roomId = created.data.room.id
    assert.match(created.data.room.createdAt, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    assert.notEqual(created.data.room.createdAt, 'CURRENT_TIMESTAMP')
    const updated = await request(`/api/rooms/${roomId}`, { token: adminToken, method: 'PUT', body: { nama: 'Room Test Updated', lokasi: 'Gedung Test', kapasitas: 12, fasilitas: 'Wi-Fi, AC', deskripsi: 'Updated' } })
    assert.equal(updated.status, 200)
    assert.equal(updated.data.room.nama, 'Room Test Updated')
    const emptyRoom = await request('/api/rooms', { token: adminToken, method: 'POST', body: { nama: 'Empty Room', lokasi: 'Gedung Test', kapasitas: 2, fasilitas: 'Wi-Fi', deskripsi: 'Safe delete test' } })
    assert.equal(emptyRoom.status, 201)
    assert.equal((await request(`/api/rooms/${emptyRoom.data.room.id}`, { token: adminToken, method: 'DELETE' })).status, 200)
  })

  it('reservasi mahasiswa, isolasi data, status pending, cancel, dan operasi admin', async () => {
    await request('/api/auth/register', { method: 'POST', body: { nama: 'Mahasiswa Kedua', email: 'student2@test.local', password: 'student123' } })
    const secondLogin = await request('/api/auth/login', { method: 'POST', body: { email: 'student2@test.local', password: 'student123' } })
    secondStudentToken = secondLogin.data.token
    const created = await request('/api/reservations', { token: studentToken, method: 'POST', body: { room_id: roomId, tanggal: '2099-01-10', jam_mulai: '09:00', jam_selesai: '11:00', keperluan: 'Test reservation' } })
    assert.equal(created.status, 201)
    ownReservationId = created.data.reservation.id
    assert.equal(created.data.reservation.status, 'pending')
    assert.match(created.data.reservation.createdAt, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
    assert.notEqual(created.data.reservation.createdAt, 'CURRENT_TIMESTAMP')
    const mine = await request('/api/reservations', { token: studentToken })
    assert.ok(mine.data.reservations.some(item => item.id === ownReservationId))
    const other = await request('/api/reservations', { token: secondStudentToken })
    assert.ok(!other.data.reservations.some(item => item.id === ownReservationId))
    assert.equal((await request(`/api/reservations/${ownReservationId}/approve`, { token: studentToken, method: 'PATCH' })).status, 403)
    assert.equal((await request(`/api/reservations/${ownReservationId}/cancel`, { token: secondStudentToken, method: 'PATCH' })).status, 404)
    assert.equal((await request(`/api/reservations/${ownReservationId}/cancel`, { token: studentToken, method: 'PATCH' })).status, 200)
    const adminList = await request('/api/reservations', { token: adminToken })
    assert.equal(adminList.status, 200)
    assert.ok(Array.isArray(adminList.data.reservations))
  })
})

describe('BookSpace conflict rules', () => {
  async function reservation(token, room, start, end, date, purpose) {
    const result = await request('/api/reservations', { token, method: 'POST', body: { room_id: room, tanggal: date, jam_mulai: start, jam_selesai: end, keperluan: purpose } })
    assert.equal(result.status, 201)
    return result.data.reservation.id
  }

  it('menolak overlap saat approval dan mempertahankan status pending', async () => {
    const first = await reservation(studentToken, 1, '09:00', '11:00', '2099-02-01', 'Approved base')
    const overlap = await reservation(secondStudentToken, 1, '10:00', '12:00', '2099-02-01', 'Overlap')
    assert.equal((await request(`/api/reservations/${first}/approve`, { token: adminToken, method: 'PATCH' })).status, 200)
    assert.equal((await request(`/api/reservations/${overlap}/approve`, { token: adminToken, method: 'PATCH' })).status, 409)
    const mine = await request('/api/reservations', { token: secondStudentToken })
    assert.equal(mine.data.reservations.find(item => item.id === overlap).status, 'pending')
  })

  it('menerima batas waktu, room berbeda, dan tanggal berbeda', async () => {
    const adjacent = await reservation(secondStudentToken, 1, '11:00', '13:00', '2099-02-01', 'Adjacent')
    assert.equal((await request(`/api/reservations/${adjacent}/approve`, { token: adminToken, method: 'PATCH' })).status, 200)
    const otherRoom = await reservation(studentToken, 2, '10:00', '12:00', '2099-02-01', 'Other room')
    assert.equal((await request(`/api/reservations/${otherRoom}/approve`, { token: adminToken, method: 'PATCH' })).status, 200)
    const otherDate = await reservation(studentToken, 1, '10:00', '12:00', '2099-02-02', 'Other date')
    assert.equal((await request(`/api/reservations/${otherDate}/approve`, { token: adminToken, method: 'PATCH' })).status, 200)
  })
})

it('menggunakan storage test terisolasi', () => {
  assert.equal(existsSync(persist), true)
})
