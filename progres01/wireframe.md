# Rancangan Wireframe BookSpace

## 1. Deskripsi dan Prinsip Desain

Wireframe ini merupakan rancangan awal tampilan dan navigasi BookSpace — Sistem Reservasi Ruangan Kampus. Rancangan menggunakan pendekatan modern, minimalis, dan mudah digunakan. Dokumen ini hanya membahas struktur tampilan, navigasi, dan hak akses tanpa mencakup kode aplikasi atau implementasi Vue.js.

Prinsip rancangan:

- Menggunakan susunan sederhana, ruang putih yang cukup, dan hierarki informasi yang jelas.
- Memisahkan navigasi berdasarkan peran Mahasiswa dan Admin.
- Menampilkan judul halaman serta aksi utama secara jelas.
- Menggunakan status reservasi `pending`, `approved`, `rejected`, dan `cancelled`.
- Mahasiswa hanya dapat melihat reservasinya sendiri.
- Admin dapat melihat seluruh pengajuan dan mengelola data ruangan.
- Tidak mencakup pembayaran, notifikasi, integrasi kalender, atau pengelolaan pengguna.

## 2. Struktur Navigasi

```mermaid
flowchart TD
    login[Halaman Login]
    register[Registrasi Mahasiswa]
    login -->|Mahasiswa| md[Dashboard Mahasiswa]
    login -->|Admin| ad[Dashboard Admin]
    login --> register
    register --> login

    subgraph mahasiswa[Area Mahasiswa]
        md --> rooms[Daftar Ruangan]
        md --> history[Status dan Riwayat Reservasi]
        rooms --> detail[Detail Ruangan]
        detail --> form[Formulir Reservasi]
        form --> history
        history --> md
    end

    subgraph admin[Area Admin]
        ad --> manageRooms[Kelola Ruangan]
        ad --> requests[Kelola Pengajuan Reservasi]
        manageRooms --> ad
        requests --> ad
    end
```

## 3. Wireframe Halaman

### 3.1 Halaman Login

**Akses:** Mahasiswa dan Admin.

```text
+--------------------------------------------------+
|                    BookSpace                     |
|              Login ke akun Anda                  |
|                                                  |
|  Email       [______________________________]    |
|  Password    [______________________________]    |
|                                                  |
|                  [ Login ]                      |
|  Belum memiliki akun mahasiswa?                 |
|             [ Registrasi Mahasiswa ]             |
+--------------------------------------------------+
```

Komponen: input email, input password, tombol `Login`, tautan registrasi, dan pesan kesalahan validasi. Login Mahasiswa menuju Dashboard Mahasiswa, sedangkan login Admin menuju Dashboard Admin.

### 3.2 Halaman Registrasi Mahasiswa

**Akses:** Publik; hanya menghasilkan akun Mahasiswa.

```text
+--------------------------------------------------+
|              Registrasi Mahasiswa               |
|                                                  |
|  Nama       [______________________________]    |
|  Email      [______________________________]    |
|  Password   [______________________________]    |
|                                                  |
|                  [ Daftar ]                     |
|             [ Kembali ke Login ]                |
+--------------------------------------------------+
```

Komponen: input nama, email, password, tombol `Daftar`, pesan validasi, dan tautan kembali ke Login. Role akun yang dibuat melalui halaman ini selalu `mahasiswa`; akun Admin tidak dibuat melalui registrasi publik.

### 3.3 Dashboard Mahasiswa

**Akses:** Mahasiswa yang telah login.

```text
+--------------------------------------------------+
| BookSpace | Dashboard | Ruangan | Reservasi | Keluar |
+--------------------------------------------------+
| Dashboard Mahasiswa                              |
| Selamat datang, [Nama Mahasiswa]                 |
|                                                  |
|       [ Lihat Daftar Ruangan ]                   |
|       [ Status dan Riwayat Reservasi ]           |
+--------------------------------------------------+
```

Berisi identitas mahasiswa dan navigasi ke Daftar Ruangan, Status dan Riwayat Reservasi, serta Logout. Dashboard tidak menampilkan reservasi mahasiswa lain.

### 3.4 Halaman Daftar Ruangan

**Akses:** Mahasiswa untuk melihat ruangan; Admin melalui halaman pengelolaan data.

```text
+--------------------------------------------------+
| Daftar Ruangan                                   |
|                                                  |
| +----------------+  +----------------+          |
| | Nama Ruangan   |  | Nama Ruangan   |          |
| | Lokasi         |  | Kapasitas      |          |
| | [Lihat Detail] |  | [Lihat Detail] |          |
| +----------------+  +----------------+          |
+--------------------------------------------------+
```

Menampilkan daftar atau kartu berisi nama, lokasi, dan kapasitas ruangan. Tombol `Lihat Detail` menuju Detail Ruangan. Pengelolaan data dilakukan Admin pada Kelola Ruangan.

### 3.5 Halaman Detail Ruangan

**Akses:** Mahasiswa.

```text
+--------------------------------------------------+
| Detail Ruangan                                   |
|                                                  |
| Nama       : [Nama Ruangan]                     |
| Lokasi     : [Lokasi]                           |
| Kapasitas  : [Kapasitas]                        |
| Fasilitas  : [Fasilitas]                       |
| Deskripsi  : [Deskripsi]                       |
|                                                  |
| [ Ajukan Reservasi ]       [ Kembali ]           |
+--------------------------------------------------+
```

Menampilkan nama, lokasi, kapasitas, fasilitas, dan deskripsi ruangan. `Ajukan Reservasi` menuju Formulir Reservasi; `Kembali` menuju Daftar Ruangan.

### 3.6 Halaman Formulir Reservasi

**Akses:** Mahasiswa.

```text
+--------------------------------------------------+
| Formulir Reservasi                               |
| Ruangan     : [Nama Ruangan]                    |
| Tanggal     : [_____________________________]   |
| Jam Mulai   : [____________]                    |
| Jam Selesai : [____________]                    |
| Keperluan   : [_____________________________]   |
|               [_____________________________]   |
| [ Kirim Pengajuan ]             [ Batal ]        |
+--------------------------------------------------+
```

Komponen: informasi ruangan, input `tanggal`, `jam_mulai`, `jam_selesai`, `keperluan`, tombol kirim, dan tombol batal. `jam_selesai` harus lebih besar daripada `jam_mulai`. Data valid disimpan dengan status `pending`; data tidak valid menampilkan pesan kesalahan dan tetap pada formulir.

Pengajuan yang bentrok dengan reservasi `approved` pada ruangan yang sama tetap `pending` dan belum berhasil disetujui. Waktu yang hanya bersinggungan pada batas waktu, seperti 09.00–11.00 dan 11.00–13.00, tidak dianggap bentrok.

### 3.7 Halaman Status dan Riwayat Reservasi

**Akses:** Mahasiswa; hanya reservasinya sendiri.

```text
+--------------------------------------------------------------+
| Status dan Riwayat Reservasi                                 |
| +----------+--------+--------+----------+----------------+  |
| | Ruangan  |Tanggal | Waktu  | Status   | Aksi           |  |
| +----------+--------+--------+----------+----------------+  |
| | Ruang A  | 01/06  | 09-11  | pending  | [Batalkan]     |  |
| | Ruang B  | 03/06  | 13-15  | approved | —              |  |
| | Ruang C  | 05/06  | 10-12  | cancelled| —              |  |
| +----------+--------+--------+----------+----------------+  |
+--------------------------------------------------------------+
```

Menampilkan ruangan, tanggal, waktu, keperluan, status `pending`, `approved`, `rejected`, atau `cancelled`, serta kolom `Aksi`. Tombol `[Batalkan]` hanya muncul pada baris reservasi berstatus `pending`; reservasi berstatus `approved`, `rejected`, atau `cancelled` tidak menampilkan tombol pembatalan. Pembatalan mengubah status menjadi `cancelled`.

### 3.8 Dashboard Admin

**Akses:** Admin yang telah login.

```text
+--------------------------------------------------+
| BookSpace | Dashboard | Ruangan | Pengajuan | Keluar |
+--------------------------------------------------+
| Dashboard Admin                                  |
| Selamat datang, Admin                            |
|                                                  |
|       [ Kelola Ruangan ]                         |
|       [ Kelola Pengajuan Reservasi ]             |
+--------------------------------------------------+
```

Berisi identitas area Admin dan navigasi menuju Kelola Ruangan, Kelola Pengajuan Reservasi, serta Logout.

### 3.9 Halaman Kelola Ruangan

**Akses:** Admin.

```text
+--------------------------------------------------+
| Kelola Ruangan                                   |
|                                                  |
| [ Tambah Ruangan ]                               |
|                                                  |
| +------+----------+----------+----------------+ |
| | Nama | Lokasi   | Kapasitas| Aksi           | |
| +------+----------+----------+----------------+ |
| | ...  | ...      | ...      | [Ubah][Hapus] | |
| +------+----------+----------+----------------+ |
+--------------------------------------------------+
```

Menampilkan data nama, lokasi, kapasitas, fasilitas, dan deskripsi ruangan. Admin dapat menambah, melihat, mengubah, dan menghapus data ruangan melalui halaman ini.

### 3.10 Halaman Kelola Pengajuan Reservasi

**Akses:** Admin.

```text
+--------------------------------------------------+
| Kelola Pengajuan Reservasi                       |
|                                                  |
| +----------+--------+--------+---------+-------+ |
| | Pemohon  | Ruangan|Tanggal | Status  | Aksi  | |
| +----------+--------+--------+---------+-------+ |
| | Mahasiswa| Ruang A| 01/06  | pending |Setujui| |
| | Mahasiswa| Ruang B| 02/06  | pending | Tolak | |
| +----------+--------+--------+---------+-------+ |
|                                                  |
|        [ Lihat Riwayat Reservasi ]               |
+--------------------------------------------------+
```

Menampilkan seluruh pengajuan dengan informasi pemohon, ruangan, tanggal, waktu, keperluan, dan status. Admin dapat memilih `Setujui` atau `Tolak` serta melihat riwayat reservasi.

Sebelum persetujuan, sistem memeriksa bentrok jadwal dengan reservasi berstatus `approved` pada ruangan yang sama. Jika bentrok, pengajuan tetap `pending` dan belum berhasil disetujui. Jika tidak bentrok, status menjadi `approved`. Status `rejected` hanya ditetapkan ketika Admin memilih menolak.

## 4. Ringkasan Hak Akses

| Halaman | Mahasiswa | Admin |
|---|---:|---:|
| Login | Ya | Ya |
| Registrasi Mahasiswa | Ya, publik | Tidak |
| Dashboard Mahasiswa | Ya | Tidak |
| Daftar Ruangan | Ya | Melalui pengelolaan data |
| Detail Ruangan | Ya | Melalui data ruangan |
| Formulir Reservasi | Ya | Tidak |
| Status dan Riwayat Reservasi | Reservasi sendiri | Riwayat seluruh reservasi |
| Dashboard Admin | Tidak | Ya |
| Kelola Ruangan | Tidak | Ya, CRUD |
| Kelola Pengajuan Reservasi | Tidak | Ya |

## 5. Aturan Navigasi dan Status

1. Pengguna harus login sebelum mengakses halaman sesuai perannya.
2. Sistem membedakan akses Mahasiswa dan Admin berdasarkan role pengguna.
3. Registrasi publik hanya menghasilkan akun dengan role `mahasiswa`.
4. Setiap pengajuan valid disimpan dengan status awal `pending`.
5. Mahasiswa hanya dapat membatalkan pengajuan miliknya yang masih `pending`; statusnya kemudian menjadi `cancelled`.
6. Admin dapat menyetujui atau menolak pengajuan yang dilihatnya.
7. Reservasi yang saling bertumpang tindih pada ruangan yang sama tidak boleh sama-sama berstatus `approved`.
8. Pengajuan yang bentrok tetap `pending` dan belum berhasil disetujui; sistem tidak otomatis mengubahnya menjadi `rejected`.
9. Reservasi yang hanya bertemu pada batas waktu, seperti 09.00–11.00 dan 11.00–13.00, tidak dianggap bentrok.
10. Status `rejected` hanya ditetapkan melalui keputusan Admin untuk menolak pengajuan.
11. Tidak ada halaman atau navigasi untuk fitur di luar ruang lingkup BookSpace.
