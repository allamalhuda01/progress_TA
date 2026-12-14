# Entity Relationship Diagram BookSpace

## 1. Deskripsi

Entity Relationship Diagram (ERD) berikut menggambarkan struktur data utama pada BookSpace — Sistem Reservasi Ruangan Kampus. ERD ini hanya menggunakan tiga tabel utama, yaitu `users`, `rooms`, dan `reservations`, sesuai dengan kebutuhan sistem yang telah ditetapkan.

Tabel `reservations` menjadi penghubung antara pengguna dan ruangan. Setiap reservasi dimiliki oleh satu user dan satu room, sedangkan satu user atau satu room dapat memiliki banyak reservasi.

## 2. ER Diagram

```mermaid
erDiagram
    users ||--o{ reservations : memiliki
    rooms ||--o{ reservations : digunakan_dalam

    users {
        integer id PK
        string nama
        string email
        string password_hash
        string role
        datetime created_at
    }

    rooms {
        integer id PK
        string nama
        string lokasi
        integer kapasitas
        string fasilitas
        string deskripsi
        datetime created_at
    }

    reservations {
        integer id PK
        integer user_id FK
        integer room_id FK
        date tanggal
        time jam_mulai
        time jam_selesai
        string keperluan
        string status
        datetime created_at
    }
```

## 3. Fungsi Setiap Tabel

### 3.1 Tabel `users`

Tabel `users` menyimpan data akun pengguna BookSpace, baik mahasiswa maupun admin. Nilai `role` membedakan hak akses pengguna. Akun mahasiswa dapat dibuat melalui registrasi publik, sedangkan akun admin dibuat melalui database seed.

### 3.2 Tabel `rooms`

Tabel `rooms` menyimpan data ruangan kampus yang dikelola oleh admin dan dapat dilihat oleh mahasiswa. Data ini digunakan sebagai informasi dasar ketika mahasiswa memilih ruangan untuk diajukan dalam reservasi.

### 3.3 Tabel `reservations`

Tabel `reservations` menyimpan seluruh pengajuan reservasi ruangan. Tabel ini menghubungkan user yang mengajukan reservasi dengan room yang dipesan, sekaligus menyimpan tanggal, waktu, keperluan, status, dan waktu pencatatan pengajuan.

## 4. Penjelasan Atribut

### 4.1 Atribut Tabel `users`

| Atribut | Keterangan |
|---|---|
| `id` | Primary Key yang mengidentifikasi setiap pengguna secara unik. |
| `nama` | Nama pengguna. |
| `email` | Alamat email pengguna yang digunakan sebagai informasi akun. Nilainya harus unik untuk setiap pengguna. |
| `password_hash` | Password pengguna yang telah disimpan dalam bentuk hash, bukan teks biasa. |
| `role` | Peran pengguna dalam sistem. Nilainya hanya boleh `mahasiswa` atau `admin`. |
| `created_at` | Waktu ketika data pengguna dibuat. |

### 4.2 Atribut Tabel `rooms`

| Atribut | Keterangan |
|---|---|
| `id` | Primary Key yang mengidentifikasi setiap ruangan secara unik. |
| `nama` | Nama atau identitas ruangan. |
| `lokasi` | Lokasi ruangan di lingkungan kampus. |
| `kapasitas` | Kapasitas pengguna yang dapat ditampung ruangan. |
| `fasilitas` | Informasi fasilitas yang tersedia di ruangan. |
| `deskripsi` | Penjelasan tambahan mengenai ruangan. |
| `created_at` | Waktu ketika data ruangan dibuat. |

### 4.3 Atribut Tabel `reservations`

| Atribut | Keterangan |
|---|---|
| `id` | Primary Key yang mengidentifikasi setiap reservasi secara unik. |
| `user_id` | Foreign Key yang mengacu pada `users.id`, yaitu user yang mengajukan reservasi. |
| `room_id` | Foreign Key yang mengacu pada `rooms.id`, yaitu room yang diajukan untuk digunakan. |
| `tanggal` | Tanggal pelaksanaan reservasi. |
| `jam_mulai` | Waktu mulai reservasi. |
| `jam_selesai` | Waktu selesai reservasi dan harus lebih besar daripada `jam_mulai`. |
| `keperluan` | Keperluan penggunaan ruangan yang disampaikan dalam pengajuan. |
| `status` | Status pengajuan reservasi, yaitu `pending`, `approved`, `rejected`, atau `cancelled`. Status `cancelled` digunakan ketika mahasiswa membatalkan pengajuan yang masih berstatus `pending`. |
| `created_at` | Waktu ketika data pengajuan reservasi dibuat. |

## 5. Primary Key dan Foreign Key

### 5.1 Primary Key

Primary Key (PK) adalah atribut yang mengidentifikasi setiap baris data secara unik. Dalam ERD ini:

- `users.id` menjadi PK untuk tabel `users`.
- `rooms.id` menjadi PK untuk tabel `rooms`.
- `reservations.id` menjadi PK untuk tabel `reservations`.

### 5.2 Foreign Key

Foreign Key (FK) adalah atribut yang menghubungkan data pada suatu tabel dengan data pada tabel lain. Dalam ERD ini:

- `reservations.user_id` menjadi FK yang mereferensikan `users.id`.
- `reservations.room_id` menjadi FK yang mereferensikan `rooms.id`.

Foreign Key memastikan setiap reservasi terhubung dengan user dan room yang tercatat dalam sistem.

## 6. Hubungan Antar Tabel

### 6.1 `users` dan `reservations`

Hubungan antara `users` dan `reservations` adalah **one-to-many (1:N)**:

- Satu user dapat memiliki banyak reservations.
- Setiap reservation hanya dimiliki oleh satu user melalui `reservations.user_id`.

Hubungan ini mendukung mahasiswa untuk melihat status dan riwayat reservasi miliknya sendiri.

### 6.2 `rooms` dan `reservations`

Hubungan antara `rooms` dan `reservations` adalah **one-to-many (1:N)**:

- Satu room dapat memiliki banyak reservations pada waktu yang berbeda atau pada pengajuan yang berbeda.
- Setiap reservation hanya mengacu pada satu room melalui `reservations.room_id`.

Hubungan ini memungkinkan sistem menyimpan riwayat penggunaan dan pengajuan pada setiap ruangan.

## 7. Aturan Data Reservasi

- Setiap pengajuan reservasi baru memiliki status awal `pending`.
- Pengajuan dapat berstatus `approved` apabila disetujui admin dan tidak bentrok dengan reservasi berstatus `approved` pada ruangan yang sama.
- Pengajuan dapat berstatus `rejected` apabila admin memilih menolak pengajuan.
- Pengajuan dapat berstatus `cancelled` apabila mahasiswa membatalkan pengajuan yang masih berstatus `pending`.
- Email setiap pengguna harus unik.
- Nilai `role` hanya boleh `mahasiswa` atau `admin`.
- Nilai `jam_selesai` harus lebih besar daripada `jam_mulai`.
- Reservasi pada ruangan yang sama dengan waktu yang saling bertumpang tindih tidak boleh sama-sama berstatus `approved`.
- Reservasi yang hanya bersinggungan pada batas waktu, misalnya 09.00–11.00 dan 11.00–13.00, tidak dianggap bentrok.
- Pengajuan yang bentrok belum berhasil disetujui dan tetap berstatus `pending` sampai terdapat keputusan sesuai alur sistem.
