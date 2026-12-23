# Progress 4 — Persiapan Produksi dan Deployment BookSpace

## 1. Identitas Progress

**Nama proyek:** BookSpace — Sistem Reservasi Ruangan Kampus  
**Tahap:** Progress 4  
**Fokus:** Persiapan produksi, integrasi frontend-backend, deployment Cloudflare Workers, konfigurasi Cloudflare D1, dan pengujian aplikasi online.

## 2. Tujuan Progress 4

Progress 4 berfokus pada penyelesaian integrasi aplikasi BookSpace agar frontend, backend, dan basis data dapat digunakan sebagai satu sistem pada lingkungan produksi. Tahap ini mencakup konfigurasi runtime Cloudflare Workers, koneksi basis data Cloudflare D1, integrasi API dengan antarmuka Vue.js, serta verifikasi fitur utama melalui pengujian aplikasi.

## 3. Arsitektur Aplikasi

BookSpace menggunakan arsitektur frontend-backend terintegrasi dengan komponen berikut:

| Komponen | Teknologi | Peran |
|---|---|---|
| Antarmuka pengguna | Vue.js 3 | Membangun halaman mahasiswa dan admin. |
| Build dan development | Vite | Menjalankan development server dan membangun asset aplikasi. |
| Routing frontend | Vue Router | Mengatur navigasi berdasarkan halaman dan role pengguna. |
| State management | Pinia | Mengelola state pengguna, ruangan, dan reservasi. |
| Backend API | Hono.js | Menyediakan endpoint autentikasi, ruangan, dan reservasi. |
| ORM | Drizzle ORM | Menyusun query dan relasi basis data secara terstruktur. |
| Basis data | Cloudflare D1 | Menyimpan data users, rooms, dan reservations. |
| Runtime produksi | Cloudflare Workers | Menjalankan backend dan menyajikan aplikasi web. |
| Validasi | Zod | Memvalidasi data masukan API. |
| Autentikasi | JWT | Menjaga sesi dan membatasi akses berdasarkan role. |

## 4. Integrasi Frontend dan Backend

Frontend berkomunikasi dengan backend melalui service API pada `src/services/api.js`. Request API menyertakan token autentikasi apabila pengguna telah login.

Endpoint utama yang digunakan:

- `GET /api/health` untuk pemeriksaan kesehatan service.
- `POST /api/auth/register` untuk registrasi mahasiswa.
- `POST /api/auth/login` untuk login mahasiswa dan admin.
- `GET /api/rooms` untuk mengambil data ruangan.
- Endpoint pengelolaan ruangan untuk operasi admin.
- `GET /api/reservations` untuk mengambil reservasi sesuai role pengguna.
- `POST /api/reservations` untuk membuat pengajuan reservasi.
- Endpoint `PATCH` reservasi untuk proses persetujuan, penolakan, dan pembatalan sesuai hak akses.

Data identitas pemohon pada daftar reservasi admin diambil melalui relasi `reservations.user_id` ke `users.id` pada backend. Dengan demikian, nama dan email pemohon berasal dari data user yang terkait dengan reservasi, bukan dari data mock frontend.

## 5. Deployment Cloudflare Workers

Konfigurasi Worker terdapat pada `wrangler.jsonc` dengan informasi umum berikut:

- **Nama Worker:** `bookspace`
- **Entry point:** `server/index.ts`
- **Compatibility date:** `2026-12-15`
- **Mode asset:** Single-page application
- **Routing API:** Request pada `/api/*` diproses oleh Worker terlebih dahulu.

Frontend hasil build dan backend API disajikan dalam satu deployment Cloudflare Workers. Konfigurasi SPA memastikan route frontend tetap dapat diarahkan ke aplikasi ketika halaman dibuka langsung melalui browser.

### URL produksi

Aplikasi BookSpace tersedia pada:

**https://bookspace.bookspace-kampus.workers.dev**

Dokumentasi ini hanya mencatat URL publik. Credential deployment, token, secret, dan konfigurasi rahasia tidak dicantumkan.

## 6. Konfigurasi Cloudflare D1

Cloudflare D1 digunakan sebagai basis data relasional aplikasi. Konfigurasi binding pada Worker menggunakan informasi berikut:

- **Binding:** `DB`
- **Nama database:** `bookspace-db`
- **Direktori migration:** `d1-migrations`

Struktur data utama terdiri atas:

- `users` untuk akun pengguna dan role.
- `rooms` untuk data ruangan kampus.
- `reservations` untuk pengajuan, status, jadwal, dan relasi user serta ruangan.

Relasi utama:

- `reservations.user_id` mereferensikan `users.id`.
- `reservations.room_id` mereferensikan `rooms.id`.

Data reservasi tidak dihapus ketika status berubah. Pembatalan disimpan sebagai perubahan status menjadi `cancelled`, sehingga riwayat tetap dapat dipertahankan.

## 7. Fitur yang Telah Diuji

Pengujian aplikasi mencakup alur berikut:

1. **Registrasi mahasiswa** — mahasiswa dapat membuat akun melalui registrasi publik.
2. **Login mahasiswa** — mahasiswa dapat masuk dan mengakses halaman sesuai role.
3. **Login admin** — admin dapat masuk ke dashboard admin.
4. **Penambahan ruangan** — admin dapat menambahkan data ruangan.
5. **Pengajuan reservasi** — mahasiswa dapat mengirim pengajuan dengan tanggal, waktu, dan keperluan.
6. **Persetujuan reservasi** — admin dapat menyetujui pengajuan yang tidak bentrok.
7. **Deteksi konflik jadwal** — sistem menolak persetujuan yang bertumpang tindih dengan reservasi `approved` pada ruangan dan tanggal yang sama.
8. **Pembatalan reservasi** — mahasiswa dapat membatalkan pengajuan yang masih `pending`; data tetap tersimpan sebagai riwayat dengan status `cancelled`.
9. **Riwayat reservasi** — status `pending`, `approved`, `rejected`, dan `cancelled` dapat dipertahankan sebagai bagian dari riwayat.
10. **Responsive HP dan laptop** — layout diuji dan diperbaiki agar dapat digunakan pada layar mobile dan desktop, termasuk navbar, kartu statistik, form, tombol, dan tabel reservasi.
11. **Identitas pemohon** — nama dan email pemohon pada halaman admin diperbaiki agar menggunakan data user dari relasi API, bukan data mock lokal.

## 8. Automated API Testing

Automated API testing dijalankan menggunakan script `test:api` pada `package.json`.

Hasil pengujian yang tersedia:

- **7 test lulus**
- **0 test gagal**
- **0 test dibatalkan**
- **0 test dilewati**

Cakupan pengujian meliputi:

- health check dan autentikasi endpoint;
- registrasi, validasi, duplikasi akun, dan login;
- pembatasan role mahasiswa dan admin;
- operasi CRUD ruangan;
- pembuatan reservasi;
- isolasi reservasi antar mahasiswa;
- pembatalan reservasi;
- operasi admin;
- konflik jadwal overlap;
- jadwal berurutan, ruangan berbeda, dan tanggal berbeda.

## 9. Status Hasil Progress 4

Progress 4 telah mencakup integrasi aplikasi dengan Cloudflare Workers dan Cloudflare D1, penyediaan URL produksi, serta verifikasi fitur utama melalui pengujian aplikasi dan automated API testing.

Hasil automated test yang tersedia menunjukkan seluruh test yang dijalankan berhasil lulus. Dokumentasi ini tidak mencantumkan credential, token, secret, password, atau data pribadi pengguna.

## 10. Kesimpulan

Pada Progress 4, BookSpace telah dipersiapkan sebagai aplikasi web terintegrasi yang menggunakan Vue.js 3 pada frontend, Hono.js pada backend, Drizzle ORM untuk akses data, Cloudflare D1 sebagai basis data, dan Cloudflare Workers sebagai runtime produksi. Fitur utama reservasi, pengelolaan ruangan, kontrol role, deteksi konflik jadwal, pembatalan, riwayat, dan responsive UI telah didokumentasikan berdasarkan hasil pengujian yang tersedia.

Dokumen terkait:

- `requirements.md`
- `use-case.md`
- `activity-diagram.md`
- `erd.md`
- `wireframe.md`
- `README.md`
