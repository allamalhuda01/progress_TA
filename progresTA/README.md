# BookSpace — Sistem Reservasi Ruangan Kampus

BookSpace adalah aplikasi web untuk membantu mahasiswa mencari ruangan kampus, mengajukan reservasi, memantau status pengajuan, dan melihat riwayat reservasi. Admin dapat mengelola data ruangan serta memproses pengajuan reservasi mahasiswa.

## URL Produksi

Aplikasi BookSpace dapat diakses melalui:

**https://bookspace.bookspace-kampus.workers.dev**

Dokumentasi ini tidak menyimpan password, token, JWT secret, API token, atau data pribadi pengguna.

## Peran Pengguna

### Mahasiswa

- Registrasi dan login.
- Melihat daftar serta detail ruangan.
- Mengajukan reservasi.
- Melihat status dan riwayat reservasi milik sendiri.
- Membatalkan pengajuan yang masih berstatus `pending`.

### Admin

- Login ke dashboard admin.
- Menambah, melihat, mengubah, dan menghapus data ruangan.
- Melihat seluruh pengajuan reservasi.
- Menyetujui atau menolak pengajuan.
- Melihat riwayat reservasi.
- Memproses pengajuan dengan pemeriksaan konflik jadwal.

## Teknologi

- Vue.js 3
- Vite
- Vue Router
- Pinia
- Hono.js
- Drizzle ORM
- Cloudflare Workers
- Cloudflare D1
- Zod
- JWT

## Struktur Folder Utama

```text
progresTA/
├── server/              # Hono API, middleware, route, dan akses database
├── src/                 # Aplikasi Vue, view, komponen, store, dan service API
├── d1-migrations/       # Migration Cloudflare D1 yang digunakan Worker
├── drizzle/             # Seed data untuk lingkungan lokal
├── tests/               # Automated API tests
├── index.html           # Entry HTML frontend
├── package.json         # Script dan dependency project
├── vite.config.js       # Konfigurasi Vite dan Cloudflare
├── wrangler.jsonc       # Konfigurasi Cloudflare Workers dan D1
├── PROGRESS-4.md        # Dokumentasi persiapan produksi dan deployment
├── requirements.md      # Analisis kebutuhan sistem
├── use-case.md          # Use case dan aktor sistem
├── activity-diagram.md  # Alur proses reservasi
├── erd.md               # Struktur relasi basis data
└── wireframe.md         # Rancangan tampilan dan navigasi
```

## Menjalankan Secara Lokal

Install dependency:

```bash
pnpm install
```

Menjalankan frontend development server:

```bash
pnpm run dev
```

Menjalankan Cloudflare Worker secara lokal:

```bash
pnpm run dev:worker
```

Membangun aplikasi:

```bash
pnpm run build
```

## Automated API Testing

Jalankan pengujian API:

```bash
pnpm run test:api
```

Hasil pengujian yang telah tersedia:

- **7 test lulus**
- **0 test gagal**

Test mencakup health check, autentikasi, validasi registrasi, role mahasiswa dan admin, pengelolaan ruangan, reservasi, isolasi data, pembatalan, persetujuan, dan konflik jadwal.

## Status Reservasi

BookSpace menggunakan status berikut:

- `pending` — pengajuan menunggu keputusan admin.
- `approved` — pengajuan disetujui dan tidak memiliki konflik jadwal.
- `rejected` — pengajuan ditolak admin.
- `cancelled` — pengajuan pending dibatalkan mahasiswa dan tetap tersimpan sebagai riwayat.

Pengajuan pada ruangan dan tanggal yang sama tidak boleh disetujui apabila waktunya bertumpang tindih dengan reservasi `approved`. Jadwal yang hanya bersinggungan pada batas waktu tidak dianggap konflik.

## Dokumentasi Tahapan

- [x] Progress 1 — Perencanaan dan perancangan sistem.
- [x] Progress 2 — Implementasi antarmuka frontend menggunakan Vue.js.
- [x] Progress 3 — Pengembangan backend, API, autentikasi, dan akses basis data.
- [x] Progress 4 — Integrasi frontend-backend, persiapan produksi, deployment Cloudflare Workers, konfigurasi D1, dan pengujian aplikasi.
- [ ] Progress 5 — Pengujian lanjutan dan penyempurnaan aplikasi.

Dokumentasi detail Progress 4 tersedia pada [PROGRESS-4.md](./PROGRESS-4.md).

## Dokumentasi Sistem

- [Analisis Kebutuhan](./requirements.md)
- [Use Case Diagram](./use-case.md)
- [Activity Diagram](./activity-diagram.md)
- [Entity Relationship Diagram](./erd.md)
- [Wireframe](./wireframe.md)
- [Dokumentasi Progress 4](./PROGRESS-4.md)

## Catatan Keamanan

Credential deployment, password, token, JWT secret, API token, dan data pribadi pengguna tidak disimpan dalam dokumentasi. Gunakan file environment lokal atau secret manager sesuai konfigurasi lingkungan masing-masing.

---

*BookSpace — Simplifying Campus Room Reservations.*
