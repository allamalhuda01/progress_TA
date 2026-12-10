<script setup>
import { ref } from 'vue'; import { useRouter } from 'vue-router'; import { useAppStore } from '../stores/app'
const store=useAppStore(),router=useRouter(),email=ref(''),password=ref(''),error=ref('')
function submit(){try{const u=store.login(email.value,password.value);router.push(u.role==='admin'?'/admin':'/student')}catch(e){error.value=e.message}}
</script>
<template><div class="auth-page"><div class="auth-aside"><h1>Make space<br><em>for what matters.</em></h1><p>Reservasi ruang kampus dengan mudah.</p></div><div class="auth-card"><div class="mobile-brand">bookspace</div><p class="eyebrow">SELAMAT DATANG</p><h2>Masuk ke akun Anda</h2><form @submit.prevent="submit"><label>Email<input v-model="email" type="email" required></label><label>Password<input v-model="password" type="password" required></label><p v-if="error" class="error">{{error}}</p><button class="button primary full">Masuk →</button></form><p class="auth-foot">Belum memiliki akun? <router-link to="/register">Daftar mahasiswa</router-link></p></div></div></template>
