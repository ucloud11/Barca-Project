CREATE TABLE `trophies` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`name_en` text,
	`competition` text,
	`sort_order` integer,
	`count` integer,
	`seasons` text,
	`description` text,
	`image` text,
	`is_major` integer
);
