<script setup>
import { computed, ref } from 'vue'
import { useAppStore } from '../stores/app'
import PageHeader from '../components/PageHeader.vue'
import StatusBadge from '../components/StatusBadge.vue'
const store = useAppStore(); const message = ref('')
const items = computed(() => store.reservations)
const room = id => store.rooms.find(x => x.id === id)
const user = id => store.users.find(x => x.id === id)
async function approve(id) { message.value = await store.approve(id) ? 'Pengajuan berhasil disetujui.' : 'Tidak dapat menyetujui: jadwal bertabrakan.'; setTimeout(() => message.value = '', 3000) }
async function reject(id) { await store.reject(id) }
</script>
<template><div class="container"><PageHeader eyebrow="PENGELOLAAN RESERVASI" title="Tinjau pengajuan." description="Periksa detail pengajuan dan buat keputusan reservasi."><span class="pending-label">{{ store.pendingCount }} menunggu ditinjau</span></PageHeader><div v-if="message" class="notice">{{ message }}</div><div class="table-card"><div class="table-head"><span>PEMOHON</span><span>RUANGAN & WAKTU</span><span>KEPERLUAN</span><span>STATUS</span><span>AKSI</span></div><div v-for="item in items" :key="item.id" class="table-line"><div><strong>{{ user(item.user_id)?.nama }}</strong><small>{{ user(item.user_id)?.email }}</small></div><div><strong>{{ room(item.room_id)?.nama }}</strong><small>{{ item.tanggal }} · {{ item.jam_mulai }}—{{ item.jam_selesai }}</small></div><div class="muted">{{ item.keperluan }}</div><StatusBadge :status="item.status"/><div v-if="item.status === 'pending'" class="actions"><button class="small-button approve" @click="approve(item.id)">Setujui</button><button class="small-button danger" @click="reject(item.id)">Tolak</button></div><span v-else class="muted">Selesai</span></div></div></div></template>
