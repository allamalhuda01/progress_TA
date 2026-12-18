INSERT OR IGNORE INTO users (id, nama, email, password_hash, role, created_at) VALUES
(1, 'Administrator BookSpace', 'admin@bookspace.test', 'pbkdf2$100000$hr3ZavMHILYQyiIs9ucR2Q==$jz3EH6MHQgs3NEEYRE1SzniQbJMPSA1VtUZ6ETTwviU=', 'admin', CURRENT_TIMESTAMP);

INSERT OR IGNORE INTO rooms (id, nama, lokasi, kapasitas, fasilitas, deskripsi, created_at) VALUES
(1, 'Ruang Kolaborasi A', 'Gedung A · Lantai 2', 12, 'Proyektor, whiteboard, Wi-Fi', 'Ruang terang untuk diskusi kelompok.', CURRENT_TIMESTAMP),
(2, 'Studio Kreatif', 'Gedung B · Lantai 1', 24, 'TV 4K, sound system, Wi-Fi', 'Studio fleksibel untuk workshop.', CURRENT_TIMESTAMP),
(3, 'Ruang Seminar Utama', 'Gedung C · Lantai 3', 80, 'Proyektor, mic wireless, AC', 'Auditorium luas untuk seminar kampus.', CURRENT_TIMESTAMP);
