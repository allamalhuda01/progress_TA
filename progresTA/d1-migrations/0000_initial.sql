CREATE TABLE `users` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `nama` text NOT NULL,
  `email` text NOT NULL UNIQUE,
  `password_hash` text NOT NULL,
  `role` text NOT NULL DEFAULT 'mahasiswa' CHECK (`role` IN ('mahasiswa', 'admin')),
  `created_at` text NOT NULL DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE TABLE `rooms` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `nama` text NOT NULL,
  `lokasi` text NOT NULL,
  `kapasitas` integer NOT NULL,
  `fasilitas` text NOT NULL,
  `deskripsi` text NOT NULL,
  `created_at` text NOT NULL DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE TABLE `reservations` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `user_id` integer NOT NULL REFERENCES `users`(`id`),
  `room_id` integer NOT NULL REFERENCES `rooms`(`id`),
  `tanggal` text NOT NULL,
  `jam_mulai` text NOT NULL,
  `jam_selesai` text NOT NULL,
  `keperluan` text NOT NULL,
  `status` text NOT NULL DEFAULT 'pending' CHECK (`status` IN ('pending', 'approved', 'rejected', 'cancelled')),
  `created_at` text NOT NULL DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE INDEX `reservations_user_id_idx` ON `reservations` (`user_id`);
CREATE INDEX `reservations_room_date_idx` ON `reservations` (`room_id`, `tanggal`);
