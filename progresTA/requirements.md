# Analisis Kebutuhan Sistem

## BookSpace — Sistem Reservasi Ruangan Kampus

## 1. Deskripsi Umum Sistem

BookSpace adalah aplikasi web untuk membantu mahasiswa melakukan reservasi ruangan kampus secara online. Melalui sistem ini, mahasiswa dapat membuat akun, melihat daftar dan detail ruangan, mengajukan reservasi, memantau status pengajuan, melihat riwayat reservasi, serta membatalkan pengajuan yang masih berstatus pending.

Admin menggunakan sistem untuk mengelola data ruangan dan memproses pengajuan reservasi mahasiswa. Setiap pengajuan akan ditinjau oleh admin untuk disetujui atau ditolak. Sistem juga memastikan tidak terjadi bentrok jadwal pada ruangan yang telah memiliki reservasi berstatus disetujui.

## 2. Latar Belakang Proyek

Proses peminjaman ruangan kampus yang dilakukan secara manual dapat menyulitkan mahasiswa dalam memperoleh informasi ketersediaan ruangan dan memantau pengajuan reservasi. Proses tersebut juga berisiko menimbulkan pencatatan yang tidak terpusat serta bentrok jadwal penggunaan ruangan.

BookSpace dikembangkan sebagai solusi berbasis web yang menyediakan proses reservasi ruangan secara lebih terstruktur. Sistem ini memusatkan data ruangan dan pengajuan reservasi sehingga mahasiswa dapat mengajukan penggunaan ruangan secara online, sedangkan admin dapat melakukan pengelolaan dan pemeriksaan pengajuan melalui satu sistem.

## 3. Tujuan Pengembangan

1. Menyediakan sarana bagi mahasiswa untuk melakukan reservasi ruangan kampus secara online.
2. Memudahkan mahasiswa dalam melihat informasi ruangan dan memantau status pengajuan reservasi.
3. Membantu admin mengelola data ruangan secara terpusat.
4. Membantu admin memproses, menyetujui, atau menolak pengajuan reservasi.
5. Mencegah bentrok jadwal pada ruangan yang telah disetujui.
6. Menjaga keamanan akses dan penyimpanan password pengguna.

## 4. Identifikasi Pengguna dan Hak Akses

### 4.1 Mahasiswa

Mahasiswa merupakan pengguna yang melakukan pengajuan reservasi ruangan. Hak aksesnya meliputi:

- Mendaftar akun melalui registrasi publik.
- Login dan logout.
- Melihat daftar serta detail ruangan.
- Mengajukan reservasi ruangan.
- Melihat status dan riwayat reservasi miliknya.
- Membatalkan pengajuan miliknya yang masih berstatus pending.
- Tidak dapat mengakses reservasi mahasiswa lain.

### 4.2 Admin

Admin bertugas mengelola data ruangan dan memproses pengajuan reservasi. Hak aksesnya meliputi:

- Login ke dalam sistem.
- Mengelola data ruangan: menambah, melihat, mengubah, dan menghapus (CRUD).
- Melihat seluruh pengajuan reservasi.
- Menyetujui atau menolak pengajuan reservasi.
- Melihat riwayat reservasi.

Akun admin dibuat melalui database seed, bukan melalui registrasi publik.

## 5. Kebutuhan Fungsional

### 5.1 Autentikasi dan Akun

1. Sistem harus menyediakan registrasi publik bagi mahasiswa.
2. Registrasi publik hanya boleh menghasilkan akun dengan peran mahasiswa.
3. Sistem harus menyediakan login bagi mahasiswa dan admin.
4. Sistem harus menyediakan logout bagi mahasiswa.
5. Sistem harus membedakan hak akses berdasarkan peran pengguna.
6. Password harus disimpan dalam bentuk hash, bukan teks biasa.

### 5.2 Informasi Ruangan

1. Sistem harus menampilkan daftar ruangan.
2. Sistem harus menampilkan detail ruangan yang dipilih mahasiswa.
3. Admin harus dapat menambah, melihat, mengubah, dan menghapus data ruangan.

### 5.3 Reservasi Mahasiswa

1. Mahasiswa harus dapat mengajukan reservasi ruangan.
2. Setiap pengajuan baru harus memiliki status awal pending.
3. Mahasiswa harus dapat melihat status dan riwayat reservasi miliknya.
4. Mahasiswa hanya dapat mengakses data reservasi miliknya sendiri.
5. Mahasiswa harus dapat membatalkan pengajuan miliknya apabila masih berstatus pending.

### 5.4 Pemrosesan oleh Admin

1. Admin harus dapat melihat seluruh pengajuan reservasi.
2. Admin harus dapat menyetujui atau menolak pengajuan.
3. Admin harus dapat melihat riwayat reservasi.
4. Sistem harus memeriksa bentrok jadwal sebelum pengajuan disetujui.
5. Sistem tidak boleh menyetujui pengajuan yang bentrok dengan reservasi lain yang sudah disetujui pada ruangan yang sama. Reservasi pada ruangan yang sama dengan waktu yang saling bertumpang tindih tidak boleh sama-sama disetujui. Reservasi yang hanya bersinggungan pada batas waktu, misalnya 09.00–11.00 dan 11.00–13.00, tidak dianggap bentrok.

## 6. Kebutuhan Nonfungsional

### 6.1 Keamanan

1. Password harus disimpan menggunakan mekanisme hash.
2. Sistem harus menerapkan autentikasi berbasis JWT yang diverifikasi oleh backend sebelum akses diberikan.
3. Akses fitur harus dibatasi berdasarkan peran mahasiswa atau admin.
4. Mahasiswa tidak boleh melihat atau mengubah reservasi mahasiswa lain.
5. Registrasi publik tidak boleh membuat akun admin.

### 6.2 Keandalan dan Konsistensi Data

1. Status awal setiap pengajuan harus konsisten, yaitu pending.
2. Sistem harus menjaga konsistensi data ruangan dan reservasi.
3. Sistem harus mencegah persetujuan reservasi yang bentrok dengan reservasi yang telah disetujui. Reservasi pada ruangan yang sama dengan waktu yang saling bertumpang tindih tidak boleh sama-sama disetujui, sedangkan reservasi yang hanya bersinggungan pada batas waktu, misalnya 09.00–11.00 dan 11.00–13.00, tidak dianggap bentrok.

### 6.3 Kemudahan Penggunaan

1. Antarmuka harus dapat digunakan melalui peramban web.
2. Daftar ruangan, detail ruangan, status reservasi, dan riwayat harus disajikan secara jelas.
3. Alur pengajuan dan pengelolaan reservasi harus mudah dipahami sesuai peran pengguna.

### 6.4 Kinerja dan Pemeliharaan

1. Sistem harus menangani autentikasi, pengelolaan ruangan, dan pengajuan reservasi melalui layanan web.
2. Struktur aplikasi harus memisahkan antarmuka, backend, validasi, dan akses basis data sesuai teknologi yang digunakan.
3. Data masukan harus divalidasi sebelum diproses.

## 7. Aturan Bisnis Sistem

1. Pengguna sistem terdiri atas mahasiswa dan admin.
2. Registrasi publik hanya dapat membuat akun mahasiswa.
3. Akun admin dibuat melalui database seed.
4. Setiap pengajuan reservasi baru memiliki status awal pending.
5. Admin bertanggung jawab menyetujui atau menolak pengajuan reservasi.
6. Mahasiswa hanya dapat membatalkan pengajuan miliknya yang masih pending.
7. Mahasiswa hanya dapat mengakses reservasi miliknya sendiri.
8. Sistem harus mencegah bentrok jadwal pada ruangan yang memiliki reservasi berstatus disetujui.
9. Reservasi pada ruangan yang sama dengan waktu yang saling bertumpang tindih tidak boleh sama-sama disetujui.
10. Reservasi yang hanya bersinggungan pada batas waktu, misalnya 09.00–11.00 dan 11.00–13.00, tidak dianggap bentrok.
11. Pengajuan yang bentrok dengan reservasi yang telah disetujui tidak dapat disetujui.
12. Password seluruh akun harus disimpan dalam bentuk hash.
13. Hak akses ditentukan berdasarkan peran pengguna.

## 8. Batasan Proyek

1. BookSpace hanya mencakup reservasi ruangan kampus secara online.
2. Pengguna sistem dibatasi pada mahasiswa dan admin.
3. Registrasi mandiri hanya tersedia untuk mahasiswa.
4. Akun admin dibuat melalui database seed, bukan halaman registrasi publik.
5. Ruang lingkup fitur meliputi autentikasi, pengelolaan ruangan, pengajuan reservasi, pemrosesan reservasi oleh admin, pembatalan pengajuan pending, serta tampilan status dan riwayat reservasi.
6. Fitur di luar ruang lingkup, seperti pembayaran, notifikasi, integrasi kalender, atau pengelolaan pengguna oleh admin, tidak dibahas.
7. Dokumen ini merupakan analisis kebutuhan Tahap 1 dan tidak mencakup implementasi kode aplikasi.

## 9. Ringkasan Teknologi yang Digunakan

| Teknologi | Peran dalam Sistem |
|---|---|
| Vue.js 3 | Membangun antarmuka pengguna aplikasi web untuk mahasiswa dan admin. |
| Hono.js | Membangun layanan backend dan API aplikasi. |
| Drizzle ORM | Mengelola interaksi backend dengan basis data melalui ORM. |
| Cloudflare D1 | Menyediakan penyimpanan basis data untuk data pengguna, ruangan, dan reservasi. |
| JWT | Mendukung autentikasi dan identitas pengguna yang telah login. |
| Zod | Melakukan validasi data masukan. |
| Cloudflare Workers | Menjalankan layanan backend pada lingkungan serverless Cloudflare. |

Kombinasi teknologi tersebut digunakan untuk membangun aplikasi web reservasi ruangan dengan antarmuka Vue.js 3, backend Hono.js pada Cloudflare Workers, penyimpanan Cloudflare D1 melalui Drizzle ORM, autentikasi JWT, serta validasi data menggunakan Zod.
