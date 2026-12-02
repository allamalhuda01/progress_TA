# Activity Diagram Proses Reservasi Ruangan

## 1. Deskripsi

Activity Diagram berikut menggambarkan alur proses reservasi ruangan pada BookSpace, mulai dari mahasiswa melakukan login hingga melihat hasil keputusan reservasi. Diagram membedakan aktivitas Mahasiswa, Sistem, dan Admin serta menggunakan percabangan untuk validasi data, keputusan Admin, dan pemeriksaan bentrok jadwal.

## 2. Activity Diagram

```mermaid
flowchart TD
    start((Mulai))

    subgraph mahasiswa[Mahasiswa]
        m_login[Login]
        m_rooms[Melihat daftar ruangan]
        m_detail[Melihat detail ruangan]
        m_form[Mengisi formulir reservasi]
        m_submit[Mengirim formulir reservasi]
        m_error[Melihat pesan kesalahan]
        m_result[Melihat hasil keputusan reservasi]
    end

    subgraph sistem[Sistem]
        s_validate[Memvalidasi data pengajuan]
        valid{Data valid?}
        s_pending[Menyimpan pengajuan dengan status pending]
        s_wait[Menunggu keputusan Admin]
        s_check[Memeriksa bentrok jadwal dengan reservasi berstatus approved pada ruangan yang sama]
        conflict{Bentrok jadwal?}
        s_cannot[Pengajuan belum dapat disetujui dan tetap berstatus pending]
        s_approved[Mengubah status menjadi approved]
        s_rejected[Mengubah status menjadi rejected]
        s_notify[Menyiapkan hasil keputusan reservasi]
    end

    subgraph admin[Admin]
        a_login[Login]
        a_view[Melihat pengajuan reservasi]
        a_decision{Menyetujui atau menolak?}
        a_approve[Memilih menyetujui]
        a_reject[Memilih menolak]
    end

    finish((Selesai))

    start --> m_login
    m_login --> m_rooms
    m_rooms --> m_detail
    m_detail --> m_form
    m_form --> m_submit
    m_submit --> s_validate
    s_validate --> valid

    valid -- Tidak --> m_error
    m_error --> m_form
    valid -- Ya --> s_pending
    s_pending --> s_wait

    s_wait --> a_login
    a_login --> a_view
    a_view --> a_decision
    a_decision -->|Menyetujui| a_approve
    a_decision -->|Menolak| a_reject

    a_approve --> s_check
    s_check --> conflict
    conflict -- Ya --> s_cannot
    conflict -- Tidak --> s_approved
    s_cannot --> s_notify
    s_approved --> s_notify

    a_reject --> s_rejected
    s_rejected --> s_notify
    s_notify --> m_result
    m_result --> finish
```

## 3. Penjelasan Alur

1. Mahasiswa melakukan login, kemudian melihat daftar ruangan dan detail ruangan yang ingin digunakan.
2. Mahasiswa mengisi dan mengirim formulir reservasi.
3. Sistem memvalidasi data pengajuan:
   - Jika data tidak valid, sistem menampilkan pesan kesalahan dan mahasiswa kembali ke formulir reservasi.
   - Jika data valid, sistem menyimpan pengajuan dengan status awal `pending`.
4. Admin melakukan login dan melihat pengajuan reservasi yang masuk.
5. Admin menentukan keputusan untuk menyetujui atau menolak pengajuan.
6. Jika Admin memilih menyetujui, Sistem memeriksa bentrok jadwal dengan reservasi berstatus `approved` pada ruangan yang sama:
   - Jika waktu reservasi saling bertumpang tindih, pengajuan belum berhasil disetujui dan statusnya tetap `pending`. Sistem tidak otomatis mengubah status menjadi `rejected`.
   - Jika tidak terdapat bentrok, status pengajuan berubah menjadi `approved`.
   - Reservasi yang hanya bersinggungan pada batas waktu, seperti 09.00–11.00 dan 11.00–13.00, tidak dianggap bentrok.
7. Jika Admin memilih menolak, status pengajuan berubah menjadi `rejected`. Penolakan hanya terjadi melalui keputusan Admin tersebut.
8. Setelah keputusan diproses, mahasiswa dapat melihat hasil keputusan reservasinya.

## 4. Status Reservasi dalam Alur

| Kondisi | Status |
|---|---|
| Pengajuan valid telah disimpan | `pending` |
| Pengajuan disetujui dan tidak memiliki bentrok jadwal | `approved` |
| Pengajuan ditolak oleh Admin | `rejected` |
| Pengajuan memiliki bentrok jadwal saat proses persetujuan | `pending` — belum berhasil disetujui |
