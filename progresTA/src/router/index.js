import { createRouter, createWebHistory } from 'vue-router'
import { useAppStore } from '../stores/app'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import StudentDashboard from '../views/StudentDashboard.vue'
import Rooms from '../views/Rooms.vue'
import RoomDetail from '../views/RoomDetail.vue'
import ReservationForm from '../views/ReservationForm.vue'
import MyReservations from '../views/MyReservations.vue'
import AdminDashboard from '../views/AdminDashboard.vue'
import ManageRooms from '../views/ManageRooms.vue'
import ManageReservations from '../views/ManageReservations.vue'
const routes = [
 { path: '/', redirect: '/login' }, { path: '/login', component: Login }, { path: '/register', component: Register },
 { path: '/student', component: StudentDashboard, meta: { role: 'mahasiswa' } }, { path: '/rooms', component: Rooms, meta: { role: 'mahasiswa' } }, { path: '/rooms/:id', component: RoomDetail, meta: { role: 'mahasiswa' } }, { path: '/reserve/:id', component: ReservationForm, meta: { role: 'mahasiswa' } }, { path: '/my-reservations', component: MyReservations, meta: { role: 'mahasiswa' } },
 { path: '/admin', component: AdminDashboard, meta: { role: 'admin' } }, { path: '/admin/rooms', component: ManageRooms, meta: { role: 'admin' } }, { path: '/admin/reservations', component: ManageReservations, meta: { role: 'admin' } }
]
const router = createRouter({ history: createWebHistory(), routes })
router.beforeEach(to => { const store = useAppStore(); if (to.meta.role && (!store.currentUser || store.currentUser.role !== to.meta.role)) return store.currentUser ? (store.currentUser.role === 'admin' ? '/admin' : '/student') : '/login' })
export default router
