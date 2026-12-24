import { defineStore } from 'pinia'
import { seedUsers, seedReservations } from '../data/mock'
import { api, json } from '../services/api'

const load = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback))

export const useAppStore = defineStore('app', {
  state: () => ({
    users: load('bs_users', seedUsers),
    // Ruangan produksi harus selalu berasal dari API/D1, bukan cache atau mock.
    rooms: [],
    reservations: load('bs_reservations', seedReservations),
    currentUser: JSON.parse(localStorage.getItem('bs_current') || 'null'),
    apiAvailable: false,
    roomsLoading: false,
    roomsError: null,
  }),
  getters: {
    userReservations: s => s.reservations.filter(r => r.user_id === s.currentUser?.id),
    pendingCount: s => s.reservations.filter(r => r.status === 'pending').length,
  },
  actions: {
    persist() {
      localStorage.setItem('bs_users', JSON.stringify(this.users))
      // Dipertahankan untuk kompatibilitas, tetapi tidak dibaca sebagai sumber produksi.
      localStorage.setItem('bs_rooms', JSON.stringify(this.rooms))
      localStorage.setItem('bs_reservations', JSON.stringify(this.reservations))
    },
    async login(email, password) {
      try {
        const data = await api('/auth/login', json('POST', { email, password }))
        this.apiAvailable = true
        this.currentUser = data.user
        localStorage.setItem('bs_token', data.token)
        localStorage.setItem('bs_current', JSON.stringify(data.user))
        await this.refresh()
        return data.user
      } catch (e) {
        if (this.apiAvailable) throw e
        const u = this.users.find(x => x.email.toLowerCase() === email.toLowerCase() && x.password_hash === password)
        if (!u) throw Error('Email atau password tidak sesuai.')
        this.currentUser = u
        localStorage.setItem('bs_current', JSON.stringify(u))
        await this.refresh()
        return u
      }
    },
    async register(d) {
      try {
        await api('/auth/register', json('POST', d))
        this.apiAvailable = true
      } catch (e) {
        if (this.apiAvailable) throw e
        if (this.users.some(u => u.email === d.email)) throw Error('Email sudah terdaftar.')
        this.users.push({ id: Date.now(), nama: d.nama, email: d.email, password_hash: d.password, role: 'mahasiswa' })
        this.persist()
      }
    },
    logout() {
      this.currentUser = null
      localStorage.removeItem('bs_current')
      localStorage.removeItem('bs_token')
    },
    async refresh() {
      this.roomsLoading = true
      this.roomsError = null
      try {
        const roomsData = await api('/rooms')
        this.rooms = roomsData.rooms
        this.apiAvailable = true
      } catch (e) {
        this.rooms = []
        this.roomsError = e.message || 'Data ruangan gagal dimuat dari server.'
      } finally {
        this.roomsLoading = false
      }
      try {
        const resData = await api('/reservations')
        this.reservations = resData.reservations
      } catch (e) {
        if (!this.roomsError) this.roomsError = e.message || 'Data aplikasi gagal dimuat dari server.'
      }
    },
    async addReservation(d) {
      if (this.apiAvailable) {
        const data = await api('/reservations', json('POST', d))
        this.reservations.unshift(data.reservation)
        return
      }
      this.reservations.unshift({ id: Date.now(), user_id: this.currentUser.id, ...d, status: 'pending' })
      this.persist()
    },
    async cancelReservation(id) {
      if (this.apiAvailable) {
        const data = await api(`/reservations/${id}/cancel`, { method: 'PATCH' })
        const r = this.reservations.find(x => x.id === id)
        if (r) Object.assign(r, data.reservation)
        return
      }
      const r = this.reservations.find(x => x.id === id)
      if (r?.user_id === this.currentUser.id && r.status === 'pending') { r.status = 'cancelled'; this.persist() }
    },
    async approve(id) {
      if (this.apiAvailable) {
        try { const data = await api(`/reservations/${id}/approve`, { method: 'PATCH' }); Object.assign(this.reservations.find(x => x.id === id), data.reservation); return true } catch { return false }
      }
      const t = this.reservations.find(r => r.id === id)
      const conflict = this.reservations.some(r => r.id !== id && r.status === 'approved' && r.room_id === t.room_id && r.tanggal === t.tanggal && r.jam_mulai < t.jam_selesai && r.jam_selesai > t.jam_mulai)
      if (!conflict) { t.status = 'approved'; this.persist(); return true }
      return false
    },
    async reject(id) {
      if (this.apiAvailable) { const data = await api(`/reservations/${id}/reject`, { method: 'PATCH' }); Object.assign(this.reservations.find(x => x.id === id), data.reservation); return }
      const r = this.reservations.find(x => x.id === id); if (r) { r.status = 'rejected'; this.persist() }
    },
    async saveRoom(d) {
      if (this.apiAvailable) { const data = await api(d.id ? `/rooms/${d.id}` : '/rooms', json(d.id ? 'PUT' : 'POST', d)); if (d.id) Object.assign(this.rooms.find(r => r.id === d.id), data.room); else this.rooms.push(data.room); return }
      throw Error('API ruangan tidak tersedia. Data tidak disimpan secara lokal.')
    },
    async deleteRoom(id) {
      if (!this.apiAvailable) throw Error('API ruangan tidak tersedia. Data tidak dihapus.')
      await api(`/rooms/${id}`, { method: 'DELETE' })
      this.rooms = this.rooms.filter(r => r.id !== id)
    },
  },
})
