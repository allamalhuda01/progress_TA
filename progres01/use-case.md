# Use Case Diagram BookSpace

## 1. Deskripsi

Use Case Diagram berikut menggambarkan interaksi antara pengguna BookSpace dan sistem reservasi ruangan kampus. Diagram hanya mencakup dua aktor, yaitu Mahasiswa dan Admin, sesuai dengan hak akses yang ditetapkan dalam dokumen analisis kebutuhan sistem.

## 2. Use Case Diagram

```mermaid
flowchart LR
    mahasiswa[Mahasiswa]
    admin[Admin]

    subgraph sistem[BookSpace — Sistem Reservasi Ruangan Kampus]
        m_reg((Registrasi akun))
        m_login((Login))
        m_logout((Logout))
        m_list((Melihat daftar ruangan))
        m_detail((Melihat detail ruangan))
        m_submit((Mengajukan reservasi))
        m_status((Melihat status reservasi))
        m_history((Melihat riwayat reservasi milik sendiri))
        m_cancel((Membatalkan pengajuan pending))

        a_login((Login))
        a_add((Menambah data ruangan))
        a_view((Melihat data ruangan))
        a_update((Mengubah data ruangan))
        a_delete((Menghapus data ruangan))
        a_requests((Melihat seluruh pengajuan reservasi))
        a_approve((Menyetujui pengajuan reservasi))
        a_reject((Menolak pengajuan reservasi))
        a_history((Melihat riwayat reservasi))
        check((Memeriksa bentrok jadwal))
    end

    mahasiswa --- m_reg
    mahasiswa --- m_login
    mahasiswa --- m_logout
    mahasiswa --- m_list
    mahasiswa --- m_detail
    mahasiswa --- m_submit
    mahasiswa --- m_status
    mahasiswa --- m_history
    mahasiswa --- m_cancel

    admin --- a_login
    admin --- a_add
    admin --- a_view
    admin --- a_update
    admin --- a_delete
    admin --- a_requests
    admin --- a_approve
    admin --- a_reject
    admin --- a_history

    a_approve -.->|memerlukan pemeriksaan| check
```

## 3. Penjelasan Aktor

### 3.1 Mahasiswa

Mahasiswa adalah pengguna yang dapat mendaftar sebagai pengguna baru, masuk ke sistem, melihat informasi ruangan, serta mengajukan dan memantau reservasi. Mahasiswa hanya dapat mengakses reservasinya sendiri dan hanya dapat membatalkan pengajuan yang masih berstatus pending.

### 3.2 Admin

Admin adalah pengguna yang masuk ke sistem untuk mengelola data ruangan dan memproses pengajuan reservasi. Admin dapat melihat seluruh pengajuan, menyetujui atau menolak pengajuan, serta melihat riwayat reservasi. Akun admin dibuat melalui database seed dan bukan melalui registrasi publik.

## 4. Penjelasan Use Case

### 4.1 Use Case Mahasiswa

| Use Case | Penjelasan |
|---|---|
| Registrasi akun | Mahasiswa membuat akun melalui registrasi publik. Registrasi publik hanya menghasilkan akun mahasiswa. |
| Login | Mahasiswa masuk ke sistem menggunakan akun yang telah dimiliki. |
| Logout | Mahasiswa keluar dari sesi penggunaan sistem. |
| Melihat daftar ruangan | Mahasiswa melihat daftar ruangan yang tersedia dalam sistem. |
| Melihat detail ruangan | Mahasiswa melihat informasi detail dari ruangan yang dipilih. |
| Mengajukan reservasi | Mahasiswa mengirim pengajuan untuk melakukan reservasi ruangan. Setiap pengajuan baru memiliki status awal pending. |
| Melihat status reservasi | Mahasiswa melihat status pengajuan reservasi miliknya. |
| Melihat riwayat reservasi milik sendiri | Mahasiswa melihat riwayat reservasi yang hanya berkaitan dengan akunnya sendiri. |
| Membatalkan pengajuan pending | Mahasiswa membatalkan pengajuan miliknya selama status pengajuan masih pending. |

### 4.2 Use Case Admin

| Use Case | Penjelasan |
|---|---|
| Login | Admin masuk ke sistem menggunakan akun admin yang telah disediakan melalui database seed. |
| Menambah data ruangan | Admin menambahkan data ruangan ke dalam sistem. |
| Melihat data ruangan | Admin melihat data ruangan yang dikelola dalam sistem. |
| Mengubah data ruangan | Admin memperbarui data ruangan. |
| Menghapus data ruangan | Admin menghapus data ruangan dari sistem. |
| Melihat seluruh pengajuan reservasi | Admin melihat seluruh pengajuan reservasi mahasiswa. |
| Menyetujui pengajuan reservasi | Admin menyetujui pengajuan reservasi setelah sistem memeriksa bentrok jadwal. |
| Menolak pengajuan reservasi | Admin menolak pengajuan reservasi yang tidak disetujui. |
| Melihat riwayat reservasi | Admin melihat riwayat reservasi dalam sistem. |
| Memeriksa bentrok jadwal | Sistem memeriksa apakah pengajuan yang akan disetujui bertumpang tindih dengan reservasi yang telah disetujui pada ruangan yang sama. Use case ini merupakan bagian dari proses persetujuan admin, bukan aktor tambahan. |

## 5. Aturan Bentrok Reservasi

- Dua reservasi pada ruangan yang sama dengan waktu yang saling bertumpang tindih tidak boleh sama-sama disetujui.
- Dua reservasi pada ruangan yang sama yang hanya bersinggungan pada batas waktu tidak dianggap bentrok. Contohnya, reservasi pukul 09.00–11.00 dan reservasi pukul 11.00–13.00 dapat disetujui karena tidak memiliki waktu yang bertumpang tindih.
- Pengajuan yang bentrok dengan reservasi yang telah disetujui tidak dapat disetujui.

## 6. Batasan Diagram

Diagram ini hanya mendokumentasikan use case yang telah ditetapkan dalam `docs/requirements.md`. Diagram tidak mencakup fitur pembayaran, notifikasi, integrasi kalender, pengelolaan pengguna oleh admin, atau fitur lain di luar ruang lingkup BookSpace.
