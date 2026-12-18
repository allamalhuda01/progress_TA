PRAGMA defer_foreign_keys = ON;
--> statement-breakpoint

CREATE TABLE `__users_timestamp_new` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `nama` text NOT NULL,
  `email` text NOT NULL UNIQUE,
  `password_hash` text NOT NULL,
  `role` text NOT NULL DEFAULT 'mahasiswa' CHECK (`role` IN ('mahasiswa', 'admin')),
  `created_at` text NOT NULL DEFAULT (CURRENT_TIMESTAMP)
);
--> statement-breakpoint

CREATE TABLE `__rooms_timestamp_new` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `nama` text NOT NULL,
  `lokasi` text NOT NULL,
  `kapasitas` integer NOT NULL,
  `fasilitas` text NOT NULL,
  `deskripsi` text NOT NULL,
  `created_at` text NOT NULL DEFAULT (CURRENT_TIMESTAMP)
);
--> statement-breakpoint

CREATE TABLE `__reservations_timestamp_new` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `user_id` integer NOT NULL,
  `room_id` integer NOT NULL,
  `tanggal` text NOT NULL,
  `jam_mulai` text NOT NULL,
  `jam_selesai` text NOT NULL,
  `keperluan` text NOT NULL,
  `status` text NOT NULL DEFAULT 'pending' CHECK (`status` IN ('pending', 'approved', 'rejected', 'cancelled')),
  `created_at` text NOT NULL DEFAULT (CURRENT_TIMESTAMP),
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`),
  FOREIGN KEY (`room_id`) REFERENCES `rooms`(`id`)
);
--> statement-breakpoint

INSERT INTO `__users_timestamp_new` (`id`, `nama`, `email`, `password_hash`, `role`, `created_at`)
SELECT `id`, `nama`, `email`, `password_hash`, `role`,
  CASE WHEN `created_at` = 'CURRENT_TIMESTAMP' THEN CURRENT_TIMESTAMP ELSE `created_at` END
FROM `users`;
--> statement-breakpoint

INSERT INTO `__rooms_timestamp_new` (`id`, `nama`, `lokasi`, `kapasitas`, `fasilitas`, `deskripsi`, `created_at`)
SELECT `id`, `nama`, `lokasi`, `kapasitas`, `fasilitas`, `deskripsi`,
  CASE WHEN `created_at` = 'CURRENT_TIMESTAMP' THEN CURRENT_TIMESTAMP ELSE `created_at` END
FROM `rooms`;
--> statement-breakpoint

INSERT INTO `__reservations_timestamp_new` (`id`, `user_id`, `room_id`, `tanggal`, `jam_mulai`, `jam_selesai`, `keperluan`, `status`, `created_at`)
SELECT `id`, `user_id`, `room_id`, `tanggal`, `jam_mulai`, `jam_selesai`, `keperluan`, `status`,
  CASE WHEN `created_at` = 'CURRENT_TIMESTAMP' THEN CURRENT_TIMESTAMP ELSE `created_at` END
FROM `reservations`;
--> statement-breakpoint

DROP TABLE `reservations`;
--> statement-breakpoint
DROP TABLE `rooms`;
--> statement-breakpoint
DROP TABLE `users`;
--> statement-breakpoint

ALTER TABLE `__users_timestamp_new` RENAME TO `users`;
--> statement-breakpoint
ALTER TABLE `__rooms_timestamp_new` RENAME TO `rooms`;
--> statement-breakpoint
ALTER TABLE `__reservations_timestamp_new` RENAME TO `reservations`;
--> statement-breakpoint

CREATE INDEX `reservations_user_id_idx` ON `reservations` (`user_id`);
--> statement-breakpoint
CREATE INDEX `reservations_room_date_idx` ON `reservations` (`room_id`, `tanggal`);
--> statement-breakpoint

INSERT OR REPLACE INTO `sqlite_sequence` (`name`, `seq`)
SELECT 'users', COALESCE(MAX(`id`), 0) FROM `users`;
--> statement-breakpoint
INSERT OR REPLACE INTO `sqlite_sequence` (`name`, `seq`)
SELECT 'rooms', COALESCE(MAX(`id`), 0) FROM `rooms`;
--> statement-breakpoint
INSERT OR REPLACE INTO `sqlite_sequence` (`name`, `seq`)
SELECT 'reservations', COALESCE(MAX(`id`), 0) FROM `reservations`;
--> statement-breakpoint

PRAGMA defer_foreign_keys = OFF;
