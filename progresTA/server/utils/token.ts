import { sign, verify } from 'hono/jwt'

export type SessionUser = { id: number; nama: string; email: string; role: 'mahasiswa' | 'admin' }
type TokenEnv = { JWT_SECRET?: string }
type TokenPayload = { sub?: unknown; user?: unknown; exp?: unknown }

function getSecret(env: TokenEnv) {
  if (!env.JWT_SECRET?.trim()) throw new Error('JWT_SECRET belum dikonfigurasi.')
  return env.JWT_SECRET
}

export async function createToken(user: SessionUser, env: TokenEnv) {
  return sign({ sub: String(user.id), user, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 8 }, getSecret(env))
}

function parseUser(payload: TokenPayload): SessionUser {
  const value = payload.user
  if (!value || typeof value !== 'object') throw new Error('Payload user tidak valid.')
  const user = value as Record<string, unknown>
  const id = user.id
  const nama = user.nama
  const email = user.email
  const role = user.role
  if (typeof id !== 'number' || !Number.isInteger(id) || typeof nama !== 'string' || typeof email !== 'string' || (role !== 'mahasiswa' && role !== 'admin')) throw new Error('Payload user tidak valid.')
  if (payload.sub !== String(id)) throw new Error('Subject token tidak valid.')
  return { id, nama, email, role }
}

export async function readToken(token: string, env: TokenEnv): Promise<SessionUser> {
  if (!token.trim()) throw new Error('Token kosong.')
  const payload = await verify(token, getSecret(env), 'HS256') as TokenPayload
  return parseUser(payload)
}

