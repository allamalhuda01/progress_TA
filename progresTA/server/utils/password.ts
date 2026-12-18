const ITERATIONS = 100000
const encoder = new TextEncoder()
const decoder = new TextDecoder()

function bytesToBase64(bytes: Uint8Array) { return btoa(String.fromCharCode(...bytes)) }
function base64ToBytes(value: string) { return Uint8Array.from(atob(value), char => char.charCodeAt(0)) }

export async function hashPassword(password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' }, key, 256)
  return `pbkdf2$${ITERATIONS}$${bytesToBase64(salt)}$${bytesToBase64(new Uint8Array(bits))}`
}

export async function verifyPassword(password: string, stored: string) {
  const [, iterationText, saltText, hashText] = stored.split('$')
  if (!iterationText || !saltText || !hashText) return false
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: base64ToBytes(saltText), iterations: Number(iterationText), hash: 'SHA-256' }, key, 256)
  return bytesToBase64(new Uint8Array(bits)) === hashText
}

export function publicUser(user: { id: number; nama: string; email: string; role: string }) { return user }
