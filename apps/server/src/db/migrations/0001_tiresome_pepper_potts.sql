CREATE TABLE `admins` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`username` text NOT NULL,
	`password_hash` text NOT NULL,
	`display_name` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admins_username_unique` ON `admins` (`username`);--> statement-breakpoint
CREATE TABLE `career_entries` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`player_id` text NOT NULL,
	`season` text,
	`club` text,
	`club_logo` text,
	`appearances` integer,
	`goals` integer,
	`loan` integer,
	`sort_order` integer,
	FOREIGN KEY (`player_id`) REFERENCES `players`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `history_events` (
	`id` text PRIMARY KEY NOT NULL,
	`year` integer,
	`title` text NOT NULL,
	`description` text,
	`era` text,
	`image` text,
	`is_milestone` integer,
	`related_player_ids` text,
	`related_trophy_ids` text
);
--> statement-breakpoint
CREATE TABLE `matches` (
	`id` text PRIMARY KEY NOT NULL,
	`kind` text NOT NULL,
	`competition` text,
	`home_team` text,
	`away_team` text,
	`date` text,
	`time` text,
	`timezone` text,
	`venue` text,
	`status` text,
	`score` text,
	`scorers` text,
	`lineup` text,
	`highlights` text,
	`stats` text,
	`narrative` text,
	`key_moment` text,
	`man_of_the_match` text,
	`attendance` integer
);
--> statement-breakpoint
CREATE TABLE `news` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`summary` text,
	`content` text,
	`category` text,
	`author` text,
	`publish_date` text,
	`image` text,
	`tags` text,
	`related_player_ids` text,
	`related_match_ids` text,
	`is_featured` integer
);
--> statement-breakpoint
CREATE TABLE `player_stats` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`player_id` text NOT NULL,
	`season` text NOT NULL,
	`competition` text,
	`appearances` integer,
	`starts` integer,
	`minutes` integer,
	`goals` integer,
	`assists` integer,
	`yellow_cards` integer,
	`red_cards` integer,
	`pass_accuracy` integer,
	`shot_accuracy` integer,
	`tackles_per_game` real,
	`interceptions_per_game` real,
	`clean_sheets` integer,
	`saves_per_game` real,
	`goals_conceded` integer,
	`ability` text,
	FOREIGN KEY (`player_id`) REFERENCES `players`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `players` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`name_en` text,
	`shirt_number` integer,
	`position` text,
	`nationality` text,
	`nationality_flag` text,
	`birth_date` text,
	`age` integer,
	`height` integer,
	`weight` integer,
	`image` text,
	`joined_year` integer,
	`contract_until` text,
	`bio` text,
	`socials` text
);
