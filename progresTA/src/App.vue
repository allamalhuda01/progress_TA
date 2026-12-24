<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from './stores/app'
const store = useAppStore()
const router = useRouter()
const user = computed(() => store.currentUser)
onMounted(() => { if (store.currentUser && localStorage.getItem('bs_token')) store.refresh() })
function logout() { store.logout(); router.push('/login') }
</script>
<template><div><header v-if="user" class="topbar"><router-link class="brand" :to="user.role === 'admin' ? '/admin' : '/student'"><span class="brand-mark">B</span>bookspace</router-link><nav><router-link v-if="user.role === 'mahasiswa'" to="/student">Ringkasan</router-link><router-link v-if="user.role === 'mahasiswa'" to="/rooms">Ruangan</router-link><router-link v-if="user.role === 'mahasiswa'" to="/my-reservations">Reservasi</router-link><router-link v-if="user.role === 'admin'" to="/admin">Ringkasan</router-link><router-link v-if="user.role === 'admin'" to="/admin/rooms">Kelola ruangan</router-link><router-link v-if="user.role === 'admin'" to="/admin/reservations">Pengajuan</router-link></nav><div class="account"><span class="avatar">{{ user.nama.charAt(0) }}</span><button class="link-button" @click="logout">Keluar</button></div></header><main><router-view /></main></div></template>
