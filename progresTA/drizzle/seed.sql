INSERT OR IGNORE INTO users (id, nama, email, password_hash, role) VALUES
(1, 'Administrator BookSpace', 'admin@bookspace.test', 'pbkdf2$100000$hr3ZavMHILYQyiIs9ucR2Q==$jz3EH6MHQgs3NEEYRE1SzniQbJMPSA1VtUZ6ETTwviU=', 'admin');

INSERT OR IGNORE INTO rooms (id, nama, lokasi, kapasitas, fasilitas, deskripsi) VALUES
(1, 'Ruang Kolaborasi A', 'Gedung A · Lantai 2', 12, 'Proyektor, whiteboard, Wi-Fi', 'Ruang terang untuk diskusi kelompok.'),
(2, 'Studio Kreatif', 'Gedung B · Lantai 1', 24, 'TV 4K, sound system, Wi-Fi', 'Studio fleksibel untuk workshop.'),
(3, 'Ruang Seminar Utama', 'Gedung C · Lantai 3', 80, 'Proyektor, mic wireless, AC', 'Auditorium luas untuk seminar kampus.');
