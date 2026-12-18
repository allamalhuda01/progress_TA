import { Hono } from 'hono'
import { cors } from 'hono/cors'
import auth from './routes/auth'
import rooms from './routes/rooms'
import reservations from './routes/reservations'

const app = new Hono<{ Bindings: Env }>()
app.use('/api/*', cors())
app.get('/api/health', c => c.json({ ok: true, service: 'bookspace-api' }))
app.route('/api/auth', auth)
app.route('/api/rooms', rooms)
app.route('/api/reservations', reservations)
app.notFound(c => c.json({ error: 'Endpoint tidak ditemukan.' }, 404))
app.onError((error, c) => { console.error(error); return c.json({ error: 'Terjadi kesalahan pada server.' }, 500) })
export default app
