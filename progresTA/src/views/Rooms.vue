<script setup>
import { useAppStore } from '../stores/app'
const store = useAppStore()
</script>
<template>
  <div class="container">
    <div class="page-header"><div><p class="eyebrow">RUANGAN KAMPUS</p><h1>Temukan ruang yang tepat.</h1><p class="lead muted">Pilih ruang untuk belajar, berkolaborasi, dan berkarya.</p></div></div>
    <div v-if="store.roomsLoading" class="empty">Memuat data ruangan dari server…</div>
    <div v-else-if="store.roomsError" class="empty">Gagal memuat data ruangan dari server: {{ store.roomsError }}</div>
    <div v-else-if="!store.rooms.length" class="empty">Belum ada data ruangan dari server.</div>
    <div v-else class="room-grid"><article v-for="room in store.rooms" :key="room.id" class="room-card"><div class="room-image">{{String(room.id).padStart(2,'0')}}</div><div class="room-content"><h3>{{room.nama}}</h3><p class="muted">{{room.lokasi}} · {{room.kapasitas}} orang</p><p class="room-facility">{{room.fasilitas}}</p><router-link class="text-link" :to="'/rooms/'+room.id">Lihat detail →</router-link></div></article></div>
  </div>
</template>
