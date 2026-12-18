UPDATE users
SET created_at = CURRENT_TIMESTAMP
WHERE created_at = 'CURRENT_TIMESTAMP';
--> statement-breakpoint

UPDATE rooms
SET created_at = CURRENT_TIMESTAMP
WHERE created_at = 'CURRENT_TIMESTAMP';
--> statement-breakpoint

UPDATE reservations
SET created_at = CURRENT_TIMESTAMP
WHERE created_at = 'CURRENT_TIMESTAMP';
--> statement-breakpoint

